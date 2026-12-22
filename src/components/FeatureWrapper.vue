<template>
  <slot v-if="isFeatureFlagEnabled === true" />

  <slot v-else-if="isFeatureFlagEnabled === false" name="else" />

  <slot v-else name="loading" />
</template>

<script setup lang="ts">
import { ref, onBeforeMount, onUnmounted, inject, watch, type Ref } from "vue";
import {
  ClientCacheState,
  type IConfigCatClient,
  type IUser,
} from "@configcat/sdk";

const emits = defineEmits<{
  (e: "flagValueChanged", newValue: boolean): void;
}>();

const props = defineProps<{
  featureKey: string;
  userObject?: IUser;
}>();

const isFeatureFlagEnabled: Ref<null | boolean> = ref(null);

const configCatClient =
  inject<IConfigCatClient>("configCatClient") ??
  (() => {
    throw new Error("ConfigCatPlugin was not installed.");
  })();

const configChangedHandler = () => {
  const snapshot = configCatClient.snapshot();
  const value = snapshot.getValue(props.featureKey, false, props.userObject);
  if (isFeatureFlagEnabled.value !== value) {
    isFeatureFlagEnabled.value = value;
    emits("flagValueChanged", value);
  }
};

onBeforeMount(() => {
  const snapshot = configCatClient.snapshot();
  const clientCacheState = snapshot.cacheState;

  // Before the initial render of the component, initialize `isFeatureFlagEnabled`
  // if the feature flag value is already available in the cache.
  if (
    clientCacheState == ClientCacheState.HasUpToDateFlagData ||
    clientCacheState == ClientCacheState.HasLocalOverrideFlagDataOnly
  ) {
    isFeatureFlagEnabled.value = snapshot.getValue(
      props.featureKey,
      false,
      props.userObject
    );
  }
  // Otherwise take the async path to get the feature flag value.
  else {
    configCatClient
      .getValueAsync(props.featureKey, false, props.userObject)
      .then((value) => {
        isFeatureFlagEnabled.value = value;
      });
  }
  configCatClient.on("configChanged", configChangedHandler);
});

// Re-evaluate the feature flag when the `featureKey` or `userObject` prop changes
// (e.g. after the user logs in).
watch(
  () => [props.featureKey, props.userObject],
  () => {
    configCatClient
      .getValueAsync(props.featureKey, false, props.userObject)
      .then((value) => {
        if (isFeatureFlagEnabled.value !== value) {
          isFeatureFlagEnabled.value = value;
          emits("flagValueChanged", value);
        }
      });
  }
);

onUnmounted(() => {
  configCatClient.off("configChanged", configChangedHandler);
});
</script>
