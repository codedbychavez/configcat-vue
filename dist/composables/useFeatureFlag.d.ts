import { Ref, MaybeRefOrGetter } from 'vue';
import { IUser, SettingTypeOf, SettingValue } from '@configcat/sdk';
/**
 * Returns the value of a feature flag or setting as a reactive `ref`.
 * The type of `defaultValue` sets the type of `value` (boolean, string or number).
 *
 * `value` updates when the config changes, and when `key` or `user` changes
 * if you pass them as refs or getters.
 *
 * Call it inside a component's `setup` (or `<script setup>`).
 */
export default function useFeatureFlag<T extends SettingValue>(key: MaybeRefOrGetter<string>, defaultValue: T, user?: MaybeRefOrGetter<IUser | undefined>): {
    value: Ref<SettingTypeOf<T>>;
    loading: Ref<boolean>;
};
