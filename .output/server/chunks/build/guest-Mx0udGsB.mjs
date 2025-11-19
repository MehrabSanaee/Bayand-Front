import { m as defineNuxtRouteMiddleware, e as useAuthStore, a as navigateTo } from './server.mjs';
import 'vue';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'vue/server-renderer';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'axios';

const guest = defineNuxtRouteMiddleware((to, from) => {
  const auth = useAuthStore();
  if (auth.token) {
    return navigateTo("/account");
  }
});

export { guest as default };
//# sourceMappingURL=guest-Mx0udGsB.mjs.map
