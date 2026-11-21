<template>
  <div>در حال ورود به سیستم...</div>
</template>

<script setup>
import {useAuthStore} from "~/stores/auth";
const router = useRouter();
const route = useRoute();
const token = ref(route.query.token);
const userId = ref(route.query.userId);
const {$api} = useNuxtApp();
const auth = useAuthStore();
onMounted(async () => {
  if (token) {
    await $api.create('/auth/loginAsUser', {
      userId: userId.value,
    }).then((value) => {
      if (value.data.status) {

        auth.setToken(value.data.token);
        auth.setUser(value.data.user);
        router.push('/account');
      } else {
        console.log('خطا در ورود به سیستم:', value.data.error);
      }
    }).catch((error) => {
      console.error('خطا در ورود به سیستم:', error);
    })
  } else {
    console.error('خطا در ورود به سیستم');
  }
});
</script>


