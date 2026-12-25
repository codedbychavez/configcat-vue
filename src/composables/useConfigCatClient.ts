import { inject } from "vue";
import type { IConfigCatClient } from "@configcat/sdk";

/**
 * Returns the ConfigCat client provided by `ConfigCatPlugin`.
 * Call it inside a component's `setup` (or `<script setup>`).
 * @throws If `ConfigCatPlugin` was not installed.
 */
export default function useConfigCatClient(): IConfigCatClient {
  const configCatClient = inject<IConfigCatClient>("configCatClient");
  if (!configCatClient) {
    throw new Error("ConfigCatPlugin was not installed.");
  }
  return configCatClient;
}
