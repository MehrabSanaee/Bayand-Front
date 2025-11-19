import { m as defineNuxtRouteMiddleware, a as navigateTo } from './server.mjs';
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

const check = defineNuxtRouteMiddleware((to) => {
  console.log(1);
  if (to.path.includes("includes")) {
    return navigateTo("/404", { replace: true });
  }
});

export { check as default };
//# sourceMappingURL=check-uPF_Ndrf.mjs.map
