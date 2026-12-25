# ConfigCat SDK for Vue applications

[![npm - configcat-vue](https://img.shields.io/badge/npm-configcat--vue-green?logo=npm&logoColor=white)](https://www.npmjs.com/package/configcat-vue)

A community-maintained SDK for connecting Vue 3 apps to [ConfigCat](https://configcat.com).

## Getting started

### 1. Install the package

Install the [npm package](https://www.npmjs.com/package/configcat-vue):

```bash
npm install configcat-vue
```

### 2. Get your ConfigCat SDK Key

- If you are logged in, visit [https://app.configcat.com/sdkkey](https://app.configcat.com/sdkkey).

- Or, in the [ConfigCat Dashboard](https://app.configcat.com), click the **VIEW SDK KEY** button at the top right:

<img src="screenshots/location-of-the-view-sdk-button_192dpi.png" alt="The VIEW SDK KEY button at the top right of the ConfigCat Dashboard" width="1366" height="384" decoding="async" loading="lazy">

### 3. Import and initialize the ConfigCat plugin

In your `main.ts` file, import and initialize the `ConfigCatPlugin` with your ConfigCat SDK Key:

```ts
import { createApp } from "vue";
import App from "./App.vue";
// Import the ConfigCatPlugin
import { ConfigCatPlugin, PollingMode } from "configcat-vue";

const app = createApp(App);

// Initialize the ConfigCat plugin with your SDK Key
app.use(ConfigCatPlugin, {
  sdkKey: "YOUR-CONFIGCAT-SDK-KEY",
  pollingMode: PollingMode.AutoPoll, // Optional, AutoPoll is used by default
  clientOptions: { // Configure client options
    pollIntervalSeconds: 5, // If you do not specify this value, 60 is used by default
  },
});

app.mount("#app");
```

### 4. Get your setting value

**For boolean (on/off) setting values**, use the `FeatureWrapper` component, which accepts the `feature-key` and `user-object` props:

```vue
<script setup lang="ts">
import { FeatureWrapper } from "configcat-vue";
</script>

<template>
  <FeatureWrapper feature-key="myFeature">
    <p>My Feature</p>
  </FeatureWrapper>
</template>
```

You can also use the `#else` and `#loading` slots to control what is shown when the feature flag is disabled or still loading:

```vue
<FeatureWrapper feature-key="myFeature">
  <template #default>
    <p>My Feature</p>
  </template>
  <template #else>
    <p>Feature is turned off.</p>
  </template>
  <template #loading>
    <p>Loading...</p>
  </template>
</FeatureWrapper>
```

To evaluate the flag for a specific user (for targeting rules and percentage options), pass a `User` object:

```vue
<script setup lang="ts">
import { FeatureWrapper, User } from "configcat-vue";

const user = new User("user-123");
</script>

<template>
  <FeatureWrapper feature-key="myFeature" :user-object="user">
    <p>My Feature</p>
  </FeatureWrapper>
</template>
```

The `FeatureWrapper` component updates automatically when the flag's value changes.

If you also need to run code when that happens (for example, logging), listen for the `flag-value-changed` event:

```vue
<script setup lang="ts">
import { FeatureWrapper } from "configcat-vue";

function onFlagValueChanged(isEnabled: boolean) {
  console.log("myFeature is now", isEnabled ? "on" : "off");
}
</script>

<template>
  <FeatureWrapper feature-key="myFeature" @flag-value-changed="onFlagValueChanged">
    <p>My Feature</p>
  </FeatureWrapper>
</template>
```

> This event only fires when the value changes after the component has loaded, not for the first value.

**For text, whole number, and decimal number settings**, use the `useFeatureFlag` composable. The type of the default value determines the type of the result. Here are some examples:

- Text setting example:

```vue
<script setup lang="ts">
import { useFeatureFlag } from 'configcat-vue';
const { value: myTextSettingValue, loading } = useFeatureFlag("myTextSetting", "defaultTextValue"); // string
</script>

<template>
  <section class="text-setting-example">
    <p v-if="loading"></p>
    <p v-else>The value of <code>myTextSetting</code> is: {{ myTextSettingValue }}</p>
  </section>
</template>
```

- Whole number setting example:

```vue
<script setup lang="ts">
import { useFeatureFlag } from 'configcat-vue';
const { value: myWholeNumberSettingValue, loading } = useFeatureFlag("myWholeNumberSetting", 25); // number
</script>

<template>
  <section class="whole-number-setting-example">
    <p v-if="loading"></p>
    <p v-else>The value of <code>myWholeNumberSetting</code> is: {{ myWholeNumberSettingValue }}</p>
  </section>
</template>
```

- Decimal number setting example:

```vue
<script setup lang="ts">
import { useFeatureFlag } from 'configcat-vue';
const { value: myDecimalNumberSettingValue, loading } = useFeatureFlag("myDecimalNumberSetting", 12.1); // decimal number
</script>

<template>
  <section class="decimal-number-setting-example">
    <p v-if="loading"></p>
    <p v-else>The value of <code>myDecimalNumberSetting</code> is: {{ myDecimalNumberSettingValue }}</p>
  </section>
</template>
```

> [!NOTE]
> - `value` and `loading` are refs. While the value is loading, `value` holds the default value.
> - `value` updates automatically when the setting changes in ConfigCat.

To evaluate the setting for a specific user, pass a `User` as the third argument. Pass the user as a ref so the value updates when the user changes, for example after login:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { useFeatureFlag, User } from "configcat-vue";

const user = ref(new User("user-123"));
const { value: discount } = useFeatureFlag("discountPercent", 0, user);

function onLogin(userId: string) {
  user.value = new User(userId); // discount updates for the new user
}
</script>

<template>
  <p>Your discount: {{ discount }}%</p>
</template>
```

## Access the ConfigCat client directly

To use the ConfigCat client directly (for example, to refresh the config), use the `useConfigCatClient` composable:

```vue
<script setup lang="ts">
import { useConfigCatClient } from "configcat-vue";

const configCatClient = useConfigCatClient();

async function refreshConfig() {
  await configCatClient.forceRefreshAsync();
}
</script>

<template>
  <button @click="refreshConfig">Refresh config</button>
</template>
```

## Sample/demo app

- [Vue sample](https://github.com/codedbychavez/configcat-vue/tree/main/samples/vue-sample)

## Polling modes

The ConfigCat SDK supports three polling strategies to fetch feature flags and settings from the ConfigCat CDN. Once the latest data is downloaded, it is stored in the cache; then the SDK uses the cached data to evaluate feature flags and settings. Read more about polling modes and how to use them in the [ConfigCat Docs](https://configcat.com/docs/sdk-reference/js/overview/#polling-modes).

## Sensitive information handling

Frontend/mobile SDKs run in your users' browsers/devices. They download a [config JSON](https://configcat.com/docs/requests/) file from ConfigCat's CDN servers. Since the SDK Key is included in the URL path of this file, your users can access both the SDK Key and the contents of the config JSON (including feature flag keys, feature flag values, targeting rules, percentage options, etc.).

However, the SDK Key provides read-only access: it only allows you to download your config JSON file, but it cannot be used to modify the corresponding config in your ConfigCat account.

If you want to prevent your users from accessing your SDK Key and the contents of your config JSON file, ConfigCat recommends using the SDK in your backend services only. You can then provide a secure API endpoint for your frontend/mobile applications to evaluate feature flags and settings for your users.

Also, ConfigCat suggests using [confidential text comparators](https://configcat.com/docs/targeting/targeting-rule/user-condition/#confidential-text-comparators) in the targeting rules for feature flags and settings used in frontend/mobile SDKs.

## Documentation

Read the full documentation at: [https://configcat.com/docs/sdk-reference/community/vue/](https://configcat.com/docs/sdk-reference/community/vue/).

## Contributing

Want to help improve this project?

Whether you're good at coding, writing documentation, testing, or bug reporting, feel free to contribute. [Open an issue](https://github.com/codedbychavez/configcat-vue/issues) to report a bug or suggest an idea, or open a pull request.

## About ConfigCat

ConfigCat is a feature flag and configuration management service that lets you separate releases from deployments. You can turn your features ON/OFF using the <a href="https://app.configcat.com" target="_blank">ConfigCat Dashboard</a> even after they are deployed. ConfigCat lets you target specific user groups based on region, email, or other custom user attributes.

ConfigCat is a <a href="https://configcat.com" target="_blank">hosted feature flag service</a>. Manage feature toggles across frontend, backend, mobile, and desktop apps. It is an <a href="https://configcat.com" target="_blank">alternative to LaunchDarkly</a> and includes a management app and feature flag SDKs.

- [Official ConfigCat SDKs for other platforms](https://github.com/configcat#-official-open-source-sdks)
- [Documentation](https://configcat.com/docs)
- [Blog](https://configcat.com/blog)
