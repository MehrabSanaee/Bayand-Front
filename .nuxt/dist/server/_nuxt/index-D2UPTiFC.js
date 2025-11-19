import { reactive, unref, useSSRContext } from "vue";
import { b as useNuxtApp } from "../server.mjs";
import { u as useHead } from "./index-C2merokO.js";
import { u as useState } from "./state-_I5XcLqc.js";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./mobile-DxCTPnlj.js";
import _sfc_main$2 from "./desktop-DJXaRSvm.js";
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
import "./nuxt-link-DRGY1ko4.js";
import "./fontIcon-BeCvtKS8.js";
import "./fetch-BlnRqqwB.js";
import "./virtual_public-D7D2gNDn.js";
import "moment-jalaali";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "پشتیبانی"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "پشتیبانی";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      items: [
        {
          title: "درخواست وام",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 1,
            title: "پاسخ داده شده",
            slug: "wait"
          }
        },
        {
          title: "درخواست وام",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 2,
            title: "در حال بررسی",
            slug: "pending"
          }
        },
        {
          title: "درخواست وام",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 3,
            title: "بسته شده",
            slug: "done"
          }
        },
        {
          title: "درخواست وام",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 3,
            title: "بسته شده",
            slug: "done"
          }
        },
        {
          title: "درخواست وام",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 3,
            title: "بسته شده",
            slug: "done"
          }
        }
      ]
    });
    useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(_sfc_main$1, { data: unref(data) }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? void 0 : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(ssrRenderComponent(_sfc_main$2, { data: unref(data) }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/ticket/index/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-D2UPTiFC.js.map
