import { _ as _sfc_main$3 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_1 } from './shop-oOnDvKFb.mjs';
import { reactive, withAsyncContext, ref, computed, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderStyle, ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrRenderList } from 'vue/server-renderer';
import _sfc_main$1 from './category-Cy-Ci85n.mjs';
import _sfc_main$2 from './loans-C-gu3JPK.mjs';
import 'swiper/vue';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'axios';

const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  async setup(__props) {
    let __temp, __restore;
    reactive({
      filter: "all"
    });
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/vendors", { baseURL: config.public.apiBaseUrl, headers: { "Authorization": "Bearer " + auth.getToken() } }, "$Bw1b8aJvva")), __temp = await __temp, __restore(), __temp);
    const vendors = ref([]);
    const filterTypes = ref([]);
    const selectedCategories = ref([]);
    const selectedLoan = ref(null);
    const selectedLoanName = ref("");
    const searchQuery = ref("");
    const navigateToWebsite = (url) => {
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
      }
      (undefined).open(url, "_blank", "noopener noreferrer");
    };
    const updateSelectedCategories = (categories) => {
      selectedCategories.value = categories;
    };
    const updateSelectedLoan = (loanId) => {
      if (loanId !== "all") {
        selectedLoan.value = loanId;
        const selectedVendor = vendors.value.find(
          (vendor) => vendor.loan_data.some((loanData) => loanData.loan_id === loanId)
        );
        if (selectedVendor) {
          const selectedLoanItem = selectedVendor.loan_data.find((loanData) => loanData.loan_id === loanId);
          if (selectedLoanItem) {
            selectedLoanName.value = selectedLoanItem.loan.name;
          }
        }
      } else {
        selectedLoan.value = null;
      }
    };
    const fetchVendors = async () => {
      try {
        const response = await fetch(`${config.public.apiBaseUrl}/vendors`, {
          headers: { "Authorization": "Bearer " + auth.getToken() }
        });
        vendors.value = await response.json();
      } catch (error) {
        console.error("There was an error fetching the vendors!", error);
      }
    };
    const filteredVendors = computed(() => {
      let filtered = data.value;
      if (filterTypes.value.length > 0) {
        filtered = filtered.filter((vendor) => filterTypes.value.includes(vendor.type));
      }
      if (selectedCategories.value.length > 0) {
        filtered = filtered.filter((vendor) => selectedCategories.value.includes(vendor.category_id));
      }
      if (searchQuery.value) {
        filtered = filtered.filter((vendor) => vendor.name.toLowerCase().includes(searchQuery.value.toLowerCase()));
      }
      if (selectedLoan.value) {
        filtered = filtered.filter(
          (vendors2) => vendors2.loan_data.some((loanData) => loanData.loan_id === selectedLoan.value)
        );
      }
      return filtered;
    });
    fetchVendors();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$3;
      const _component_shop = __nuxt_component_1;
      _push(`<!--[--><div class="container"><div class="row mb-3"><div class="col-sm-12 d-flex align-items-center justify-content-between"><div class="d-flex align-items-center justify-content-around"><button class="btn btn-primary h-75" type="button" data-bs-toggle="modal" data-bs-target="#categoryModal"> \u0627\u0646\u062A\u062E\u0627\u0628 \u062F\u0633\u062A\u0647 \u0628\u0646\u062F\u06CC </button>`);
      if (!unref(selectedLoanName)) {
        _push(`<button class="btn btn-primary h-75" style="${ssrRenderStyle({ "margin-right": "10px" })}" type="button" data-bs-toggle="modal" data-bs-target="#loansModal"> \u067E\u0630\u06CC\u0631\u0646\u062F\u06AF\u0627\u0646 \u0647\u0645\u0647 \u0648\u0627\u0645 \u0647\u0627 </button>`);
      } else {
        _push(`<button class="btn btn-primary h-75" style="${ssrRenderStyle({ "margin-right": "10px" })}" type="button" data-bs-toggle="modal" data-bs-target="#loansModal">${ssrInterpolate(unref(selectedLoanName))}</button>`);
      }
      _push(`<label for="number" class="font-size-14 fw-bold" style="${ssrRenderStyle({ "margin-right": "10px" })}"> \u0646\u0648\u0639 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647:</label><button class="${ssrRenderClass([{
        "btn-outline-primary bg-primary-subtle bg-primary": unref(filterTypes).includes("online"),
        "btn-outline-light bg-white": !unref(filterTypes).includes("online")
      }, "btn border-1 mx-1 btn-sm badge text-dark font-size-14"])}">`);
      if (unref(filterTypes).includes("online")) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0622\u0646\u0644\u0627\u06CC\u0646 </button><button class="${ssrRenderClass([{
        "btn-outline-primary bg-primary-subtle bg-primary": unref(filterTypes).includes("offline"),
        "btn-outline-light bg-white": !unref(filterTypes).includes("offline")
      }, "btn border-1 mx-1 btn-sm badge text-dark font-size-14 ms-4"])}">`);
      if (unref(filterTypes).includes("offline")) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u062D\u0636\u0648\u0631\u06CC </button></div><div class="input-group border border-1 border-light rounded mb-3 w-25" style="${ssrRenderStyle({ "padding": "1px" })}"><input type="search" class="form-control bg-white border-0 py-3" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0" })}" placeholder="\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u0631\u0627 \u062C\u0633\u062A\u062C\u0648 \u06A9\u0646\u06CC\u062F."${ssrRenderAttr("value", unref(searchQuery))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#222",
        class: "",
        name: "search",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`</span></div></div></div><div class="row my-5">`);
      if (unref(filteredVendors).length > 0) {
        _push(`<!--[-->`);
        ssrRenderList(unref(filteredVendors), (vendor) => {
          _push(`<div class="col-sm-3 mt-4">`);
          _push(ssrRenderComponent(_component_shop, {
            show: false,
            image: vendor.banner,
            text: vendor.name,
            loans: vendor.loan_data,
            type: vendor.type
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="row"${_scopeId}><div class="col-sm-12"${_scopeId}><p${_scopeId}>${ssrInterpolate(vendor.information)}</p></div><div class="col-sm-12"${_scopeId}><button class="btn btn-primary btn-lg d-block w-100 font-size-18 py-2"${_scopeId}>\u062E\u0631\u06CC\u062F</button></div></div>`);
              } else {
                return [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-sm-12" }, [
                      createVNode("p", null, toDisplayString(vendor.information), 1)
                    ]),
                    createVNode("div", { class: "col-sm-12" }, [
                      createVNode("button", {
                        onClick: ($event) => navigateToWebsite(vendor.website),
                        class: "btn btn-primary btn-lg d-block w-100 font-size-18 py-2"
                      }, "\u062E\u0631\u06CC\u062F", 8, ["onClick"])
                    ])
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="col-sm-3 mt-4"> \u0645\u0648\u0631\u062F\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F </div>`);
      }
      _push(`</div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, { "onUpdate:selectedCategories": updateSelectedCategories }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { "onUpdate:selectedLoan": updateSelectedLoan }, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/index/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-C0qMfbjD.mjs.map
