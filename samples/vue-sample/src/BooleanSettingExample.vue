<script setup lang="ts">
import { FeatureWrapper, User } from 'configcat-vue';
const appUser = new User("user-identifier");
</script>

<template>
  <FeatureWrapper feature-key="myBooleanSetting" :user-object="appUser">
    <p>The value of "myBooleanSetting" is: True</p>
    <template #else>
      <p>The value of "myBooleanSetting" is: False</p>
    </template>
    <template #loading>
      <p>Loading...</p>
    </template>
  </FeatureWrapper>
</template>