import { _ as _sfc_main$1, a as __nuxt_component_1 } from './item-B02QSnSs.mjs';
import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { u as useHead } from './index-C2merokO.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { ref, withAsyncContext, withCtx, createVNode, unref, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, Fragment, renderList, useSSRContext } from 'vue';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { P as ProgressBar } from './progressBar-DktRc8_R.mjs';
import modalConfirm from './confirm-CE4wUoys.mjs';
import moment from 'moment-jalaali';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '@unhead/shared';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import 'vue-router';
import 'axios';

const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useHead({
      title: "\u062E\u0627\u0646\u0647"
    });
    const { $helper } = useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const activeLoanIndex = ref(0);
    ref(0);
    const requestedIndex = ref(0);
    const creditIndex = ref(0);
    const creditData = ref(null);
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/userLoans", {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": `Bearer ${auth.getToken()}` }
    }, "$1KwMbWWI67")), __temp = await __temp, __restore(), __temp);
    const { data: balonData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/balon/requestList", {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": `Bearer ${auth.getToken()}` }
    }, "$NlG02JzDet")), __temp = await __temp, __restore(), __temp);
    console.log(auth.getToken());
    const credit = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/userCredit", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    }, "$NhSA4ZJ541")), __temp = await __temp, __restore(), __temp);
    if (credit.data.value) {
      creditData.value = credit.data.value.credit;
    } else {
      creditData.value = null;
    }
    const setActiveButton = (index) => {
      activeLoanIndex.value = index;
    };
    const setRequestedButton = (index) => {
      requestedIndex.value = index;
    };
    const setCreditButton = (index) => {
      creditIndex.value = index;
    };
    const convertToJalali = (date) => {
      return moment(date, "YYYY-MM-DD").format("jYYYY/jMM/jDD");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_dash_box = _sfc_main$1;
      const _component_dash_box_item = __nuxt_component_1;
      const _component_font_icon = _sfc_main$2;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<!--[--><div class="row"><div class="col-sm-10 m-auto">`);
      _push(ssrRenderComponent(_component_dash_box, { class: "row" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="col-xl-6"${_scopeId}><div class="row"${_scopeId}><div class="col-sm-12 my-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_dash_box_item, {
              index: 0,
              image: "/images/shapes/money-bag.webp",
              text: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645 \u062C\u062F\u06CC\u062F"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="row"${_scopeId2}><div class="col-sm-12"${_scopeId2}><div class="alert alert-info border-0 d-flex align-items-end" role="alert"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_font_icon, {
                    color: "#03A9F4",
                    class: "mt-1",
                    name: "info-circle",
                    size: "25",
                    type: "regular"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span class="px-3 font-size-16"${_scopeId2}>\u0646\u06A9\u0627\u062A \u0645\u0647\u0645 \u0642\u0628\u0644 \u0627\u0632 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645</span></div></div><div class="col-sm-12 my-2"${_scopeId2}><ul style="${ssrRenderStyle({ "text-align": "justify" })}"${_scopeId2}><li${_scopeId2}><span class="font-size-14"${_scopeId2}>\u0645\u062A\u0642\u0627\u0636\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0627\u0645 \u0628\u0627\u06CC\u062F \u0633\u0646 \u0628\u06CC\u0646 18 \u062A\u0627 68 \u0633\u0627\u0644 \u0648 \u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC B \u0648 A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F.</span></li><li${_scopeId2}><span class="font-size-14"${_scopeId2}>\u0627\u062E\u0630 \u0627\u0639\u062A\u0628\u0627\u0631 \u0645\u0646\u0648\u0637 \u0628\u0647 \u0627\u0631\u0627\u0626\u0647 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0646\u0641\u0634 \u0631\u0646\u06AF \u0635\u0631\u0641\u0627 \u0645\u062A\u0639\u0644\u0642 \u0628\u0647 \u0634\u062E\u0635 \u0645\u062A\u0642\u0627\u0636\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F.</span></li><li${_scopeId2}><span class="font-size-14"${_scopeId2}>\u0628\u0639\u062F \u0627\u0632 \u0627\u062A\u0645\u0627\u0645 \u0641\u0631\u0622\u06CC\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC\u060C \u0645\u0633\u0626\u0648\u0644\u06CC\u062A \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9 \u0628\u0647 \u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0628\u0627\u06CC\u0646\u062F \u0628\u0647 \u0622\u062F\u0631\u0633 \xAB\u062A\u0647\u0631\u0627\u0646\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0634\u0631\u06CC\u0639\u062A\u06CC\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0645\u0637\u0647\u0631\u06CC\u060C \u067E\u0644\u0627\u06A9 15\u060C \u0637\u0628\u0642\u0647 4\u060C \u0648\u0627\u062D\u062F 8\xBB \u0628\u0631\u0639\u0647\u062F\u0647 \u0645\u0634\u062A\u0631\u06CC \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F. (\u0627\u0632 \u0637\u0631\u06CC\u0642 \u0645\u0631\u0627\u062C\u0639\u0647 \u062D\u0636\u0648\u0631\u06CC \u06CC\u0627 \u0627\u0631\u0633\u0627\u0644 \u0633\u0631\u0648\u06CC\u0633 \u0647\u0627\u06CC \u067E\u0633\u062A\u06CC)</span></li></ul></div><div class="col-sm-12"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-14"${_scopeId2}>\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645 \u062C\u062F\u06CC\u062F</button></div></div>`);
                } else {
                  return [
                    createVNode("div", { class: "row" }, [
                      createVNode("div", { class: "col-sm-12" }, [
                        createVNode("div", {
                          class: "alert alert-info border-0 d-flex align-items-end",
                          role: "alert"
                        }, [
                          createVNode(_component_font_icon, {
                            color: "#03A9F4",
                            class: "mt-1",
                            name: "info-circle",
                            size: "25",
                            type: "regular"
                          }),
                          createVNode("span", { class: "px-3 font-size-16" }, "\u0646\u06A9\u0627\u062A \u0645\u0647\u0645 \u0642\u0628\u0644 \u0627\u0632 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645")
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-12 my-2" }, [
                        createVNode("ul", { style: { "text-align": "justify" } }, [
                          createVNode("li", null, [
                            createVNode("span", { class: "font-size-14" }, "\u0645\u062A\u0642\u0627\u0636\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0627\u0645 \u0628\u0627\u06CC\u062F \u0633\u0646 \u0628\u06CC\u0646 18 \u062A\u0627 68 \u0633\u0627\u0644 \u0648 \u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC B \u0648 A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F.")
                          ]),
                          createVNode("li", null, [
                            createVNode("span", { class: "font-size-14" }, "\u0627\u062E\u0630 \u0627\u0639\u062A\u0628\u0627\u0631 \u0645\u0646\u0648\u0637 \u0628\u0647 \u0627\u0631\u0627\u0626\u0647 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0646\u0641\u0634 \u0631\u0646\u06AF \u0635\u0631\u0641\u0627 \u0645\u062A\u0639\u0644\u0642 \u0628\u0647 \u0634\u062E\u0635 \u0645\u062A\u0642\u0627\u0636\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F.")
                          ]),
                          createVNode("li", null, [
                            createVNode("span", { class: "font-size-14" }, "\u0628\u0639\u062F \u0627\u0632 \u0627\u062A\u0645\u0627\u0645 \u0641\u0631\u0622\u06CC\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC\u060C \u0645\u0633\u0626\u0648\u0644\u06CC\u062A \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9 \u0628\u0647 \u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0628\u0627\u06CC\u0646\u062F \u0628\u0647 \u0622\u062F\u0631\u0633 \xAB\u062A\u0647\u0631\u0627\u0646\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0634\u0631\u06CC\u0639\u062A\u06CC\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0645\u0637\u0647\u0631\u06CC\u060C \u067E\u0644\u0627\u06A9 15\u060C \u0637\u0628\u0642\u0647 4\u060C \u0648\u0627\u062D\u062F 8\xBB \u0628\u0631\u0639\u0647\u062F\u0647 \u0645\u0634\u062A\u0631\u06CC \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F. (\u0627\u0632 \u0637\u0631\u06CC\u0642 \u0645\u0631\u0627\u062C\u0639\u0647 \u062D\u0636\u0648\u0631\u06CC \u06CC\u0627 \u0627\u0631\u0633\u0627\u0644 \u0633\u0631\u0648\u06CC\u0633 \u0647\u0627\u06CC \u067E\u0633\u062A\u06CC)")
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-12" }, [
                        createVNode("button", {
                          class: "btn btn-primary btn-lg d-block w-100 font-size-14",
                          onClick: ($event) => _ctx.$router.push("/account/request")
                        }, "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645 \u062C\u062F\u06CC\u062F", 8, ["onClick"])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="col-sm-12 my-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_dash_box_item, {
              index: 1,
              image: "/images/shapes/currency-briefcase.webp",
              text: "\u0648\u0636\u0639\u06CC\u062A \u0627\u0639\u062A\u0628\u0627\u0631"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  if (unref(creditData).length > 0) {
                    _push3(`<div class="row"${_scopeId2}><div class="col-sm-6"${_scopeId2}><div class="row h-100 align-items-start"${_scopeId2}><div class="col-sm-12"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>\u0646\u0627\u0645 \u0648\u0627\u0645:</span>`);
                    _push3(ssrRenderComponent(unref(Swiper), {
                      "slides-per-view": "2",
                      scrollbar: "",
                      "space-between": "10"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<!--[-->`);
                          ssrRenderList(unref(creditData), (credit2, index) => {
                            _push4(ssrRenderComponent(unref(SwiperSlide), { key: index }, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(`<button class="${ssrRenderClass(["btn", index === unref(creditIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"])}"${_scopeId4}>`);
                                  if (index === unref(creditIndex)) {
                                    _push5(ssrRenderComponent(_component_font_icon, {
                                      color: "#3022BB",
                                      name: "check-circle",
                                      size: "20"
                                    }, null, _parent5, _scopeId4));
                                  } else {
                                    _push5(`<!---->`);
                                  }
                                  _push5(` ${ssrInterpolate(credit2.loan_name)}</button>`);
                                } else {
                                  return [
                                    createVNode("button", {
                                      class: ["btn", index === unref(creditIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                      onClick: ($event) => setCreditButton(index)
                                    }, [
                                      index === unref(creditIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                        key: 0,
                                        color: "#3022BB",
                                        name: "check-circle",
                                        size: "20"
                                      })) : createCommentVNode("", true),
                                      createTextVNode(" " + toDisplayString(credit2.loan_name), 1)
                                    ], 10, ["onClick"])
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent4, _scopeId3));
                          });
                          _push4(`<!--]-->`);
                        } else {
                          return [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(creditData), (credit2, index) => {
                              return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                default: withCtx(() => [
                                  createVNode("button", {
                                    class: ["btn", index === unref(creditIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                    onClick: ($event) => setCreditButton(index)
                                  }, [
                                    index === unref(creditIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                      key: 0,
                                      color: "#3022BB",
                                      name: "check-circle",
                                      size: "20"
                                    })) : createCommentVNode("", true),
                                    createTextVNode(" " + toDisplayString(credit2.loan_name), 1)
                                  ], 10, ["onClick"])
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(`</div><div class="col-sm-12 mt-auto"${_scopeId2}><p class="fw-bold font-size-13 number-format"${_scopeId2}>\u0627\u0639\u062A\u0628\u0627\u0631 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647: ${ssrInterpolate(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["credit_amount"]))} \u0631\u064A\u0627\u0644</p></div></div></div><div class="col-sm-6"${_scopeId2}><div class="mb-2"${_scopeId2}>`);
                    _push3(ssrRenderComponent(ProgressBar, {
                      key: unref(creditIndex),
                      value: (_a = unref(creditData)[unref(creditIndex)]) == null ? undefined : _a.percentage,
                      style: { "width": "120px", "height": "120px" }
                    }, null, _parent3, _scopeId2));
                    _push3(`</div><div class="d-flex align-items-center justify-content-around"${_scopeId2}><span class="font-size-10 d-flex align-items-center"${_scopeId2}><i class="w-10-px h-10-px d-block rounded-circle bg-primary mx-1"${_scopeId2}></i> \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647 </span><span class="font-size-10 d-flex align-items-center"${_scopeId2}><i class="w-10-px h-10-px d-block rounded-circle bg-primary-subtle mx-1"${_scopeId2}></i> \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u062C \u0634\u062F\u0647 </span></div></div><div class="col-sm-12 my-2"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-6"${_scopeId2}><button class="btn btn-primary btn-lg py-2 bg-primary-subtle border-0 d-flex align-items-center text-dark justify-content-between w-100"${_scopeId2}><span class="font-size-16"${_scopeId2}>\u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u062C \u0634\u062F\u0647: </span><span class="font-size-14 number-format"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["use_amount"]))} \u0631\u064A\u0627\u0644</span></button></div><div class="col-sm-6"${_scopeId2}><button class="btn btn-primary btn-lg py-2 border-0 d-flex align-items-center text-white justify-content-between w-100"${_scopeId2}><span class="font-size-16"${_scopeId2}>\u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647: </span><span class="font-size-14 number-format"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["credit_amount"] - unref(creditData)[unref(creditIndex)]["use_amount"]))} \u0631\u064A\u0627\u0644</span></button></div></div></div></div>`);
                  } else {
                    _push3(`<div class="row text-center"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_font_icon, {
                      class: "mt-1 mb-2",
                      color: "#D32F2F",
                      name: "triangle-exclamation",
                      size: "55",
                      type: "regular"
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0647\u0646\u0648\u0632 \u0628\u0647 \u0634\u0645\u0627 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A </span></div>`);
                  }
                } else {
                  return [
                    unref(creditData).length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "row"
                    }, [
                      createVNode("div", { class: "col-sm-6" }, [
                        createVNode("div", { class: "row h-100 align-items-start" }, [
                          createVNode("div", { class: "col-sm-12" }, [
                            createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                            createVNode(unref(Swiper), {
                              "slides-per-view": "2",
                              scrollbar: "",
                              "space-between": "10"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(creditData), (credit2, index) => {
                                  return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                    default: withCtx(() => [
                                      createVNode("button", {
                                        class: ["btn", index === unref(creditIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                        onClick: ($event) => setCreditButton(index)
                                      }, [
                                        index === unref(creditIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                          key: 0,
                                          color: "#3022BB",
                                          name: "check-circle",
                                          size: "20"
                                        })) : createCommentVNode("", true),
                                        createTextVNode(" " + toDisplayString(credit2.loan_name), 1)
                                      ], 10, ["onClick"])
                                    ]),
                                    _: 2
                                  }, 1024);
                                }), 128))
                              ]),
                              _: 1
                            })
                          ]),
                          createVNode("div", { class: "col-sm-12 mt-auto" }, [
                            createVNode("p", { class: "fw-bold font-size-13 number-format" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647: " + toDisplayString(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["credit_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-6" }, [
                        createVNode("div", { class: "mb-2" }, [
                          (openBlock(), createBlock(ProgressBar, {
                            key: unref(creditIndex),
                            value: (_b = unref(creditData)[unref(creditIndex)]) == null ? undefined : _b.percentage,
                            style: { "width": "120px", "height": "120px" }
                          }, null, 8, ["value"]))
                        ]),
                        createVNode("div", { class: "d-flex align-items-center justify-content-around" }, [
                          createVNode("span", { class: "font-size-10 d-flex align-items-center" }, [
                            createVNode("i", { class: "w-10-px h-10-px d-block rounded-circle bg-primary mx-1" }),
                            createTextVNode(" \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647 ")
                          ]),
                          createVNode("span", { class: "font-size-10 d-flex align-items-center" }, [
                            createVNode("i", { class: "w-10-px h-10-px d-block rounded-circle bg-primary-subtle mx-1" }),
                            createTextVNode(" \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u062C \u0634\u062F\u0647 ")
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-12 my-2" }, [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-primary btn-lg py-2 bg-primary-subtle border-0 d-flex align-items-center text-dark justify-content-between w-100" }, [
                              createVNode("span", { class: "font-size-16" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u062C \u0634\u062F\u0647: "),
                              createVNode("span", { class: "font-size-14 number-format" }, toDisplayString(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["use_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-primary btn-lg py-2 border-0 d-flex align-items-center text-white justify-content-between w-100" }, [
                              createVNode("span", { class: "font-size-16" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647: "),
                              createVNode("span", { class: "font-size-14 number-format" }, toDisplayString(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["credit_amount"] - unref(creditData)[unref(creditIndex)]["use_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                            ])
                          ])
                        ])
                      ])
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "row text-center"
                    }, [
                      createVNode(_component_font_icon, {
                        class: "mt-1 mb-2",
                        color: "#D32F2F",
                        name: "triangle-exclamation",
                        size: "55",
                        type: "regular"
                      }),
                      createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0647\u0646\u0648\u0632 \u0628\u0647 \u0634\u0645\u0627 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A ")
                    ]))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div><div class="col-xl-6"${_scopeId}><div class="row"${_scopeId}><div class="col-sm-12 my-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_dash_box_item, {
              index: 2,
              image_top: true,
              image: "/images/shapes/dollar-suitcase.webp",
              text: "\u0648\u0627\u0645\u200C\u0647\u0627\u06CC \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  if ((!unref(balonData) || Object.keys(unref(balonData)).length === 0) && (!unref(data).requests || unref(data).requests.length === 0)) {
                    _push3(`<div class="row text-center"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_font_icon, {
                      class: "mt-1 mb-2",
                      color: "#D32F2F",
                      name: "triangle-exclamation",
                      size: "55",
                      type: "regular"
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> \u0634\u0645\u0627 \u0648\u0627\u0645 \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645\u06CC \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F </span></div>`);
                  } else {
                    _push3(`<div class="row"${_scopeId2}><div class="col-sm-12"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-12 my-2"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>\u0646\u0627\u0645 \u0648\u0627\u0645:</span>`);
                    _push3(ssrRenderComponent(unref(Swiper), {
                      "slides-per-view": "4",
                      scrollbar: "",
                      "space-between": "10"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<!--[-->`);
                          ssrRenderList(unref(data).requests, (loanData, index) => {
                            _push4(ssrRenderComponent(unref(SwiperSlide), { key: index }, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(`<button class="${ssrRenderClass(["btn", index === unref(requestedIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"])}"${_scopeId4}>`);
                                  if (index === unref(requestedIndex)) {
                                    _push5(ssrRenderComponent(_component_font_icon, {
                                      color: "#3022BB",
                                      name: "check-circle",
                                      size: "20"
                                    }, null, _parent5, _scopeId4));
                                  } else {
                                    _push5(`<!---->`);
                                  }
                                  _push5(` ${ssrInterpolate(loanData.loan.name)}</button>`);
                                } else {
                                  return [
                                    createVNode("button", {
                                      class: ["btn", index === unref(requestedIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                      onClick: ($event) => setRequestedButton(index)
                                    }, [
                                      index === unref(requestedIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                        key: 0,
                                        color: "#3022BB",
                                        name: "check-circle",
                                        size: "20"
                                      })) : createCommentVNode("", true),
                                      createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                    ], 10, ["onClick"])
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent4, _scopeId3));
                          });
                          _push4(`<!--]-->`);
                          if (unref(balonData)) {
                            _push4(ssrRenderComponent(unref(SwiperSlide), null, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(`<button class="${ssrRenderClass(["btn", "btn-outline-primary", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"])}"${_scopeId4}>`);
                                  _push5(ssrRenderComponent(_component_font_icon, {
                                    color: "#3022BB",
                                    name: "check-circle",
                                    size: "20"
                                  }, null, _parent5, _scopeId4));
                                  _push5(` \u0648\u0627\u0645 \u0628\u0627\u0644\u0648\u0646 </button>`);
                                } else {
                                  return [
                                    createVNode("button", { class: ["btn", "btn-outline-primary", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"] }, [
                                      createVNode(_component_font_icon, {
                                        color: "#3022BB",
                                        name: "check-circle",
                                        size: "20"
                                      }),
                                      createTextVNode(" \u0648\u0627\u0645 \u0628\u0627\u0644\u0648\u0646 ")
                                    ])
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent4, _scopeId3));
                          } else {
                            _push4(`<!---->`);
                          }
                        } else {
                          return [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(data).requests, (loanData, index) => {
                              return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                default: withCtx(() => [
                                  createVNode("button", {
                                    class: ["btn", index === unref(requestedIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                    onClick: ($event) => setRequestedButton(index)
                                  }, [
                                    index === unref(requestedIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                      key: 0,
                                      color: "#3022BB",
                                      name: "check-circle",
                                      size: "20"
                                    })) : createCommentVNode("", true),
                                    createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                  ], 10, ["onClick"])
                                ]),
                                _: 2
                              }, 1024);
                            }), 128)),
                            unref(balonData) ? (openBlock(), createBlock(unref(SwiperSlide), { key: 0 }, {
                              default: withCtx(() => [
                                createVNode("button", { class: ["btn", "btn-outline-primary", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"] }, [
                                  createVNode(_component_font_icon, {
                                    color: "#3022BB",
                                    name: "check-circle",
                                    size: "20"
                                  }),
                                  createTextVNode(" \u0648\u0627\u0645 \u0628\u0627\u0644\u0648\u0646 ")
                                ])
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(`</div>`);
                    if (unref(balonData)) {
                      _push3(`<!--[--><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0648\u0636\u0639\u06CC\u062A:</span><h6 class="m-0 mx-2 d-inline-block"${_scopeId2}>`);
                      if (unref(balonData).step === 2) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(balonData).step === 3) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(balonData).step === 4) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(balonData).step === 5) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0627\u0646\u06A9\u06CC</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(balonData).step === 6) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0686\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(balonData).step === 7) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F \u0642\u0631\u0627\u0631\u062F\u0627\u062F</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(balonData).step === 8) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</h6></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(((_a = unref(balonData)) == null ? undefined : _a.requested_credit) ? unref($helper).getCurrency(unref(balonData).requested_credit) : "0")} \u0631\u064A\u0627\u0644</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(balonData).payback_period)} \u0645\u0627\u0647\u0647</span></div><div class="col-sm-12 my-2"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_nuxt_link, {
                        to: { path: "/account/request/balon" },
                        class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F`);
                          } else {
                            return [
                              createTextVNode("\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F")
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                      _push3(`</div><!--]-->`);
                    } else {
                      _push3(`<!--[--><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u062C\u0627\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"]))}</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0648\u0636\u0639\u06CC\u062A: </span><h6 class="m-0 mx-2 d-inline-block"${_scopeId2}>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 1) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 2) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 3) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0645\u062F\u0627\u0631\u06A9 \u0648 \u0686\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 4) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 5) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 6 && unref(data).requests[unref(requestedIndex)]["data_confirm"] === false) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0628\u0627\u06CC\u0646\u062F</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 6 && unref(data).requests[unref(requestedIndex)]["data_confirm"] === true) {
                        _push3(`<span class="badge bg-success-subtle border-success text-success-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647 \u0648 \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u062E\u0635\u06CC\u0635 \u0627\u0639\u062A\u0628\u0627\u0631</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</h6></div>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0648\u0636\u0639\u06CC\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: </span><span class="fw-bold mx-2 font-size-13 text-success"${_scopeId2}>\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0634\u062F\u0647</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"]) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: </span><span class="fw-bold mx-2 font-size-13 text-info"${_scopeId2}>${ssrInterpolate(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"])}</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"]) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: </span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"]))}</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>30 \u0631\u0648\u0632 \u0628\u0639\u062F \u0627\u0632 \u062F\u0631\u06CC\u0627\u0641\u062A</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"]))} \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 ${ssrInterpolate(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10))} \u062A\u0648\u0645\u0627\u0646) </span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).requests[unref(requestedIndex)]["payback_time"])} \u0645\u0627\u0647\u0647</span></div><!--]-->`);
                    }
                    _push3(`</div></div></div>`);
                  }
                } else {
                  return [
                    (!unref(balonData) || Object.keys(unref(balonData)).length === 0) && (!unref(data).requests || unref(data).requests.length === 0) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "row text-center"
                    }, [
                      createVNode(_component_font_icon, {
                        class: "mt-1 mb-2",
                        color: "#D32F2F",
                        name: "triangle-exclamation",
                        size: "55",
                        type: "regular"
                      }),
                      createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0634\u0645\u0627 \u0648\u0627\u0645 \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645\u06CC \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F ")
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "row"
                    }, [
                      createVNode("div", { class: "col-sm-12" }, [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-12 my-2" }, [
                            createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                            createVNode(unref(Swiper), {
                              "slides-per-view": "4",
                              scrollbar: "",
                              "space-between": "10"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(data).requests, (loanData, index) => {
                                  return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                    default: withCtx(() => [
                                      createVNode("button", {
                                        class: ["btn", index === unref(requestedIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                        onClick: ($event) => setRequestedButton(index)
                                      }, [
                                        index === unref(requestedIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                          key: 0,
                                          color: "#3022BB",
                                          name: "check-circle",
                                          size: "20"
                                        })) : createCommentVNode("", true),
                                        createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                      ], 10, ["onClick"])
                                    ]),
                                    _: 2
                                  }, 1024);
                                }), 128)),
                                unref(balonData) ? (openBlock(), createBlock(unref(SwiperSlide), { key: 0 }, {
                                  default: withCtx(() => [
                                    createVNode("button", { class: ["btn", "btn-outline-primary", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"] }, [
                                      createVNode(_component_font_icon, {
                                        color: "#3022BB",
                                        name: "check-circle",
                                        size: "20"
                                      }),
                                      createTextVNode(" \u0648\u0627\u0645 \u0628\u0627\u0644\u0648\u0646 ")
                                    ])
                                  ]),
                                  _: 1
                                })) : createCommentVNode("", true)
                              ]),
                              _: 1
                            })
                          ]),
                          unref(balonData) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0648\u0636\u0639\u06CC\u062A:"),
                              createVNode("h6", { class: "m-0 mx-2 d-inline-block" }, [
                                unref(balonData).step === 2 ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC")) : createCommentVNode("", true),
                                unref(balonData).step === 3 ? (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC")) : createCommentVNode("", true),
                                unref(balonData).step === 4 ? (openBlock(), createBlock("span", {
                                  key: 2,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9")) : createCommentVNode("", true),
                                unref(balonData).step === 5 ? (openBlock(), createBlock("span", {
                                  key: 3,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0627\u0646\u06A9\u06CC")) : createCommentVNode("", true),
                                unref(balonData).step === 6 ? (openBlock(), createBlock("span", {
                                  key: 4,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0686\u06A9")) : createCommentVNode("", true),
                                unref(balonData).step === 7 ? (openBlock(), createBlock("span", {
                                  key: 5,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F \u0642\u0631\u0627\u0631\u062F\u0627\u062F")) : createCommentVNode("", true),
                                unref(balonData).step === 8 ? (openBlock(), createBlock("span", {
                                  key: 6,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A")) : createCommentVNode("", true)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(((_b = unref(balonData)) == null ? undefined : _b.requested_credit) ? unref($helper).getCurrency(unref(balonData).requested_credit) : "0") + " \u0631\u064A\u0627\u0644", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(balonData).payback_period) + " \u0645\u0627\u0647\u0647", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode(_component_nuxt_link, {
                                to: { path: "/account/request/balon" },
                                class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode("\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F")
                                ]),
                                _: 1
                              })
                            ])
                          ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u062C\u0627\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"])), 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0648\u0636\u0639\u06CC\u062A: "),
                              createVNode("h6", { class: "m-0 mx-2 d-inline-block" }, [
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 1 ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 2 ? (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 3 ? (openBlock(), createBlock("span", {
                                  key: 2,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0645\u062F\u0627\u0631\u06A9 \u0648 \u0686\u06A9")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 4 ? (openBlock(), createBlock("span", {
                                  key: 3,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 5 ? (openBlock(), createBlock("span", {
                                  key: 4,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 6 && unref(data).requests[unref(requestedIndex)]["data_confirm"] === false ? (openBlock(), createBlock("span", {
                                  key: 5,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0628\u0627\u06CC\u0646\u062F")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 6 && unref(data).requests[unref(requestedIndex)]["data_confirm"] === true ? (openBlock(), createBlock("span", {
                                  key: 6,
                                  class: "badge bg-success-subtle border-success text-success-emphasis fw-light rounded-pill border-1 border"
                                }, "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647 \u0648 \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u062E\u0635\u06CC\u0635 \u0627\u0639\u062A\u0628\u0627\u0631")) : createCommentVNode("", true)
                              ])
                            ]),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "\u0648\u0636\u0639\u06CC\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13 text-success" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0634\u062F\u0647")
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                              key: 1,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13 text-info" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"]), 1)
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                              key: 2,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"])), 1)
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                              key: 3,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, "30 \u0631\u0648\u0632 \u0628\u0639\u062F \u0627\u0632 \u062F\u0631\u06CC\u0627\u0641\u062A")
                            ])) : createCommentVNode("", true),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"])) + " \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["payback_time"]) + " \u0645\u0627\u0647\u0647", 1)
                            ])
                          ], 64))
                        ])
                      ])
                    ]))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="col-sm-12 my-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_dash_box_item, {
              index: 3,
              image: "/images/shapes/money-withdrawal.webp",
              text: "\u0648\u0627\u0645 \u0647\u0627\u06CC \u0641\u0639\u0627\u0644"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (unref(data).active.length === 0) {
                    _push3(`<div class="row text-center"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_font_icon, {
                      class: "mt-1 mb-2",
                      color: "#D32F2F",
                      name: "triangle-exclamation",
                      size: "55",
                      type: "regular"
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> \u0648\u0627\u0645 \u0641\u0639\u0627\u0644\u06CC \u0628\u0631\u0627\u06CC \u0634\u0645\u0627 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F. </span></div>`);
                  } else {
                    _push3(`<div class="row"${_scopeId2}><div class="col-sm-12"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-12 my-2"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>\u0646\u0627\u0645 \u0648\u0627\u0645:</span>`);
                    _push3(ssrRenderComponent(unref(Swiper), {
                      "slides-per-view": "4",
                      scrollbar: "",
                      "space-between": "10"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<!--[-->`);
                          ssrRenderList(unref(data).active, (loanData, index) => {
                            _push4(ssrRenderComponent(unref(SwiperSlide), { key: index }, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(`<button class="${ssrRenderClass(["btn", index === unref(activeLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"])}"${_scopeId4}>`);
                                  if (index === unref(activeLoanIndex)) {
                                    _push5(ssrRenderComponent(_component_font_icon, {
                                      color: "#3022BB",
                                      name: "check-circle",
                                      size: "20"
                                    }, null, _parent5, _scopeId4));
                                  } else {
                                    _push5(`<!---->`);
                                  }
                                  _push5(` ${ssrInterpolate(loanData.loan.name)}</button>`);
                                } else {
                                  return [
                                    createVNode("button", {
                                      class: ["btn", index === unref(activeLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                      onClick: ($event) => setActiveButton(index)
                                    }, [
                                      index === unref(activeLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                        key: 0,
                                        color: "#3022BB",
                                        name: "check-circle",
                                        size: "20"
                                      })) : createCommentVNode("", true),
                                      createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                    ], 10, ["onClick"])
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent4, _scopeId3));
                          });
                          _push4(`<!--]-->`);
                        } else {
                          return [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(data).active, (loanData, index) => {
                              return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                default: withCtx(() => [
                                  createVNode("button", {
                                    class: ["btn", index === unref(activeLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                    onClick: ($event) => setActiveButton(index)
                                  }, [
                                    index === unref(activeLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                      key: 0,
                                      color: "#3022BB",
                                      name: "check-circle",
                                      size: "20"
                                    })) : createCommentVNode("", true),
                                    createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                  ], 10, ["onClick"])
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(`</div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u0628\u0644\u063A \u0627\u0639\u062A\u0628\u0627\u0631:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"]))} \u0631\u06CC\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 ${ssrInterpolate(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10))} \u062A\u0648\u0645\u0627\u0646) </span></div><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"]))}</span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u0628\u0644\u063A \u0647\u0631 \u0642\u0633\u0637:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"]))} \u0631\u06CC\u0627\u0644</span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"]))} \u0631\u064A\u0627\u0644</span></div><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:</span>`);
                    if (unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0) {
                      _push3(`<span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1])}</span>`);
                    } else {
                      _push3(`<span class="fw-bold mx-2 font-size-13"${_scopeId2}>0</span>`);
                    }
                    _push3(`</div></div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"]))} \u0631\u064A\u0627\u0644</span></div><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0])}</span></div></div></div></div><div class="col-sm-12 my-2"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-13"${_scopeId2}>\u067E\u0631\u062F\u0627\u062E\u062A</button></div></div>`);
                  }
                } else {
                  return [
                    unref(data).active.length === 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "row text-center"
                    }, [
                      createVNode(_component_font_icon, {
                        class: "mt-1 mb-2",
                        color: "#D32F2F",
                        name: "triangle-exclamation",
                        size: "55",
                        type: "regular"
                      }),
                      createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0648\u0627\u0645 \u0641\u0639\u0627\u0644\u06CC \u0628\u0631\u0627\u06CC \u0634\u0645\u0627 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F. ")
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "row"
                    }, [
                      createVNode("div", { class: "col-sm-12" }, [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-12 my-2" }, [
                            createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                            createVNode(unref(Swiper), {
                              "slides-per-view": "4",
                              scrollbar: "",
                              "space-between": "10"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(data).active, (loanData, index) => {
                                  return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                    default: withCtx(() => [
                                      createVNode("button", {
                                        class: ["btn", index === unref(activeLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                        onClick: ($event) => setActiveButton(index)
                                      }, [
                                        index === unref(activeLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                          key: 0,
                                          color: "#3022BB",
                                          name: "check-circle",
                                          size: "20"
                                        })) : createCommentVNode("", true),
                                        createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                      ], 10, ["onClick"])
                                    ]),
                                    _: 2
                                  }, 1024);
                                }), 128))
                              ]),
                              _: 1
                            })
                          ]),
                          createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0627\u0639\u062A\u0628\u0627\u0631:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"])) + " \u0631\u06CC\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                            ]),
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"])), 1)
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0647\u0631 \u0642\u0633\u0637:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"])) + " \u0631\u06CC\u0627\u0644", 1)
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                            ]),
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                              unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0 ? (openBlock(), createBlock("span", {
                                key: 0,
                                class: "fw-bold mx-2 font-size-13"
                              }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1]), 1)) : (openBlock(), createBlock("span", {
                                key: 1,
                                class: "fw-bold mx-2 font-size-13"
                              }, "0"))
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                            ]),
                            createVNode("div", null, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0]), 1)
                            ])
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-12 my-2" }, [
                        createVNode("button", {
                          class: "btn btn-primary btn-lg d-block w-100 font-size-13",
                          onClick: ($event) => _ctx.$router.push("/account/install")
                        }, "\u067E\u0631\u062F\u0627\u062E\u062A", 8, ["onClick"])
                      ])
                    ]))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "col-xl-6" }, [
                createVNode("div", { class: "row" }, [
                  createVNode("div", { class: "col-sm-12 my-3" }, [
                    createVNode(_component_dash_box_item, {
                      index: 0,
                      image: "/images/shapes/money-bag.webp",
                      text: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645 \u062C\u062F\u06CC\u062F"
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-12" }, [
                            createVNode("div", {
                              class: "alert alert-info border-0 d-flex align-items-end",
                              role: "alert"
                            }, [
                              createVNode(_component_font_icon, {
                                color: "#03A9F4",
                                class: "mt-1",
                                name: "info-circle",
                                size: "25",
                                type: "regular"
                              }),
                              createVNode("span", { class: "px-3 font-size-16" }, "\u0646\u06A9\u0627\u062A \u0645\u0647\u0645 \u0642\u0628\u0644 \u0627\u0632 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645")
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-12 my-2" }, [
                            createVNode("ul", { style: { "text-align": "justify" } }, [
                              createVNode("li", null, [
                                createVNode("span", { class: "font-size-14" }, "\u0645\u062A\u0642\u0627\u0636\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0627\u0645 \u0628\u0627\u06CC\u062F \u0633\u0646 \u0628\u06CC\u0646 18 \u062A\u0627 68 \u0633\u0627\u0644 \u0648 \u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC B \u0648 A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F.")
                              ]),
                              createVNode("li", null, [
                                createVNode("span", { class: "font-size-14" }, "\u0627\u062E\u0630 \u0627\u0639\u062A\u0628\u0627\u0631 \u0645\u0646\u0648\u0637 \u0628\u0647 \u0627\u0631\u0627\u0626\u0647 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0646\u0641\u0634 \u0631\u0646\u06AF \u0635\u0631\u0641\u0627 \u0645\u062A\u0639\u0644\u0642 \u0628\u0647 \u0634\u062E\u0635 \u0645\u062A\u0642\u0627\u0636\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F.")
                              ]),
                              createVNode("li", null, [
                                createVNode("span", { class: "font-size-14" }, "\u0628\u0639\u062F \u0627\u0632 \u0627\u062A\u0645\u0627\u0645 \u0641\u0631\u0622\u06CC\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC\u060C \u0645\u0633\u0626\u0648\u0644\u06CC\u062A \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9 \u0628\u0647 \u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0628\u0627\u06CC\u0646\u062F \u0628\u0647 \u0622\u062F\u0631\u0633 \xAB\u062A\u0647\u0631\u0627\u0646\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0634\u0631\u06CC\u0639\u062A\u06CC\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0645\u0637\u0647\u0631\u06CC\u060C \u067E\u0644\u0627\u06A9 15\u060C \u0637\u0628\u0642\u0647 4\u060C \u0648\u0627\u062D\u062F 8\xBB \u0628\u0631\u0639\u0647\u062F\u0647 \u0645\u0634\u062A\u0631\u06CC \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F. (\u0627\u0632 \u0637\u0631\u06CC\u0642 \u0645\u0631\u0627\u062C\u0639\u0647 \u062D\u0636\u0648\u0631\u06CC \u06CC\u0627 \u0627\u0631\u0633\u0627\u0644 \u0633\u0631\u0648\u06CC\u0633 \u0647\u0627\u06CC \u067E\u0633\u062A\u06CC)")
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-12" }, [
                            createVNode("button", {
                              class: "btn btn-primary btn-lg d-block w-100 font-size-14",
                              onClick: ($event) => _ctx.$router.push("/account/request")
                            }, "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645 \u062C\u062F\u06CC\u062F", 8, ["onClick"])
                          ])
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  createVNode("div", { class: "col-sm-12 my-3" }, [
                    createVNode(_component_dash_box_item, {
                      index: 1,
                      image: "/images/shapes/currency-briefcase.webp",
                      text: "\u0648\u0636\u0639\u06CC\u062A \u0627\u0639\u062A\u0628\u0627\u0631"
                    }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          unref(creditData).length > 0 ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "row"
                          }, [
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("div", { class: "row h-100 align-items-start" }, [
                                createVNode("div", { class: "col-sm-12" }, [
                                  createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                                  createVNode(unref(Swiper), {
                                    "slides-per-view": "2",
                                    scrollbar: "",
                                    "space-between": "10"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(unref(creditData), (credit2, index) => {
                                        return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                          default: withCtx(() => [
                                            createVNode("button", {
                                              class: ["btn", index === unref(creditIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                              onClick: ($event) => setCreditButton(index)
                                            }, [
                                              index === unref(creditIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                                key: 0,
                                                color: "#3022BB",
                                                name: "check-circle",
                                                size: "20"
                                              })) : createCommentVNode("", true),
                                              createTextVNode(" " + toDisplayString(credit2.loan_name), 1)
                                            ], 10, ["onClick"])
                                          ]),
                                          _: 2
                                        }, 1024);
                                      }), 128))
                                    ]),
                                    _: 1
                                  })
                                ]),
                                createVNode("div", { class: "col-sm-12 mt-auto" }, [
                                  createVNode("p", { class: "fw-bold font-size-13 number-format" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647: " + toDisplayString(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["credit_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("div", { class: "mb-2" }, [
                                (openBlock(), createBlock(ProgressBar, {
                                  key: unref(creditIndex),
                                  value: (_a = unref(creditData)[unref(creditIndex)]) == null ? undefined : _a.percentage,
                                  style: { "width": "120px", "height": "120px" }
                                }, null, 8, ["value"]))
                              ]),
                              createVNode("div", { class: "d-flex align-items-center justify-content-around" }, [
                                createVNode("span", { class: "font-size-10 d-flex align-items-center" }, [
                                  createVNode("i", { class: "w-10-px h-10-px d-block rounded-circle bg-primary mx-1" }),
                                  createTextVNode(" \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647 ")
                                ]),
                                createVNode("span", { class: "font-size-10 d-flex align-items-center" }, [
                                  createVNode("i", { class: "w-10-px h-10-px d-block rounded-circle bg-primary-subtle mx-1" }),
                                  createTextVNode(" \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u062C \u0634\u062F\u0647 ")
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("div", { class: "row" }, [
                                createVNode("div", { class: "col-sm-6" }, [
                                  createVNode("button", { class: "btn btn-primary btn-lg py-2 bg-primary-subtle border-0 d-flex align-items-center text-dark justify-content-between w-100" }, [
                                    createVNode("span", { class: "font-size-16" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u062C \u0634\u062F\u0647: "),
                                    createVNode("span", { class: "font-size-14 number-format" }, toDisplayString(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["use_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                  ])
                                ]),
                                createVNode("div", { class: "col-sm-6" }, [
                                  createVNode("button", { class: "btn btn-primary btn-lg py-2 border-0 d-flex align-items-center text-white justify-content-between w-100" }, [
                                    createVNode("span", { class: "font-size-16" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647: "),
                                    createVNode("span", { class: "font-size-14 number-format" }, toDisplayString(unref($helper).getCurrency(unref(creditData)[unref(creditIndex)]["credit_amount"] - unref(creditData)[unref(creditIndex)]["use_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                  ])
                                ])
                              ])
                            ])
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "row text-center"
                          }, [
                            createVNode(_component_font_icon, {
                              class: "mt-1 mb-2",
                              color: "#D32F2F",
                              name: "triangle-exclamation",
                              size: "55",
                              type: "regular"
                            }),
                            createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0647\u0646\u0648\u0632 \u0628\u0647 \u0634\u0645\u0627 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A ")
                          ]))
                        ];
                      }),
                      _: 1
                    })
                  ])
                ])
              ]),
              createVNode("div", { class: "col-xl-6" }, [
                createVNode("div", { class: "row" }, [
                  createVNode("div", { class: "col-sm-12 my-3" }, [
                    createVNode(_component_dash_box_item, {
                      index: 2,
                      image_top: true,
                      image: "/images/shapes/dollar-suitcase.webp",
                      text: "\u0648\u0627\u0645\u200C\u0647\u0627\u06CC \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645"
                    }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          (!unref(balonData) || Object.keys(unref(balonData)).length === 0) && (!unref(data).requests || unref(data).requests.length === 0) ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "row text-center"
                          }, [
                            createVNode(_component_font_icon, {
                              class: "mt-1 mb-2",
                              color: "#D32F2F",
                              name: "triangle-exclamation",
                              size: "55",
                              type: "regular"
                            }),
                            createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0634\u0645\u0627 \u0648\u0627\u0645 \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645\u06CC \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F ")
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "row"
                          }, [
                            createVNode("div", { class: "col-sm-12" }, [
                              createVNode("div", { class: "row" }, [
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                                  createVNode(unref(Swiper), {
                                    "slides-per-view": "4",
                                    scrollbar: "",
                                    "space-between": "10"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(unref(data).requests, (loanData, index) => {
                                        return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                          default: withCtx(() => [
                                            createVNode("button", {
                                              class: ["btn", index === unref(requestedIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                              onClick: ($event) => setRequestedButton(index)
                                            }, [
                                              index === unref(requestedIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                                key: 0,
                                                color: "#3022BB",
                                                name: "check-circle",
                                                size: "20"
                                              })) : createCommentVNode("", true),
                                              createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                            ], 10, ["onClick"])
                                          ]),
                                          _: 2
                                        }, 1024);
                                      }), 128)),
                                      unref(balonData) ? (openBlock(), createBlock(unref(SwiperSlide), { key: 0 }, {
                                        default: withCtx(() => [
                                          createVNode("button", { class: ["btn", "btn-outline-primary", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"] }, [
                                            createVNode(_component_font_icon, {
                                              color: "#3022BB",
                                              name: "check-circle",
                                              size: "20"
                                            }),
                                            createTextVNode(" \u0648\u0627\u0645 \u0628\u0627\u0644\u0648\u0646 ")
                                          ])
                                        ]),
                                        _: 1
                                      })) : createCommentVNode("", true)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                unref(balonData) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u0648\u0636\u0639\u06CC\u062A:"),
                                    createVNode("h6", { class: "m-0 mx-2 d-inline-block" }, [
                                      unref(balonData).step === 2 ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC")) : createCommentVNode("", true),
                                      unref(balonData).step === 3 ? (openBlock(), createBlock("span", {
                                        key: 1,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC")) : createCommentVNode("", true),
                                      unref(balonData).step === 4 ? (openBlock(), createBlock("span", {
                                        key: 2,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9")) : createCommentVNode("", true),
                                      unref(balonData).step === 5 ? (openBlock(), createBlock("span", {
                                        key: 3,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0627\u0646\u06A9\u06CC")) : createCommentVNode("", true),
                                      unref(balonData).step === 6 ? (openBlock(), createBlock("span", {
                                        key: 4,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0686\u06A9")) : createCommentVNode("", true),
                                      unref(balonData).step === 7 ? (openBlock(), createBlock("span", {
                                        key: 5,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F \u0642\u0631\u0627\u0631\u062F\u0627\u062F")) : createCommentVNode("", true),
                                      unref(balonData).step === 8 ? (openBlock(), createBlock("span", {
                                        key: 6,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A")) : createCommentVNode("", true)
                                    ])
                                  ]),
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(((_a = unref(balonData)) == null ? undefined : _a.requested_credit) ? unref($helper).getCurrency(unref(balonData).requested_credit) : "0") + " \u0631\u064A\u0627\u0644", 1)
                                  ]),
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(balonData).payback_period) + " \u0645\u0627\u0647\u0647", 1)
                                  ]),
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode(_component_nuxt_link, {
                                      to: { path: "/account/request/balon" },
                                      class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode("\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F")
                                      ]),
                                      _: 1
                                    })
                                  ])
                                ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u062C\u0627\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"])), 1)
                                  ]),
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u0648\u0636\u0639\u06CC\u062A: "),
                                    createVNode("h6", { class: "m-0 mx-2 d-inline-block" }, [
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 1 ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC")) : createCommentVNode("", true),
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 2 ? (openBlock(), createBlock("span", {
                                        key: 1,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A")) : createCommentVNode("", true),
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 3 ? (openBlock(), createBlock("span", {
                                        key: 2,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062B\u0628\u062A \u0645\u062F\u0627\u0631\u06A9 \u0648 \u0686\u06A9")) : createCommentVNode("", true),
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 4 ? (openBlock(), createBlock("span", {
                                        key: 3,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9")) : createCommentVNode("", true),
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 5 ? (openBlock(), createBlock("span", {
                                        key: 4,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9")) : createCommentVNode("", true),
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 6 && unref(data).requests[unref(requestedIndex)]["data_confirm"] === false ? (openBlock(), createBlock("span", {
                                        key: 5,
                                        class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0628\u0627\u06CC\u0646\u062F")) : createCommentVNode("", true),
                                      unref(data).requests[unref(requestedIndex)]["current_step"] === 6 && unref(data).requests[unref(requestedIndex)]["data_confirm"] === true ? (openBlock(), createBlock("span", {
                                        key: 6,
                                        class: "badge bg-success-subtle border-success text-success-emphasis fw-light rounded-pill border-1 border"
                                      }, "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647 \u0648 \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u062E\u0635\u06CC\u0635 \u0627\u0639\u062A\u0628\u0627\u0631")) : createCommentVNode("", true)
                                    ])
                                  ]),
                                  unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                                    key: 0,
                                    class: "col-sm-12 my-2"
                                  }, [
                                    createVNode("span", { class: "font-size-13" }, "\u0648\u0636\u0639\u06CC\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13 text-success" }, "\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0634\u062F\u0647")
                                  ])) : createCommentVNode("", true),
                                  unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                                    key: 1,
                                    class: "col-sm-12 my-2"
                                  }, [
                                    createVNode("span", { class: "font-size-13" }, "\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13 text-info" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"]), 1)
                                  ])) : createCommentVNode("", true),
                                  unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                                    key: 2,
                                    class: "col-sm-12 my-2"
                                  }, [
                                    createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"])), 1)
                                  ])) : createCommentVNode("", true),
                                  unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                                    key: 3,
                                    class: "col-sm-12 my-2"
                                  }, [
                                    createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, "30 \u0631\u0648\u0632 \u0628\u0639\u062F \u0627\u0632 \u062F\u0631\u06CC\u0627\u0641\u062A")
                                  ])) : createCommentVNode("", true),
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"])) + " \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                                  ]),
                                  createVNode("div", { class: "col-sm-12 my-2" }, [
                                    createVNode("span", { class: "font-size-13" }, "\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["payback_time"]) + " \u0645\u0627\u0647\u0647", 1)
                                  ])
                                ], 64))
                              ])
                            ])
                          ]))
                        ];
                      }),
                      _: 1
                    })
                  ]),
                  createVNode("div", { class: "col-sm-12 my-3" }, [
                    createVNode(_component_dash_box_item, {
                      index: 3,
                      image: "/images/shapes/money-withdrawal.webp",
                      text: "\u0648\u0627\u0645 \u0647\u0627\u06CC \u0641\u0639\u0627\u0644"
                    }, {
                      default: withCtx(() => [
                        unref(data).active.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "row text-center"
                        }, [
                          createVNode(_component_font_icon, {
                            class: "mt-1 mb-2",
                            color: "#D32F2F",
                            name: "triangle-exclamation",
                            size: "55",
                            type: "regular"
                          }),
                          createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0648\u0627\u0645 \u0641\u0639\u0627\u0644\u06CC \u0628\u0631\u0627\u06CC \u0634\u0645\u0627 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F. ")
                        ])) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "row"
                        }, [
                          createVNode("div", { class: "col-sm-12" }, [
                            createVNode("div", { class: "row" }, [
                              createVNode("div", { class: "col-sm-12 my-2" }, [
                                createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                                createVNode(unref(Swiper), {
                                  "slides-per-view": "4",
                                  scrollbar: "",
                                  "space-between": "10"
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createBlock(Fragment, null, renderList(unref(data).active, (loanData, index) => {
                                      return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                        default: withCtx(() => [
                                          createVNode("button", {
                                            class: ["btn", index === unref(activeLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                            onClick: ($event) => setActiveButton(index)
                                          }, [
                                            index === unref(activeLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
                                              key: 0,
                                              color: "#3022BB",
                                              name: "check-circle",
                                              size: "20"
                                            })) : createCommentVNode("", true),
                                            createTextVNode(" " + toDisplayString(loanData.loan.name), 1)
                                          ], 10, ["onClick"])
                                        ]),
                                        _: 2
                                      }, 1024);
                                    }), 128))
                                  ]),
                                  _: 1
                                })
                              ]),
                              createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"])) + " \u0631\u06CC\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                                ]),
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"])), 1)
                                ])
                              ]),
                              createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0647\u0631 \u0642\u0633\u0637:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"])) + " \u0631\u06CC\u0627\u0644", 1)
                                ])
                              ]),
                              createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                ]),
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                                  unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0 ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    class: "fw-bold mx-2 font-size-13"
                                  }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1]), 1)) : (openBlock(), createBlock("span", {
                                    key: 1,
                                    class: "fw-bold mx-2 font-size-13"
                                  }, "0"))
                                ])
                              ]),
                              createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                ]),
                                createVNode("div", null, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0]), 1)
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "col-sm-12 my-2" }, [
                            createVNode("button", {
                              class: "btn btn-primary btn-lg d-block w-100 font-size-13",
                              onClick: ($event) => _ctx.$router.push("/account/install")
                            }, "\u067E\u0631\u062F\u0627\u062E\u062A", 8, ["onClick"])
                          ])
                        ]))
                      ]),
                      _: 1
                    })
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(modalConfirm, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/index/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-C3c6hsTj.mjs.map
