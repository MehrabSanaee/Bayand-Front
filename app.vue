<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
import { onBeforeMount } from 'vue'
import {useAuthStore} from "~/stores/auth";

const auth = useAuthStore();

onBeforeMount(() => {
  auth.init();
});

const { $helper } = useNuxtApp();

onMounted(() => {
  // گرفتن تمام عناصر با کلاس "number-format"
  const elements = document.getElementsByClassName('number-format');

  // تبدیل اعداد داخل هر عنصر
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    el.textContent = $helper.numberEnToPer(el.textContent || '');
  }
})

</script>