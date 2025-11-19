import { _ as _sfc_main$1, a as __nuxt_component_1 } from './item-Bw-byYu3.mjs';
import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { ref, withAsyncContext, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, Fragment, renderList, useSSRContext } from 'vue';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-EcihYTCg.mjs';
import { Swiper, SwiperSlide } from 'swiper/vue';
import moment from 'moment-jalaali';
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
  __name: "mobile",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { $helper } = useNuxtApp();
    const router = useRouter();
    const config = useRuntimeConfig();
    const activeLoanIndex = ref(0);
    const endLoanIndex = ref(0);
    const requestedIndex = ref(0);
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/userLoans", {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": `Bearer ${auth.getToken()}` }
    }, "$VS29WmYzBi")), __temp = await __temp, __restore(), __temp);
    const setActiveButton = (index) => {
      activeLoanIndex.value = index;
    };
    const setEndButton = (index) => {
      endLoanIndex.value = index;
    };
    const setRequestedButton = (index) => {
      requestedIndex.value = index;
    };
    const convertToJalali = (date) => {
      return moment(date, "YYYY-MM-DD").format("jYYYY/jMM/jDD");
    };
    const completeRequest = (id) => {
      router.push(`/account/request/create?id=${id}&complete=true`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_dash_box = _sfc_main$1;
      const _component_dash_box_item = __nuxt_component_1;
      const _component_font_icon = _sfc_main$2;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}>`);
      if (unref(data).active.length !== 0 || unref(data).end.length !== 0 || unref(data).requests.length !== 0) {
        _push(`<div class="col-sm-12"><div class="col-sm-10 m-auto">`);
        _push(ssrRenderComponent(_component_dash_box, { class: "row" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="col-sm-6"${_scopeId}><div class="row"${_scopeId}><div class="col-sm-12 my-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_dash_box_item, {
                show: false,
                index: 0,
                image: "/images/shapes/money-briefcase.svg",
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
                        "slides-per-view": "3",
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
                      _push3(`</div><div class="col-sm-12 my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u0628\u0644\u063A \u0627\u0639\u062A\u0628\u0627\u0631:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"]))} \u0631\u06CC\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 ${ssrInterpolate(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10))} \u062A\u0648\u0645\u0627\u0646) </span></div></div><div class="col-sm-12 my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"]))}</span></div></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u0628\u0644\u063A \u0647\u0631 \u0642\u0633\u0637:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"]))} \u0631\u06CC\u0627\u0644</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"]))} \u0631\u064A\u0627\u0644</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:</span>`);
                      if (unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0) {
                        _push3(`<span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1])}</span>`);
                      } else {
                        _push3(`<span class="fw-bold mx-2 font-size-13"${_scopeId2}>0</span>`);
                      }
                      _push3(`</div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"]))} \u0631\u064A\u0627\u0644</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0])}</span></div></div></div><div class="col-sm-12 my-2"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-13"${_scopeId2}>\u0627\u0642\u0633\u0627\u0637</button></div></div>`);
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
                                "slides-per-view": "3",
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
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"])) + " \u0631\u06CC\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"])), 1)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0647\u0631 \u0642\u0633\u0637:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"])) + " \u0631\u06CC\u0627\u0644", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                              unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0 ? (openBlock(), createBlock("span", {
                                key: 0,
                                class: "fw-bold mx-2 font-size-13"
                              }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1]), 1)) : (openBlock(), createBlock("span", {
                                key: 1,
                                class: "fw-bold mx-2 font-size-13"
                              }, "0"))
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0]), 1)
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("button", { class: "btn btn-primary btn-lg d-block w-100 font-size-13" }, "\u0627\u0642\u0633\u0627\u0637")
                        ])
                      ]))
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div></div><div class="col-sm-6"${_scopeId}><div class="row"${_scopeId}><div class="col-sm-12 my-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_dash_box_item, {
                show: false,
                index: 2,
                image: "/images/shapes/hand-paying.svg",
                text: "\u0648\u0627\u0645\u200C\u0647\u0627\u06CC \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (unref(data).requests.length === 0) {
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
                        "slides-per-view": "2",
                        scrollbar: "",
                        "space-between": "5"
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
                              }), 128))
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                      _push3(`</div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"]))}</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}> \u0648\u0636\u0639\u06CC\u062A: </span><h6 class="m-0 mx-2 d-inline-block"${_scopeId2}>`);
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
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 5) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 6) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0628\u0627\u06CC\u0646\u062F</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</h6></div>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: </span><span class="fw-bold mx-2 font-size-13 text-info"${_scopeId2}>${ssrInterpolate(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"])}</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: </span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"]))}</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>30 \u0631\u0648\u0632 \u0628\u0639\u062F \u0627\u0632 \u062F\u0631\u06CC\u0627\u0641\u062A</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"]))} \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 ${ssrInterpolate(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10))} \u062A\u0648\u0645\u0627\u0646) </span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).requests[unref(requestedIndex)]["payback_time"])} \u0645\u0627\u0647\u0647</span></div></div></div><div class="col-sm-12 my-2"${_scopeId2}>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] < 6) {
                        _push3(`<div class="row"${_scopeId2}>`);
                        if (unref(data).requests[unref(requestedIndex)]["current_step"] < 1) {
                          _push3(`<div class="col-sm-6"${_scopeId2}><button class="btn btn-outline-danger btn-lg d-block w-100 font-size-13"${_scopeId2}>`);
                          _push3(ssrRenderComponent(_component_font_icon, {
                            class: "mb-3",
                            color: "#D32F2F",
                            name: "trash",
                            size: "15",
                            type: "regular"
                          }, null, _parent3, _scopeId2));
                          _push3(` \u062D\u0630\u0641 \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div>`);
                        } else {
                          _push3(`<!---->`);
                        }
                        if (unref(data).requests[unref(requestedIndex)]["current_step"] < 1) {
                          _push3(`<div class="col-sm-6"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-13"${_scopeId2}>\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F</button></div>`);
                        } else {
                          _push3(`<div class="col-sm-12"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-13"${_scopeId2}>\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F</button></div>`);
                        }
                        _push3(`</div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div></div>`);
                    }
                  } else {
                    return [
                      unref(data).requests.length === 0 ? (openBlock(), createBlock("div", {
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
                                "slides-per-view": "2",
                                scrollbar: "",
                                "space-between": "5"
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
                                  }), 128))
                                ]),
                                _: 1
                              })
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"])), 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, " \u0648\u0636\u0639\u06CC\u062A: "),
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
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 5 ? (openBlock(), createBlock("span", {
                                  key: 4,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 6 ? (openBlock(), createBlock("span", {
                                  key: 5,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0628\u0627\u06CC\u0646\u062F")) : createCommentVNode("", true)
                              ])
                            ]),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13 text-info" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"]), 1)
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                              key: 1,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"])), 1)
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                              key: 2,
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
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          unref(data).requests[unref(requestedIndex)]["current_step"] < 6 ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "row"
                          }, [
                            unref(data).requests[unref(requestedIndex)]["current_step"] < 1 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "col-sm-6"
                            }, [
                              createVNode("button", { class: "btn btn-outline-danger btn-lg d-block w-100 font-size-13" }, [
                                createVNode(_component_font_icon, {
                                  class: "mb-3",
                                  color: "#D32F2F",
                                  name: "trash",
                                  size: "15",
                                  type: "regular"
                                }),
                                createTextVNode(" \u062D\u0630\u0641 \u062F\u0631\u062E\u0648\u0627\u0633\u062A ")
                              ])
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] < 1 ? (openBlock(), createBlock("div", {
                              key: 1,
                              class: "col-sm-6"
                            }, [
                              createVNode("button", {
                                onClick: ($event) => completeRequest(unref(data).requests[unref(requestedIndex)]["loan_id"]),
                                class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                              }, "\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F", 8, ["onClick"])
                            ])) : (openBlock(), createBlock("div", {
                              key: 2,
                              class: "col-sm-12"
                            }, [
                              createVNode("button", {
                                onClick: ($event) => completeRequest(unref(data).requests[unref(requestedIndex)]["loan_id"]),
                                class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                              }, "\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F", 8, ["onClick"])
                            ]))
                          ])) : createCommentVNode("", true)
                        ])
                      ]))
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="col-sm-12 my-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_dash_box_item, {
                show: false,
                index: 1,
                image: "/images/shapes/money-fly.svg",
                text: "\u0648\u0627\u0645 \u0647\u0627\u06CC \u062A\u0633\u0648\u06CC\u0647 \u0634\u062F\u0647"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (unref(data).end.length === 0) {
                      _push3(`<div class="row text-center"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_font_icon, {
                        class: "mt-1 mb-2",
                        color: "#D32F2F",
                        name: "triangle-exclamation",
                        size: "55",
                        type: "regular"
                      }, null, _parent3, _scopeId2));
                      _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> \u0634\u0645\u0627 \u0648\u0627\u0645 \u062A\u0633\u0648\u06CC\u0647 \u0634\u062F\u0647 \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F </span></div>`);
                    } else {
                      _push3(`<div class="row text-muted"${_scopeId2}><div class="col-sm-12 my-2"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>\u0646\u0627\u0645 \u0648\u0627\u0645:</span>`);
                      _push3(ssrRenderComponent(unref(Swiper), {
                        "slides-per-view": "2",
                        scrollbar: "",
                        "space-between": "5"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`<!--[-->`);
                            ssrRenderList(unref(data).end, (loanData, index) => {
                              _push4(ssrRenderComponent(unref(SwiperSlide), { key: index }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  if (_push5) {
                                    _push5(`<button class="${ssrRenderClass(["btn", index === unref(endLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"])}"${_scopeId4}>`);
                                    if (index === unref(endLoanIndex)) {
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
                                        class: ["btn", index === unref(endLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                        onClick: ($event) => setEndButton(index)
                                      }, [
                                        index === unref(endLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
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
                              (openBlock(true), createBlock(Fragment, null, renderList(unref(data).end, (loanData, index) => {
                                return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                  default: withCtx(() => [
                                    createVNode("button", {
                                      class: ["btn", index === unref(endLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                      onClick: ($event) => setEndButton(index)
                                    }, [
                                      index === unref(endLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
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
                      _push3(`</div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).end[unref(endLoanIndex)]["received_date"]))}</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).end[unref(endLoanIndex)]["received_amount"]))} \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 ${ssrInterpolate(unref($helper).numberToWords(unref(data).end[unref(endLoanIndex)]["received_amount"] / 10))} \u062A\u0648\u0645\u0627\u0646) </span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).end[unref(endLoanIndex)]["loan_request"]["payback_time"])} \u0645\u0627\u0647\u0647</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>\u062A\u0627\u0631\u06CC\u062E \u062A\u0633\u0648\u06CC\u0647:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).end[unref(endLoanIndex)]["finish_date"]))}</span></div></div>`);
                    }
                  } else {
                    return [
                      unref(data).end.length === 0 ? (openBlock(), createBlock("div", {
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
                        createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0634\u0645\u0627 \u0648\u0627\u0645 \u062A\u0633\u0648\u06CC\u0647 \u0634\u062F\u0647 \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F ")
                      ])) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "row text-muted"
                      }, [
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                          createVNode(unref(Swiper), {
                            "slides-per-view": "2",
                            scrollbar: "",
                            "space-between": "5"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(unref(data).end, (loanData, index) => {
                                return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                  default: withCtx(() => [
                                    createVNode("button", {
                                      class: ["btn", index === unref(endLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                      onClick: ($event) => setEndButton(index)
                                    }, [
                                      index === unref(endLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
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
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["received_date"])), 1)
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).end[unref(endLoanIndex)]["received_amount"])) + " \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).end[unref(endLoanIndex)]["received_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).end[unref(endLoanIndex)]["loan_request"]["payback_time"]) + " \u0645\u0627\u0647\u0647", 1)
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u062A\u0633\u0648\u06CC\u0647:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["finish_date"])), 1)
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
                createVNode("div", { class: "col-sm-6" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-sm-12 my-3" }, [
                      createVNode(_component_dash_box_item, {
                        show: false,
                        index: 0,
                        image: "/images/shapes/money-briefcase.svg",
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
                                    "slides-per-view": "3",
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
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"])) + " \u0631\u06CC\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                                  ])
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"])), 1)
                                  ])
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "\u0645\u0628\u0644\u063A \u0647\u0631 \u0642\u0633\u0637:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"])) + " \u0631\u06CC\u0627\u0644", 1)
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647:"),
                                  unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0 ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    class: "fw-bold mx-2 font-size-13"
                                  }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1]), 1)) : (openBlock(), createBlock("span", {
                                    key: 1,
                                    class: "fw-bold mx-2 font-size-13"
                                  }, "0"))
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "\u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"])) + " \u0631\u064A\u0627\u0644", 1)
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0639\u062F\u0627\u062F \u0627\u0642\u0633\u0627\u0637 \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0]), 1)
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("button", { class: "btn btn-primary btn-lg d-block w-100 font-size-13" }, "\u0627\u0642\u0633\u0627\u0637")
                            ])
                          ]))
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                createVNode("div", { class: "col-sm-6" }, [
                  createVNode("div", { class: "row" }, [
                    createVNode("div", { class: "col-sm-12 my-3" }, [
                      createVNode(_component_dash_box_item, {
                        show: false,
                        index: 2,
                        image: "/images/shapes/hand-paying.svg",
                        text: "\u0648\u0627\u0645\u200C\u0647\u0627\u06CC \u062F\u0631 \u062F\u0633\u062A \u0627\u0642\u062F\u0627\u0645"
                      }, {
                        default: withCtx(() => [
                          unref(data).requests.length === 0 ? (openBlock(), createBlock("div", {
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
                                    "slides-per-view": "2",
                                    scrollbar: "",
                                    "space-between": "5"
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
                                      }), 128))
                                    ]),
                                    _: 1
                                  })
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"])), 1)
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, " \u0648\u0636\u0639\u06CC\u062A: "),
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
                                    }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 5 ? (openBlock(), createBlock("span", {
                                      key: 4,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644 \u0686\u06A9")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 6 ? (openBlock(), createBlock("span", {
                                      key: 5,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0628\u0627\u06CC\u0646\u062F")) : createCommentVNode("", true)
                                  ])
                                ]),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "col-sm-12 my-2"
                                }, [
                                  createVNode("span", { class: "font-size-13" }, "\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13 text-info" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"]), 1)
                                ])) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                                  key: 1,
                                  class: "col-sm-12 my-2"
                                }, [
                                  createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: "),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"])), 1)
                                ])) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                                  key: 2,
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
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              unref(data).requests[unref(requestedIndex)]["current_step"] < 6 ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "row"
                              }, [
                                unref(data).requests[unref(requestedIndex)]["current_step"] < 1 ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "col-sm-6"
                                }, [
                                  createVNode("button", { class: "btn btn-outline-danger btn-lg d-block w-100 font-size-13" }, [
                                    createVNode(_component_font_icon, {
                                      class: "mb-3",
                                      color: "#D32F2F",
                                      name: "trash",
                                      size: "15",
                                      type: "regular"
                                    }),
                                    createTextVNode(" \u062D\u0630\u0641 \u062F\u0631\u062E\u0648\u0627\u0633\u062A ")
                                  ])
                                ])) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] < 1 ? (openBlock(), createBlock("div", {
                                  key: 1,
                                  class: "col-sm-6"
                                }, [
                                  createVNode("button", {
                                    onClick: ($event) => completeRequest(unref(data).requests[unref(requestedIndex)]["loan_id"]),
                                    class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                                  }, "\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F", 8, ["onClick"])
                                ])) : (openBlock(), createBlock("div", {
                                  key: 2,
                                  class: "col-sm-12"
                                }, [
                                  createVNode("button", {
                                    onClick: ($event) => completeRequest(unref(data).requests[unref(requestedIndex)]["loan_id"]),
                                    class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                                  }, "\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0631\u0622\u06CC\u0646\u062F", 8, ["onClick"])
                                ]))
                              ])) : createCommentVNode("", true)
                            ])
                          ]))
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode("div", { class: "col-sm-12 my-3" }, [
                      createVNode(_component_dash_box_item, {
                        show: false,
                        index: 1,
                        image: "/images/shapes/money-fly.svg",
                        text: "\u0648\u0627\u0645 \u0647\u0627\u06CC \u062A\u0633\u0648\u06CC\u0647 \u0634\u062F\u0647"
                      }, {
                        default: withCtx(() => [
                          unref(data).end.length === 0 ? (openBlock(), createBlock("div", {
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
                            createVNode("span", { class: "px-3 font-size-15 text-danger" }, " \u0634\u0645\u0627 \u0648\u0627\u0645 \u062A\u0633\u0648\u06CC\u0647 \u0634\u062F\u0647 \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F ")
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "row text-muted"
                          }, [
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "mb-2 d-block" }, "\u0646\u0627\u0645 \u0648\u0627\u0645:"),
                              createVNode(unref(Swiper), {
                                "slides-per-view": "2",
                                scrollbar: "",
                                "space-between": "5"
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createBlock(Fragment, null, renderList(unref(data).end, (loanData, index) => {
                                    return openBlock(), createBlock(unref(SwiperSlide), { key: index }, {
                                      default: withCtx(() => [
                                        createVNode("button", {
                                          class: ["btn", index === unref(endLoanIndex) ? "btn-outline-primary bg-primary-subtle" : "btn-outline-light", "btn-sm", "py-2", "text-black", "mx-2", "badge", "d-block", "w-100", "font-size-10"],
                                          onClick: ($event) => setEndButton(index)
                                        }, [
                                          index === unref(endLoanIndex) ? (openBlock(), createBlock(_component_font_icon, {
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
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u0627\u0639\u0637\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["received_date"])), 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u0645\u06CC\u0632\u0627\u0646 \u0648\u0627\u0645 \u062A\u062E\u0635\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).end[unref(endLoanIndex)]["received_amount"])) + " \u0631\u064A\u0627\u0644 (\u0645\u0639\u0627\u062F\u0644 " + toDisplayString(unref($helper).numberToWords(unref(data).end[unref(endLoanIndex)]["received_amount"] / 10)) + " \u062A\u0648\u0645\u0627\u0646) ", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062F\u0648\u0631\u0647 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).end[unref(endLoanIndex)]["loan_request"]["payback_time"]) + " \u0645\u0627\u0647\u0647", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "\u062A\u0627\u0631\u06CC\u062E \u062A\u0633\u0648\u06CC\u0647:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["finish_date"])), 1)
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
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img alt=""${ssrRenderAttr("src", _imports_0)}></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>\u0634\u0645\u0627 \u0647\u0646\u0648\u0632 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u06A9\u0631\u062F\u0647\u200C\u0627\u06CC\u062F.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>\u0647\u0645\u06CC\u0646 \u062D\u0627\u0644\u0627 \u0627\u0632 \u0628\u06CC\u0646 \u0637\u0631\u062D\u200C\u0647\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0628\u0627 \u0645\u0628\u0627\u0644\u063A \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0645\u062A\u0646\u0648\u0639\u060C \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0648\u062F \u0631\u0627 \u062B\u0628\u062A \u0646\u0645\u0627\u06CC\u06CC\u062F.</p></div><div class="col-sm-12 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/request",
          class: "btn btn-primary btn-lg font-size-13"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u0645\u0634\u0627\u0647\u062F\u0647 \u0637\u0631\u062D \u0647\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631\u06CC `);
            } else {
              return [
                createTextVNode(" \u0645\u0634\u0627\u0647\u062F\u0647 \u0637\u0631\u062D \u0647\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631\u06CC ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=mobile-jz0BbBpJ.mjs.map
