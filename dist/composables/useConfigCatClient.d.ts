import { IConfigCatClient } from '@configcat/sdk';
/**
 * Returns the ConfigCat client provided by `ConfigCatPlugin`.
 * Call it inside a component's `setup` (or `<script setup>`).
 * @throws If `ConfigCatPlugin` was not installed.
 */
export default function useConfigCatClient(): IConfigCatClient;
