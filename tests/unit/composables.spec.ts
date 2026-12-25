import { mount, flushPromises } from "@vue/test-utils";
import { test, expect, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { User, useConfigCatClient, useFeatureFlag, type IUser } from "../../src";
import { SimpleValueConfigCatClientMock } from "../mocks/ConfigCatClientMocks";

// Mount the composable inside a component setup script
function mountComposable<T>(composable: () => T, configCatClient?: unknown) {
  let result!: T;
  const TestComponent = defineComponent({
    setup() {
      result = composable();
      return () => null;
    },
  });
  const wrapper = mount(TestComponent, {
    global: configCatClient ? { provide: { configCatClient } } : {},
  });
  return { result, wrapper };
}

const settingKey = "mySetting";

// Test useConfigCatClient

test("useConfigCatClient should return the client provided by the plugin", () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);

  const { result, wrapper } = mountComposable(() => useConfigCatClient(), clientMock);

  try {
    expect(result).toBe(clientMock);
  } finally {
    wrapper.unmount();
  }
});

test("useConfigCatClient should throw when the plugin is not installed", () => {
  expect(() => mountComposable(() => useConfigCatClient())).toThrow("ConfigCatPlugin was not installed.");
});

// Test useFeatureFlag

test("useFeatureFlag should be loading until the client is ready, then return the value", async () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);

  const { result, wrapper } = mountComposable(() => useFeatureFlag(settingKey, "gray"), clientMock);

  try {
    // When loading, the default value is returned
    expect(result.loading.value).toBe(true);
    expect(result.value.value).toBe("gray");

    await clientMock.setReady("blue");

    expect(result.loading.value).toBe(false);
    expect(result.value.value).toBe("blue");
  } finally {
    wrapper.unmount();
  }
});

test("useFeatureFlag should return a cached value right away, without loading", async () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);
  await clientMock.setReady(10);

  const { result, wrapper } = mountComposable(() => useFeatureFlag(settingKey, 0), clientMock);

  try {
    // No `await` since the value must be available synchronously
    expect(result.loading.value).toBe(false);
    expect(result.value.value).toBe(10);
  } finally {
    wrapper.unmount();
  }
});

test("useFeatureFlag should update when the config changes", async () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);
  await clientMock.setReady("blue");

  const { result, wrapper } = mountComposable(() => useFeatureFlag(settingKey, "gray"), clientMock);

  try {
    expect(result.value.value).toBe("blue");

    clientMock.changeValue("green");
    await flushPromises();

    expect(result.value.value).toBe("green");
  } finally {
    wrapper.unmount();
  }
});

test("useFeatureFlag should re-evaluate when the user ref changes", async () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);
  await clientMock.setReady(false);

  // Return true only for "user-b".
  vi.spyOn(clientMock, "getValueAsync").mockImplementation(
    async (_key, _defaultValue, user) => (user?.identifier === "user-b") as any
  );

  const user = ref<IUser>(new User("user-a"));
  const { result, wrapper } = mountComposable(() => useFeatureFlag(settingKey, false, user), clientMock);

  try {
    await flushPromises();
    expect(result.value.value).toBe(false);

    user.value = new User("user-b");
    await flushPromises();

    expect(result.value.value).toBe(true);
  } finally {
    wrapper.unmount();
  }
});

test("useFeatureFlag should ignore an older result that finishes after a newer one", async () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);
  await clientMock.setReady(false);

  // Pause each lookup until the test resolves for it to finish in order.
  const resolveFor: Record<string, (value: boolean) => void> = {};
  vi.spyOn(clientMock, "getValueAsync").mockImplementation(
    (_key, _defaultValue, user) => new Promise((resolve) => (resolveFor[user!.identifier] = resolve as any))
  );

  const user = ref<IUser>(new User("user-a"));
  const { result, wrapper } = mountComposable(() => useFeatureFlag(settingKey, false, user), clientMock);

  try {
    user.value = new User("user-b");
    await flushPromises();

    // The newer lookup (user-b) finishes first, then the older one (user-a)
    resolveFor["user-b"](true);
    await flushPromises();
    resolveFor["user-a"](false);
    await flushPromises();

    expect(result.value.value).toBe(true);
  } finally {
    wrapper.unmount();
  }
});

test("useFeatureFlag should stop updating after the component unmounts", async () => {
  const clientMock = new SimpleValueConfigCatClientMock(settingKey);
  await clientMock.setReady("blue");

  const { result, wrapper } = mountComposable(() => useFeatureFlag(settingKey, "gray"), clientMock);
  await flushPromises();

  wrapper.unmount();

  clientMock.changeValue("green");
  await flushPromises();

  expect(result.value.value).toBe("blue");
});
