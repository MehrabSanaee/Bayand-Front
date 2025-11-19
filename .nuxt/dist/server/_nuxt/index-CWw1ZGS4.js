import { u as useHead } from "./index-C2merokO.js";
import { reactive, unref, useSSRContext } from "vue";
import { b as useNuxtApp } from "../server.mjs";
import { u as useState } from "./state-_I5XcLqc.js";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./mobile-xapPMBEI.js";
import _sfc_main$2 from "./desktop-C3iud6Xc.js";
import "@unhead/shared";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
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
import "./item-B02QSnSs.js";
import "./fontIcon-BeCvtKS8.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./nuxt-link-DRGY1ko4.js";
import "./fetch-BlnRqqwB.js";
import "./virtual_public-D7D2gNDn.js";
import "swiper/vue";
import "moment-jalaali";
import "./confirm-CE4wUoys.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "لند تک"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "وام های من";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      items: [
        {
          name: "مهربانی بانک ملت",
          number: 1,
          per: 11e6,
          date: "1403/02/02",
          penalty: {
            type: 1,
            value: 1e6
          },
          price: 1e7,
          status: {
            id: 1,
            title: "پرداخت شده",
            slug: "complete"
          }
        },
        {
          name: "مهربانی بانک ملت",
          number: 2,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: "",
            value: "-"
          },
          price: 1e7,
          status: {
            id: 2,
            title: "در انتظار پرداخت",
            slug: "pending"
          }
        },
        {
          name: "مهربانی بانک ملت",
          number: 3,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: 0,
            value: 1e6
          },
          price: 11e6,
          status: {
            id: 3,
            title: "پرداخت نشده",
            slug: "error"
          }
        },
        {
          name: "مهربانی بانک ملت",
          number: 4,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: 0,
            value: 1e6
          },
          price: 11e6,
          status: {
            id: 3,
            title: "پرداخت نشده",
            slug: "error"
          }
        },
        {
          name: "مهربانی بانک ملت",
          number: 5,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: 0,
            value: 1e6
          },
          price: 11e6,
          status: {
            id: 3,
            title: "پرداخت نشده",
            slug: "error"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-CWw1ZGS4.js.map
