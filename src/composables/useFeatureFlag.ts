import { ref, watch, onScopeDispose, toValue, type Ref, type MaybeRefOrGetter } from "vue";
import { ClientCacheState, type IUser, type SettingTypeOf, type SettingValue } from "@configcat/sdk";
import useConfigCatClient from "./useConfigCatClient";

/**
 * Returns the value of a feature flag or setting as a reactive `ref`.
 * The type of `defaultValue` sets the type of `value` (boolean, string or number).
 *
 * `value` updates when the config changes, and when `key` or `user` changes
 * if you pass them as refs or getters.
 *
 * Call it inside a component's `setup` (or `<script setup>`).
 */
export default function useFeatureFlag<T extends SettingValue>(
  key: MaybeRefOrGetter<string>,
  defaultValue: T,
  user?: MaybeRefOrGetter<IUser | undefined>
): { value: Ref<SettingTypeOf<T>>; loading: Ref<boolean> } {
  const configCatClient = useConfigCatClient();

  const value = ref(defaultValue) as Ref<SettingTypeOf<T>>;
  const loading = ref(true);

  // If the value is already in the cache, use it right away, so there's no loading state.
  const snapshot = configCatClient.snapshot();
  if (
    snapshot.cacheState == ClientCacheState.HasUpToDateFlagData ||
    snapshot.cacheState == ClientCacheState.HasLocalOverrideFlagDataOnly
  ) {
    value.value = snapshot.getValue(toValue(key), defaultValue, toValue(user));
    loading.value = false;
  }

  // Ignore results from older evaluations that finish after a newer one started.
  let latestEvaluation = 0;

  const evaluate = () => {
    const evaluation = ++latestEvaluation;
    configCatClient
      .getValueAsync(toValue(key), defaultValue, toValue(user))
      .then((newValue) => {
        if (evaluation !== latestEvaluation) return;
        value.value = newValue;
        loading.value = false;
      });
  };

  // Evaluate now, and again whenever `key` or `user` changes.
  watch(() => [toValue(key), toValue(user)], evaluate, { immediate: true });

  configCatClient.on("configChanged", evaluate);
  onScopeDispose(() => {
    configCatClient.off("configChanged", evaluate);
  });

  return { value, loading };
}
