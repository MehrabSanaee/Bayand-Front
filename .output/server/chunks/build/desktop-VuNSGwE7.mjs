import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_1 } from './loanItem-4bLdFMxP.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, reactive, ref, computed, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrInterpolate, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-D7D2gNDn.mjs';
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
    const { $helper, $api } = useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const token = auth.getToken();
    const { data, pending, error } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/loanList", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${token}`
      }
    }, "$ov5e47iqWP")), __temp = await __temp, __restore(), __temp);
    [__temp, __restore] = withAsyncContext(() => useFetch("/balon/loan-policies", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${token}`
      }
    }, "$RVsE1tYbUA")), __temp = await __temp, __restore();
    const loanFilter = reactive({
      all: true,
      BL: false,
      VL: false,
      CW: false
    });
    const searchQuery = ref("");
    const filteredData = computed(() => {
      if (loanFilter.all) {
        return data.value.filter(
          (loan) => loan.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        );
      }
      return data.value.filter((loan) => {
        if (loanFilter.BL && loan.type === "BL" && loan.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
          return true;
        if (loanFilter.VL && loan.type === "VL" && loan.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
          return true;
        if (loanFilter.CW && loan.type === "CW" && loan.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
          return true;
        return false;
      });
    });
    const getMaxPaybackPeriod = (paybackPeriod) => {
      try {
        const periods = JSON.parse(paybackPeriod);
        if (Array.isArray(periods) && periods.length > 0) {
          return Math.max(...periods.map(Number)).toString();
        }
        return "--";
      } catch (e) {
        return "--";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_loan_item = __nuxt_component_1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-12 my-2"><div class="alert alert-info border-0 m-0" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "mt-1",
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-13">\u0628\u0627 \u062C\u0633\u062A\u062C\u0648 \u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D \u0647\u0627\u06CC \u0627\u0642\u0633\u0627\u0637\u06CC \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u062E\u0648\u062F \u0627\u0632 \u0641\u0631\u0648\u0634\u0646\u062F\u06AF\u0627\u0646 \u0637\u0631\u0641 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u06CC\u0646\u062F\u060C \u0627\u0642\u062F\u0627\u0645 \u0646\u0645\u0627\u06CC\u06CC\u062F.</span></div></div><div class="col-sm-9 d-flex align-items-center justify-content-start my-2"><div class="px-2 border-start border-1"><button class="${ssrRenderClass({
        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).all,
        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).all
      })}">`);
      if (unref(loanFilter).all) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0647\u0645\u0647</button></div><div class="px-2"><button class="${ssrRenderClass({
        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).CW === true,
        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).CW === true
      })}">`);
      if (unref(loanFilter).CW === true) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u06CC\u062F \u0628\u062F\u0648\u0646 \u0628\u0647\u0631\u0647</button><button class="${ssrRenderClass({
        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).BL === true,
        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).BL === true
      })}">`);
      if (unref(loanFilter).BL === true) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0648\u0627\u0645 \u0628\u0627\u0646\u06A9\u06CC </button><button class="${ssrRenderClass({
        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).VL === true,
        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).VL === true
      })}">`);
      if (unref(loanFilter).VL === true) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0648\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u06CC </button></div></div><div class="col-sm-12 my-2">`);
      if (unref(filteredData).length >= 0) {
        _push(`<div class="row"><!--[-->`);
        ssrRenderList(unref(filteredData), (loan, index) => {
          _push(`<div class="col-sm-3">`);
          _push(ssrRenderComponent(_component_loan_item, {
            show: false,
            image: loan.logo ? "https://admin.bayand.ir/" + loan.logo : "/images/loanIcon.png",
            price: loan.credit_limit,
            text: loan.name
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="row"${_scopeId}><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center"${_scopeId}><span class="mx-1"${_scopeId}>\u062D\u062F\u0627\u06A9\u062B\u0631 \u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="mx-1"${_scopeId}>${ssrInterpolate(getMaxPaybackPeriod(loan.payback_period))} \u0645\u0627\u0647\u0647</span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center"${_scopeId}><span class="mx-1"${_scopeId}>\u0645\u06CC\u0632\u0627\u0646 \u0628\u0647\u0631\u0647:</span><span class="mx-1"${_scopeId}>${ssrInterpolate(loan.interest_rate)} \u062F\u0631\u0635\u062F \u0633\u0627\u0644\u06CC\u0627\u0646\u0647</span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center"${_scopeId}><span class="mx-1"${_scopeId}>\u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A:</span><span class="mx-1"${_scopeId}>${ssrInterpolate(unref($helper).getCurrency(loan.Infrastructure_cost))} \u062F\u0631\u0635\u062F </span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center"${_scopeId}><span class="mx-1 text-center"${_scopeId}>${ssrInterpolate(loan.info)}</span></div><div class="col-sm-12 my-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_nuxt_link, {
                  to: { path: "/account/request/create", query: { id: loan.id } },
                  class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`\u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D`);
                    } else {
                      return [
                        createTextVNode("\u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D")
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                return [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                      createVNode("span", { class: "mx-1" }, "\u062D\u062F\u0627\u06A9\u062B\u0631 \u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                      createVNode("span", { class: "mx-1" }, toDisplayString(getMaxPaybackPeriod(loan.payback_period)) + " \u0645\u0627\u0647\u0647", 1)
                    ]),
                    createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                      createVNode("span", { class: "mx-1" }, "\u0645\u06CC\u0632\u0627\u0646 \u0628\u0647\u0631\u0647:"),
                      createVNode("span", { class: "mx-1" }, toDisplayString(loan.interest_rate) + " \u062F\u0631\u0635\u062F \u0633\u0627\u0644\u06CC\u0627\u0646\u0647", 1)
                    ]),
                    createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                      createVNode("span", { class: "mx-1" }, "\u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A:"),
                      createVNode("span", { class: "mx-1" }, toDisplayString(unref($helper).getCurrency(loan.Infrastructure_cost)) + " \u062F\u0631\u0635\u062F ", 1)
                    ]),
                    createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center" }, [
                      createVNode("span", { class: "mx-1 text-center" }, toDisplayString(loan.info), 1)
                    ]),
                    createVNode("div", { class: "col-sm-12 my-2" }, [
                      createVNode(_component_nuxt_link, {
                        to: { path: "/account/request/create", query: { id: loan.id } },
                        class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("\u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D")
                        ]),
                        _: 2
                      }, 1032, ["to"])
                    ])
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--><div class="col-sm-3">`);
        _push(ssrRenderComponent(_component_loan_item, {
          show: false,
          image: "/images/blu.png",
          price: 85e7,
          text: "\u0648\u0627\u0645 \u0628\u0627\u0644\u0648\u0646 (\u0628\u0644\u0648\u0628\u0627\u0646\u06A9)"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="row"${_scopeId}><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center"${_scopeId}><span class="mx-1"${_scopeId}>\u062D\u062F\u0627\u06A9\u062B\u0631 \u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="mx-1"${_scopeId}>18 \u0645\u0627\u0647\u0647</span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center"${_scopeId}><span class="mx-1"${_scopeId}>\u0645\u06CC\u0632\u0627\u0646 \u0628\u0647\u0631\u0647:</span><span class="mx-1"${_scopeId}>22 \u062F\u0631\u0635\u062F \u0633\u0627\u0644\u06CC\u0627\u0646\u0647</span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center"${_scopeId}><span class="mx-1 text-center"${_scopeId}>${ssrInterpolate(`\u0648\u0627\u0645 \u0628\u0627\u0646\u06A9\u06CC \u062A\u0627 \u0633\u0642\u0641 85 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646 \u0635\u0631\u0641\u0627 \u062C\u0647\u062A \u062E\u0631\u06CC\u062F \u06A9\u0627\u0644\u0627 \u06CC\u0627 \u062E\u062F\u0645\u0627\u062A \u0627\u0632 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0637\u0631\u0641 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u06CC\u0646\u062F`)}</span></div><div class="col-sm-12 my-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_nuxt_link, {
                to: { path: "/account/request/balon" },
                class: "btn btn-primary btn-lg d-block w-100 font-size-13"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`\u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D`);
                  } else {
                    return [
                      createTextVNode("\u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row" }, [
                  createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                    createVNode("span", { class: "mx-1" }, "\u062D\u062F\u0627\u06A9\u062B\u0631 \u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                    createVNode("span", { class: "mx-1" }, "18 \u0645\u0627\u0647\u0647")
                  ]),
                  createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                    createVNode("span", { class: "mx-1" }, "\u0645\u06CC\u0632\u0627\u0646 \u0628\u0647\u0631\u0647:"),
                    createVNode("span", { class: "mx-1" }, "22 \u062F\u0631\u0635\u062F \u0633\u0627\u0644\u06CC\u0627\u0646\u0647")
                  ]),
                  createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center" }, [
                    createVNode("span", { class: "mx-1 text-center" }, toDisplayString(`\u0648\u0627\u0645 \u0628\u0627\u0646\u06A9\u06CC \u062A\u0627 \u0633\u0642\u0641 85 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646 \u0635\u0631\u0641\u0627 \u062C\u0647\u062A \u062E\u0631\u06CC\u062F \u06A9\u0627\u0644\u0627 \u06CC\u0627 \u062E\u062F\u0645\u0627\u062A \u0627\u0632 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0637\u0631\u0641 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u06CC\u0646\u062F`))
                  ]),
                  createVNode("div", { class: "col-sm-12 my-2" }, [
                    createVNode(_component_nuxt_link, {
                      to: { path: "/account/request/balon" },
                      class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("\u0627\u0646\u062A\u062E\u0627\u0628 \u0637\u0631\u062D")
                      ]),
                      _: 1
                    })
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img style="${ssrRenderStyle({ "width": "200px" })}" alt=""${ssrRenderAttr("src", _imports_0)}></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>\u0645\u0648\u0631\u062F\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F.</h4></div></div></div>`);
      }
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/index/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-VuNSGwE7.mjs.map
