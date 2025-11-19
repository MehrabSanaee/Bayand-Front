import { m as defineNuxtRouteMiddleware, e as useAuthStore, a as navigateTo } from "../server.mjs";
import "vue";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
import "vue/server-renderer";
const guest = defineNuxtRouteMiddleware((to, from) => {
  const auth = useAuthStore();
  if (auth.token) {
    return navigateTo("/account");
  }
});
export {
  guest as default
};
//# sourceMappingURL=guest-Mx0udGsB.js.map
