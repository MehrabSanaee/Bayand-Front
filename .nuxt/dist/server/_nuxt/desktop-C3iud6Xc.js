import { _ as _sfc_main$1, a as __nuxt_component_1 } from "./item-B02QSnSs.js";
import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { ref, withAsyncContext, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, Fragment, renderList, useSSRContext } from "vue";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from "vue/server-renderer";
import { _ as _imports_0 } from "./virtual_public-D7D2gNDn.js";
import { Swiper, SwiperSlide } from "swiper/vue";
import modalConfirm from "./confirm-CE4wUoys.js";
import moment from "moment-jalaali";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ufo";
import "hookable";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {
  __name: "desktop",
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
    }, "$y9fKTA8u3h")), __temp = await __temp, __restore(), __temp);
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
      _push(`<!--[--><div class="row">`);
      if (unref(data).active.length !== 0 || unref(data).end.length !== 0 || unref(data).requests.length !== 0) {
        _push(`<div class="col-sm-12"><div class="col-sm-10 m-auto">`);
        _push(ssrRenderComponent(_component_dash_box, { class: "row" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="col-sm-6"${_scopeId}><div class="row"${_scopeId}><div class="col-sm-12 my-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_dash_box_item, {
                index: 0,
                color: "#D6D3F1",
                image: "/images/shapes/money-briefcase.webp",
                text: "وام های فعال"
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
                      _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> وام فعالی برای شما وجود ندارد. </span></div>`);
                    } else {
                      _push3(`<div class="row"${_scopeId2}><div class="col-sm-12"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-12 my-2"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>نام وام:</span>`);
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
                      _push3(`</div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>مبلغ اعتبار:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"]))} ریال (معادل ${ssrInterpolate(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10))} تومان) </span></div><div${_scopeId2}><span class="font-size-13"${_scopeId2}>تاریخ اعطای اعتبار:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"]))}</span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>مبلغ هر قسط:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"]))} ریال</span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>اقساط پرداخت شده:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"]))} ريال</span></div><div${_scopeId2}><span class="font-size-13"${_scopeId2}>تعداد اقساط پرداخت شده:</span>`);
                      if (unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1] > 0) {
                        _push3(`<span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][1])}</span>`);
                      } else {
                        _push3(`<span class="fw-bold mx-2 font-size-13"${_scopeId2}>0</span>`);
                      }
                      _push3(`</div></div><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"${_scopeId2}><div${_scopeId2}><span class="font-size-13"${_scopeId2}>اقساط باقیمانده:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"]))} ريال</span></div><div${_scopeId2}><span class="font-size-13"${_scopeId2}>تعداد اقساط باقیمانده:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0])}</span></div></div></div></div><div class="col-sm-12 my-2"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-13"${_scopeId2}>پرداخت</button></div></div>`);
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
                        createVNode("span", { class: "px-3 font-size-15 text-danger" }, " وام فعالی برای شما وجود ندارد. ")
                      ])) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "row"
                      }, [
                        createVNode("div", { class: "col-sm-12" }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "mb-2 d-block" }, "نام وام:"),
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
                                createVNode("span", { class: "font-size-13" }, "مبلغ اعتبار:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"])) + " ریال (معادل " + toDisplayString(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10)) + " تومان) ", 1)
                              ]),
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "تاریخ اعطای اعتبار:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"])), 1)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "مبلغ هر قسط:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"])) + " ریال", 1)
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "اقساط پرداخت شده:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"])) + " ريال", 1)
                              ]),
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "تعداد اقساط پرداخت شده:"),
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
                                createVNode("span", { class: "font-size-13" }, "اقساط باقیمانده:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"])) + " ريال", 1)
                              ]),
                              createVNode("div", null, [
                                createVNode("span", { class: "font-size-13" }, "تعداد اقساط باقیمانده:"),
                                createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0]), 1)
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("button", {
                            class: "btn btn-primary btn-lg d-block w-100 font-size-13",
                            onClick: ($event) => _ctx.$router.push("/account/install")
                          }, "پرداخت", 8, ["onClick"])
                        ])
                      ]))
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="col-sm-12 my-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_dash_box_item, {
                index: 1,
                image: "/images/shapes/money-fly.webp",
                text: "وام های تسویه شده"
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
                      _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> شما وام تسویه شده ای ندارید </span></div>`);
                    } else {
                      _push3(`<div class="row text-muted"${_scopeId2}><div class="col-sm-12 my-2"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>نام وام:</span>`);
                      _push3(ssrRenderComponent(unref(Swiper), {
                        "slides-per-view": "4",
                        scrollbar: "",
                        "space-between": "10"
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
                      _push3(`</div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>تاریخ اعطای اعتبار:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).end[unref(endLoanIndex)]["received_date"]))}</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>میزان وام تخصیص داده شده:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).end[unref(endLoanIndex)]["received_amount"]))} ريال (معادل ${ssrInterpolate(unref($helper).numberToWords(unref(data).end[unref(endLoanIndex)]["received_amount"] / 10))} تومان) </span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>دوره بازپرداخت:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).end[unref(endLoanIndex)]["loan_request"]["payback_time"])} ماهه</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>تاریخ تسویه:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).end[unref(endLoanIndex)]["finish_date"]))}</span></div></div>`);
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
                        createVNode("span", { class: "px-3 font-size-15 text-danger" }, " شما وام تسویه شده ای ندارید ")
                      ])) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "row text-muted"
                      }, [
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "mb-2 d-block" }, "نام وام:"),
                          createVNode(unref(Swiper), {
                            "slides-per-view": "4",
                            scrollbar: "",
                            "space-between": "10"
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
                          createVNode("span", { class: "font-size-13" }, "تاریخ اعطای اعتبار:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["received_date"])), 1)
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "میزان وام تخصیص داده شده:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).end[unref(endLoanIndex)]["received_amount"])) + " ريال (معادل " + toDisplayString(unref($helper).numberToWords(unref(data).end[unref(endLoanIndex)]["received_amount"] / 10)) + " تومان) ", 1)
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "دوره بازپرداخت:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).end[unref(endLoanIndex)]["loan_request"]["payback_time"]) + " ماهه", 1)
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          createVNode("span", { class: "font-size-13" }, "تاریخ تسویه:"),
                          createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["finish_date"])), 1)
                        ])
                      ]))
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div></div><div class="col-sm-6"${_scopeId}><div class="row"${_scopeId}><div class="col-sm-12 my-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_dash_box_item, {
                index: 2,
                color: "#E6F6FE",
                image: "/images/shapes/hand-paying.webp",
                text: "وام‌های در دست اقدام"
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
                      _push3(`<span class="px-3 font-size-15 text-danger"${_scopeId2}> شما وام در دست اقدامی ای ندارید </span></div>`);
                    } else {
                      _push3(`<div class="row"${_scopeId2}><div class="col-sm-12"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-12 my-2"${_scopeId2}><span class="mb-2 d-block"${_scopeId2}>نام وام:</span>`);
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
                      _push3(`</div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>تاریخ ایجاد درخواست:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"]))}</span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}> وضعیت: </span><h6 class="m-0 mx-2 d-inline-block"${_scopeId2}>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 1) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>در انتظار اعتبارسنجی</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 2) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>در انتظار پرداخت هزینه زیرساخت</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 3) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>در انتظار ثبت مدارک و چک</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 4) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>در انتظار ارسال مدارک</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 5) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>در انتظار ارسال چک</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] === 6) {
                        _push3(`<span class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"${_scopeId2}>در انتظار بررسی مدارک توسط بایند</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</h6></div>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"]) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>وضعیت اعتبارسنجی: </span><span class="fw-bold mx-2 font-size-13 text-success"${_scopeId2}>اعتبار سنجی شده</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"]) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>رتبه اعتبارسنجی: </span><span class="fw-bold mx-2 font-size-13 text-info"${_scopeId2}>${ssrInterpolate(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"])}</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"]) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>تاریخ دریافت اعتبارسنجی: </span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"]))}</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] > 2) {
                        _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>تاریخ انقضا اعتبارسنجی:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>30 روز بعد از دریافت</span></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`<div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>میزان وام درخواستی:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"]))} ريال (معادل ${ssrInterpolate(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10))} تومان) </span></div><div class="col-sm-12 my-2"${_scopeId2}><span class="font-size-13"${_scopeId2}>دوره بازپرداخت:</span><span class="fw-bold mx-2 font-size-13"${_scopeId2}>${ssrInterpolate(unref(data).requests[unref(requestedIndex)]["payback_time"])} ماهه</span></div></div></div><div class="col-sm-12 my-2"${_scopeId2}>`);
                      if (unref(data).requests[unref(requestedIndex)]["current_step"] < 6) {
                        _push3(`<div class="row"${_scopeId2}><div class="col-sm-12"${_scopeId2}><button class="btn btn-primary btn-lg d-block w-100 font-size-13"${_scopeId2}>تکمیل فرآیند</button></div></div>`);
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
                        createVNode("span", { class: "px-3 font-size-15 text-danger" }, " شما وام در دست اقدامی ای ندارید ")
                      ])) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "row"
                      }, [
                        createVNode("div", { class: "col-sm-12" }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "mb-2 d-block" }, "نام وام:"),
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
                                  }), 128))
                                ]),
                                _: 1
                              })
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "تاریخ ایجاد درخواست:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"])), 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, " وضعیت: "),
                              createVNode("h6", { class: "m-0 mx-2 d-inline-block" }, [
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 1 ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "در انتظار اعتبارسنجی")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 2 ? (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "در انتظار پرداخت هزینه زیرساخت")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 3 ? (openBlock(), createBlock("span", {
                                  key: 2,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "در انتظار ثبت مدارک و چک")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 4 ? (openBlock(), createBlock("span", {
                                  key: 3,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "در انتظار ارسال مدارک")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 5 ? (openBlock(), createBlock("span", {
                                  key: 4,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "در انتظار ارسال چک")) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] === 6 ? (openBlock(), createBlock("span", {
                                  key: 5,
                                  class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                }, "در انتظار بررسی مدارک توسط بایند")) : createCommentVNode("", true)
                              ])
                            ]),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "وضعیت اعتبارسنجی: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13 text-success" }, "اعتبار سنجی شده")
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                              key: 1,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "رتبه اعتبارسنجی: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13 text-info" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"]), 1)
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                              key: 2,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "تاریخ دریافت اعتبارسنجی: "),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"])), 1)
                            ])) : createCommentVNode("", true),
                            unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                              key: 3,
                              class: "col-sm-12 my-2"
                            }, [
                              createVNode("span", { class: "font-size-13" }, "تاریخ انقضا اعتبارسنجی:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, "30 روز بعد از دریافت")
                            ])) : createCommentVNode("", true),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "میزان وام درخواستی:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"])) + " ريال (معادل " + toDisplayString(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10)) + " تومان) ", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "دوره بازپرداخت:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["payback_time"]) + " ماهه", 1)
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-12 my-2" }, [
                          unref(data).requests[unref(requestedIndex)]["current_step"] < 6 ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "row"
                          }, [
                            createVNode("div", { class: "col-sm-12" }, [
                              createVNode("button", {
                                onClick: ($event) => completeRequest(unref(data).requests[unref(requestedIndex)]["loan_id"]),
                                class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                              }, "تکمیل فرآیند", 8, ["onClick"])
                            ])
                          ])) : createCommentVNode("", true)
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
                        index: 0,
                        color: "#D6D3F1",
                        image: "/images/shapes/money-briefcase.webp",
                        text: "وام های فعال"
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
                            createVNode("span", { class: "px-3 font-size-15 text-danger" }, " وام فعالی برای شما وجود ندارد. ")
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "row"
                          }, [
                            createVNode("div", { class: "col-sm-12" }, [
                              createVNode("div", { class: "row" }, [
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "mb-2 d-block" }, "نام وام:"),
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
                                    createVNode("span", { class: "font-size-13" }, "مبلغ اعتبار:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["received_amount"])) + " ریال (معادل " + toDisplayString(unref($helper).numberToWords(unref(data).active[unref(activeLoanIndex)]["received_amount"] / 10)) + " تومان) ", 1)
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "تاریخ اعطای اعتبار:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).active[unref(activeLoanIndex)]["received_date"])), 1)
                                  ])
                                ]),
                                createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "مبلغ هر قسط:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["amount"])) + " ریال", 1)
                                  ])
                                ]),
                                createVNode("div", { class: "col-sm-12 d-flex align-items-center justify-content-between my-2" }, [
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "اقساط پرداخت شده:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["paid_amount"])) + " ريال", 1)
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "تعداد اقساط پرداخت شده:"),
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
                                    createVNode("span", { class: "font-size-13" }, "اقساط باقیمانده:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).active[unref(activeLoanIndex)]["installments"]["due_amount"])) + " ريال", 1)
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("span", { class: "font-size-13" }, "تعداد اقساط باقیمانده:"),
                                    createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).active[unref(activeLoanIndex)]["installments"]["statusCounts"][0]), 1)
                                  ])
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("button", {
                                class: "btn btn-primary btn-lg d-block w-100 font-size-13",
                                onClick: ($event) => _ctx.$router.push("/account/install")
                              }, "پرداخت", 8, ["onClick"])
                            ])
                          ]))
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode("div", { class: "col-sm-12 my-3" }, [
                      createVNode(_component_dash_box_item, {
                        index: 1,
                        image: "/images/shapes/money-fly.webp",
                        text: "وام های تسویه شده"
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
                            createVNode("span", { class: "px-3 font-size-15 text-danger" }, " شما وام تسویه شده ای ندارید ")
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "row text-muted"
                          }, [
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "mb-2 d-block" }, "نام وام:"),
                              createVNode(unref(Swiper), {
                                "slides-per-view": "4",
                                scrollbar: "",
                                "space-between": "10"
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
                              createVNode("span", { class: "font-size-13" }, "تاریخ اعطای اعتبار:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["received_date"])), 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "میزان وام تخصیص داده شده:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).end[unref(endLoanIndex)]["received_amount"])) + " ريال (معادل " + toDisplayString(unref($helper).numberToWords(unref(data).end[unref(endLoanIndex)]["received_amount"] / 10)) + " تومان) ", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "دوره بازپرداخت:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).end[unref(endLoanIndex)]["loan_request"]["payback_time"]) + " ماهه", 1)
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              createVNode("span", { class: "font-size-13" }, "تاریخ تسویه:"),
                              createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).end[unref(endLoanIndex)]["finish_date"])), 1)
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
                        index: 2,
                        color: "#E6F6FE",
                        image: "/images/shapes/hand-paying.webp",
                        text: "وام‌های در دست اقدام"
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
                            createVNode("span", { class: "px-3 font-size-15 text-danger" }, " شما وام در دست اقدامی ای ندارید ")
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "row"
                          }, [
                            createVNode("div", { class: "col-sm-12" }, [
                              createVNode("div", { class: "row" }, [
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "mb-2 d-block" }, "نام وام:"),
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
                                      }), 128))
                                    ]),
                                    _: 1
                                  })
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "تاریخ ایجاد درخواست:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["created_at"])), 1)
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, " وضعیت: "),
                                  createVNode("h6", { class: "m-0 mx-2 d-inline-block" }, [
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 1 ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "در انتظار اعتبارسنجی")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 2 ? (openBlock(), createBlock("span", {
                                      key: 1,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "در انتظار پرداخت هزینه زیرساخت")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 3 ? (openBlock(), createBlock("span", {
                                      key: 2,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "در انتظار ثبت مدارک و چک")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 4 ? (openBlock(), createBlock("span", {
                                      key: 3,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "در انتظار ارسال مدارک")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 5 ? (openBlock(), createBlock("span", {
                                      key: 4,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "در انتظار ارسال چک")) : createCommentVNode("", true),
                                    unref(data).requests[unref(requestedIndex)]["current_step"] === 6 ? (openBlock(), createBlock("span", {
                                      key: 5,
                                      class: "badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border"
                                    }, "در انتظار بررسی مدارک توسط بایند")) : createCommentVNode("", true)
                                  ])
                                ]),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "col-sm-12 my-2"
                                }, [
                                  createVNode("span", { class: "font-size-13" }, "وضعیت اعتبارسنجی: "),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13 text-success" }, "اعتبار سنجی شده")
                                ])) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                                  key: 1,
                                  class: "col-sm-12 my-2"
                                }, [
                                  createVNode("span", { class: "font-size-13" }, "رتبه اعتبارسنجی: "),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13 text-info" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["user_validation"]["rank"]), 1)
                                ])) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 && unref(data).requests[unref(requestedIndex)]["user_validation"] ? (openBlock(), createBlock("div", {
                                  key: 2,
                                  class: "col-sm-12 my-2"
                                }, [
                                  createVNode("span", { class: "font-size-13" }, "تاریخ دریافت اعتبارسنجی: "),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(convertToJalali(unref(data).requests[unref(requestedIndex)]["user_validation"]["created_at"])), 1)
                                ])) : createCommentVNode("", true),
                                unref(data).requests[unref(requestedIndex)]["current_step"] > 2 ? (openBlock(), createBlock("div", {
                                  key: 3,
                                  class: "col-sm-12 my-2"
                                }, [
                                  createVNode("span", { class: "font-size-13" }, "تاریخ انقضا اعتبارسنجی:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, "30 روز بعد از دریافت")
                                ])) : createCommentVNode("", true),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "میزان وام درخواستی:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref($helper).getCurrency(unref(data).requests[unref(requestedIndex)]["request_amount"])) + " ريال (معادل " + toDisplayString(unref($helper).numberToWords(unref(data).requests[unref(requestedIndex)]["request_amount"] / 10)) + " تومان) ", 1)
                                ]),
                                createVNode("div", { class: "col-sm-12 my-2" }, [
                                  createVNode("span", { class: "font-size-13" }, "دوره بازپرداخت:"),
                                  createVNode("span", { class: "fw-bold mx-2 font-size-13" }, toDisplayString(unref(data).requests[unref(requestedIndex)]["payback_time"]) + " ماهه", 1)
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "col-sm-12 my-2" }, [
                              unref(data).requests[unref(requestedIndex)]["current_step"] < 6 ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "row"
                              }, [
                                createVNode("div", { class: "col-sm-12" }, [
                                  createVNode("button", {
                                    onClick: ($event) => completeRequest(unref(data).requests[unref(requestedIndex)]["loan_id"]),
                                    class: "btn btn-primary btn-lg d-block w-100 font-size-13"
                                  }, "تکمیل فرآیند", 8, ["onClick"])
                                ])
                              ])) : createCommentVNode("", true)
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
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img alt=""${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}"></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p></div><div class="col-sm-12 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/request",
          class: "btn btn-primary btn-lg font-size-13"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` مشاهده طرح های اعتباری `);
            } else {
              return [
                createTextVNode(" مشاهده طرح های اعتباری ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(modalConfirm, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-C3iud6Xc.js.map
