<script setup lang="ts">
import { useFeatureFlag } from 'configcat-vue';
const { value: myWholeNumberSettingValue, loading } = useFeatureFlag("myWholeNumberSetting", 25); // whole number
</script>

<template>
  <section class="whole-number-setting-example">
    <p v-if="loading"></p>
    <p v-else>The value of <code>myWholeNumberSetting</code> is: {{ myWholeNumberSettingValue }}</p>
  </section>
</template>