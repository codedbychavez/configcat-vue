<script setup lang="ts">
import { FeatureWrapper, User } from 'configcat-vue';

const appUser = new User("user-identifier");
</script>

<template>
  <FeatureWrapper feature-key="myFeature" :user-object="appUser">
      <p>My Feature</p>
    <template #else>
      <p>This feature is unavailable</p>
    </template>
    <template #loading>
      <p>Loading...</p>
    </template>
  </FeatureWrapper>
</template>

<style scoped></style>
