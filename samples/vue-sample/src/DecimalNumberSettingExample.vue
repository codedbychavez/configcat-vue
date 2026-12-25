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