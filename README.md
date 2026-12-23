# ConfigCat SDK for Vue applications

[![npm - configcat-vue](https://img.shields.io/badge/npm-configcat--vue-green?logo=npm&logoColor=white)](https://www.npmjs.com/package/configcat-vue)

A community-maintained SDK for connecting Vue 3 apps to [ConfigCat](https://configcat.com).

## What you can do with this SDK

- Turn features in your Vue.js app on or off, or roll them back, without redeploying.
- Use targeting rules and percentage options to control who gets each feature, including for A/B tests.
- Show or hide parts of your UI with the `FeatureWrapper` component, with built-in `else` and `loading` states.
- React to flag changes in real time, without a page reload.

## Getting started

### 1. Install the package

Install the [package from NPM](https://www.npmjs.com/package/configcat-vue):

```bash
npm install configcat-vue
```

### 2. Copy your ConfigCat SDK Key

- If you are logged in, visit [https://app.configcat.com/sdkkey](https://app.configcat.com/sdkkey).

- Or, in the ConfigCat Dashboard, click the **VIEW SDK KEY** button at the top right corner:

<img src="screenshots/location-of-the-view-sdk-button_192dpi.png" alt="The VIEW SDK KEY button at the top right of the ConfigCat Dashboard" width="1366" height="384" decoding="async" loading="lazy">

### 3. Import and initialize the ConfigCat plugin

In `main.ts`:

```ts
import { createApp } from "vue";
import App from "./App.vue";
import { ConfigCatPlugin, PollingMode } from "configcat-vue";

const app = createApp(App);

app.use(ConfigCatPlugin, {
  sdkKey: "YOUR-CONFIGCAT-SDK-KEY",
  pollingMode: PollingMode.AutoPoll, // optional
  clientOptions: { // configure client options
    pollIntervalSeconds: 5, // 60 is the default
  },
});

app.mount("#app");
```

### 4. Use a feature flag in your component

This SDK provides a `FeatureWrapper` component that accepts `feature-key` and `user-object` props. Use it in any `.vue` file for boolean (on/off) feature flags:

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

`FeatureWrapper` updates automatically when the flag changes. If you also need to run code when that happens (for example, logging), listen for the `flag-value-changed` event.

## Sample/demo app

- [Vue sample](https://github.com/codedbychavez/configcat-vue/tree/main/samples/vue-sample)

## Polling modes

The ConfigCat SDK supports 3 different polling strategies to fetch feature flags and settings from the ConfigCat CDN. Once the latest data is downloaded, it is stored in the cache; then the SDK uses the cached data to evaluate feature flags and settings. Read more about polling modes and how to use them at [ConfigCat Docs](https://configcat.com/docs/sdk-reference/js/overview/#polling-modes).

## Sensitive information handling

Frontend/mobile SDKs run in your users' browsers/devices. They download a [config JSON](https://configcat.com/docs/requests/) file from ConfigCat's CDN servers. Since the SDK Key is included in the URL path of this file, your users can access both the SDK Key and the contents of the config JSON (including feature flag keys, feature flag values, targeting rules, percentage options, etc.)

However, the SDK Key provides read-only access: it only allows downloading your config JSON file, but it cannot be used to modify the corresponding config in your ConfigCat account.

If you want to prevent your users from accessing your SDK Key and the contents of your config JSON file, we recommend using the SDK in your backend services only. You can then provide a secure API endpoint for your frontend/mobile applications to evaluate feature flags and settings for your users.

Also, we suggest using [confidential text comparators](https://configcat.com/docs/targeting/targeting-rule/user-condition/#confidential-text-comparators) in the targeting rules for feature flags and settings used in frontend/mobile SDKs.

## Documentation

Read the full documentation at: [https://configcat.com/docs/sdk-reference/community/vue/](https://configcat.com/docs/sdk-reference/community/vue/).

## Contributing

Want to help improve this project?

Whether you're good at coding, writing documentation, testing, or bug reporting, feel free to contribute. [Open an issue](https://github.com/codedbychavez/configcat-vue/issues) to report a bug or suggest an idea, or send a pull request.

## About ConfigCat

ConfigCat is a feature flag and configuration management service that lets you separate releases from deployments. You can turn your features ON/OFF using the <a href="https://app.configcat.com" target="_blank">ConfigCat Dashboard</a> even after they are deployed. ConfigCat lets you target specific user groups based on region, email, or other custom user attributes.

ConfigCat is a <a href="https://configcat.com" target="_blank">hosted feature flag service</a>. Manage feature toggles across frontend, backend, mobile, and desktop apps. <a href="https://configcat.com" target="_blank">Alternative to LaunchDarkly</a>. Management app + feature flag SDKs.

- [Official ConfigCat SDKs for other platforms](https://github.com/configcat#-official-open-source-sdks)
- [Documentation](https://configcat.com/docs)
- [Blog](https://configcat.com/blog)
