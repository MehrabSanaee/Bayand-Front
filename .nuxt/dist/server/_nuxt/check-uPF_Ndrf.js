import { m as defineNuxtRouteMiddleware, a as navigateTo } from "../server.mjs";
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
const check = defineNuxtRouteMiddleware((to) => {
  console.log(1);
  if (to.path.includes("includes")) {
    return navigateTo("/404", { replace: true });
  }
});
export {
  check as default
};
//# sourceMappingURL=check-uPF_Ndrf.js.map
