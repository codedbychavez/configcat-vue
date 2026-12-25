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