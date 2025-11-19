import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_1 } from './loanItem-4bLdFMxP.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, reactive, computed, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
  __name: "mobile",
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
    }, "$iYO421NLOu")), __temp = await __temp, __restore(), __temp);
    const loanFilter = reactive({
      all: true,
      BL: false,
      VL: false,
      CW: false
    });
    const toggleFilter = (filter) => {
      loanFilter.all = false;
      loanFilter[filter] = !loanFilter[filter];
      if (loanFilter.BL === false && loanFilter.CW === false && loanFilter.VL === false) {
        loanFilter.all = true;
      }
    };
    const filteredData = computed(() => {
      if (loanFilter.all) {
        return data.value;
      }
      return data.value.filter((loan) => {
        if (loanFilter.BL && loan.type === "BL")
          return true;
        if (loanFilter.VL && loan.type === "VL")
          return true;
        if (loanFilter.CW && loan.type === "CW")
          return true;
        return false;
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_loan_item = __nuxt_component_1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))} data-v-07b9c388><div class="col-sm-12 my-2" data-v-07b9c388><div class="px-2 d-flex justify-content-end" data-v-07b9c388><button class="${ssrRenderClass({
        "btn border-1 mx-1 btn-outline-light btn-sm badge font-size-14 bg-white text-dark": !unref(loanFilter).all,
        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).all
      })}" data-v-07b9c388>`);
      if (unref(loanFilter).all) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0647\u0645\u0647</button><div class="mx-2 border-start border-2" data-v-07b9c388></div>`);
      _push(ssrRenderComponent(unref(Swiper), {
        "slides-per-view": "auto",
        scrollbar: "",
        "space-between": "2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button class="${ssrRenderClass({
                    "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).VL === true,
                    "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).VL === true
                  })}" data-v-07b9c388${_scopeId2}>`);
                  if (unref(loanFilter).VL === true) {
                    _push3(ssrRenderComponent(_component_font_icon, {
                      color: "#3022BB",
                      name: "check-circle",
                      size: "20"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(` \u0648\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u06CC </button>`);
                } else {
                  return [
                    createVNode("button", {
                      class: {
                        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).VL === true,
                        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).VL === true
                      },
                      onClick: ($event) => toggleFilter("VL")
                    }, [
                      unref(loanFilter).VL === true ? (openBlock(), createBlock(_component_font_icon, {
                        key: 0,
                        color: "#3022BB",
                        name: "check-circle",
                        size: "20"
                      })) : createCommentVNode("", true),
                      createTextVNode(" \u0648\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u06CC ")
                    ], 10, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button class="${ssrRenderClass({
                    "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).BL === true,
                    "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).BL === true
                  })}" data-v-07b9c388${_scopeId2}>`);
                  if (unref(loanFilter).BL === true) {
                    _push3(ssrRenderComponent(_component_font_icon, {
                      color: "#3022BB",
                      name: "check-circle",
                      size: "20"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(` \u0648\u0627\u0645 \u0628\u0627\u0646\u06A9\u06CC </button>`);
                } else {
                  return [
                    createVNode("button", {
                      class: {
                        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).BL === true,
                        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).BL === true
                      },
                      onClick: ($event) => toggleFilter("BL")
                    }, [
                      unref(loanFilter).BL === true ? (openBlock(), createBlock(_component_font_icon, {
                        key: 0,
                        color: "#3022BB",
                        name: "check-circle",
                        size: "20"
                      })) : createCommentVNode("", true),
                      createTextVNode(" \u0648\u0627\u0645 \u0628\u0627\u0646\u06A9\u06CC ")
                    ], 10, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button class="${ssrRenderClass({
                    "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).CW === true,
                    "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).CW === true
                  })}" data-v-07b9c388${_scopeId2}>`);
                  if (unref(loanFilter).CW === true) {
                    _push3(ssrRenderComponent(_component_font_icon, {
                      color: "#3022BB",
                      name: "check-circle",
                      size: "20"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(` \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u06CC\u062F \u0628\u062F\u0648\u0646 \u0628\u0647\u0631\u0647</button>`);
                } else {
                  return [
                    createVNode("button", {
                      class: {
                        "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).CW === true,
                        "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).CW === true
                      },
                      onClick: ($event) => toggleFilter("CW")
                    }, [
                      unref(loanFilter).CW === true ? (openBlock(), createBlock(_component_font_icon, {
                        key: 0,
                        color: "#3022BB",
                        name: "check-circle",
                        size: "20"
                      })) : createCommentVNode("", true),
                      createTextVNode(" \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u06CC\u062F \u0628\u062F\u0648\u0646 \u0628\u0647\u0631\u0647")
                    ], 10, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("button", {
                    class: {
                      "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).VL === true,
                      "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).VL === true
                    },
                    onClick: ($event) => toggleFilter("VL")
                  }, [
                    unref(loanFilter).VL === true ? (openBlock(), createBlock(_component_font_icon, {
                      key: 0,
                      color: "#3022BB",
                      name: "check-circle",
                      size: "20"
                    })) : createCommentVNode("", true),
                    createTextVNode(" \u0648\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u06CC ")
                  ], 10, ["onClick"])
                ]),
                _: 1
              }),
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("button", {
                    class: {
                      "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).BL === true,
                      "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).BL === true
                    },
                    onClick: ($event) => toggleFilter("BL")
                  }, [
                    unref(loanFilter).BL === true ? (openBlock(), createBlock(_component_font_icon, {
                      key: 0,
                      color: "#3022BB",
                      name: "check-circle",
                      size: "20"
                    })) : createCommentVNode("", true),
                    createTextVNode(" \u0648\u0627\u0645 \u0628\u0627\u0646\u06A9\u06CC ")
                  ], 10, ["onClick"])
                ]),
                _: 1
              }),
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("button", {
                    class: {
                      "btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white": !unref(loanFilter).CW === true,
                      "btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle": unref(loanFilter).CW === true
                    },
                    onClick: ($event) => toggleFilter("CW")
                  }, [
                    unref(loanFilter).CW === true ? (openBlock(), createBlock(_component_font_icon, {
                      key: 0,
                      color: "#3022BB",
                      name: "check-circle",
                      size: "20"
                    })) : createCommentVNode("", true),
                    createTextVNode(" \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u06CC\u062F \u0628\u062F\u0648\u0646 \u0628\u0647\u0631\u0647")
                  ], 10, ["onClick"])
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="col-sm-12 my-2" data-v-07b9c388><div class="row" data-v-07b9c388><!--[-->`);
      ssrRenderList(unref(filteredData), (loan, index) => {
        _push(`<div class="col-sm-3 my-3" data-v-07b9c388>`);
        _push(ssrRenderComponent(_component_loan_item, {
          show: false,
          image: "/images/loanIcon.png",
          price: loan.credit_limit,
          text: loan.name
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="row" data-v-07b9c388${_scopeId}><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" data-v-07b9c388${_scopeId}><span class="mx-1" data-v-07b9c388${_scopeId}>\u062D\u062F\u0627\u06A9\u062B\u0631 \u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="mx-1" data-v-07b9c388${_scopeId}>${ssrInterpolate(loan.payback_period)} \u0645\u0627\u0647\u0647</span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" data-v-07b9c388${_scopeId}><span class="mx-1" data-v-07b9c388${_scopeId}>\u0645\u06CC\u0632\u0627\u0646 \u0628\u0647\u0631\u0647:</span><span class="mx-1" data-v-07b9c388${_scopeId}>${ssrInterpolate(loan.interest_rate)} \u062F\u0631\u0635\u062F \u0633\u0627\u0644\u06CC\u0627\u0646\u0647</span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" data-v-07b9c388${_scopeId}><span class="mx-1" data-v-07b9c388${_scopeId}>\u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A:</span><span class="mx-1" data-v-07b9c388${_scopeId}>${ssrInterpolate(unref($helper).getCurrency(loan.Infrastructure_cost))} \u0631\u06CC\u0627\u0644 </span></div><div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center" data-v-07b9c388${_scopeId}><span class="mx-1 text-center" data-v-07b9c388${_scopeId}>${ssrInterpolate(loan.info)}</span></div><div class="col-sm-12 my-2" data-v-07b9c388${_scopeId}>`);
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
                    createVNode("span", { class: "mx-1" }, toDisplayString(loan.payback_period) + " \u0645\u0627\u0647\u0647", 1)
                  ]),
                  createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                    createVNode("span", { class: "mx-1" }, "\u0645\u06CC\u0632\u0627\u0646 \u0628\u0647\u0631\u0647:"),
                    createVNode("span", { class: "mx-1" }, toDisplayString(loan.interest_rate) + " \u062F\u0631\u0635\u062F \u0633\u0627\u0644\u06CC\u0627\u0646\u0647", 1)
                  ]),
                  createVNode("div", { class: "col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center" }, [
                    createVNode("span", { class: "mx-1" }, "\u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A:"),
                    createVNode("span", { class: "mx-1" }, toDisplayString(unref($helper).getCurrency(loan.Infrastructure_cost)) + " \u0631\u06CC\u0627\u0644 ", 1)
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
      _push(`<!--]--></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/index/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const mobile = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-07b9c388"]]);

export { mobile as default };
//# sourceMappingURL=mobile-8exQXR1R.mjs.map
