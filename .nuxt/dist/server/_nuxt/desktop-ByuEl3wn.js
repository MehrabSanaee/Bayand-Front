import { _ as _sfc_main$3 } from "./fontIcon-BeCvtKS8.js";
import { useSSRContext, mergeProps, ref, unref, withCtx, createVNode, createTextVNode } from "vue";
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderStyle } from "vue/server-renderer";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { u as useRouter } from "../server.mjs";
import { publicAssetsURL } from "#internal/nuxt/paths";
import { Swiper, SwiperSlide } from "swiper/vue";
import "ufo";
import "hookable";
import "ofetch";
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
const _sfc_main$2 = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "accordion accordion-flush",
        id: __props.name
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/question/index.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "item",
  __ssrInlineRender: true,
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    faq: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      required: true
    },
    text: {
      type: String,
      default: "Default Text"
    },
    accordion: {
      type: String,
      default: "accordion"
    }
  },
  setup(__props) {
    const props = __props;
    const show = ref(props.visible);
    const randomText = ref(Math.ceil(Math.random() * 1e3) + "" + Math.ceil(Math.random() * 1e3));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "accordion-item border border-1 border-light rounded-4 my-2" }, _attrs))}><h2${ssrRenderAttr("id", "accordion-item-heading-" + randomText.value)} class="accordion-header"><button${ssrRenderAttr("aria-controls", "#accordion-item-" + randomText.value)}${ssrRenderAttr("data-bs-target", "#accordion-item-" + randomText.value)} aria-expanded="false" class="accordion-button bg-transparent fw-bold font-size-18 d-flex align-items-center justify-content-between" data-bs-toggle="collapse" type="button"><span>${ssrInterpolate(__props.title)}</span>`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#3022BB",
        name: show.value ? "minus" : "plus",
        size: "25",
        type: "filled"
      }, null, _parent));
      _push(`</button></h2><div${ssrRenderAttr("id", "accordion-item-" + randomText.value)}${ssrRenderAttr("aria-labelledby", "accordion-item-heading-" + randomText.value)} class="${ssrRenderClass([{ "show": show.value }, "accordion-collapse px-3 py-3 collapse"])}"${ssrRenderAttr("data-bs-parent", "#" + __props.accordion)}><div class="accordion-body border-end border-1 py-1 border-primary">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/question/item.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _imports_0 = publicAssetsURL("/images/slides/1.png");
const _imports_1 = publicAssetsURL("/images/slides/2.png");
const _imports_2 = publicAssetsURL("/images/slides/3.png");
const _imports_3 = publicAssetsURL("/images/shapes/hand-coin.svg");
const _imports_4 = publicAssetsURL("/images/shapes/progress.svg");
const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$3;
      const _component_question = _sfc_main$2;
      const _component_question_item = _sfc_main$1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<!--[--><section id="page-slider"><div class="container"><div class="row"><div class="col-sm-12">`);
      _push(ssrRenderComponent(unref(Swiper), {
        loop: true,
        "slides-per-view": 1,
        "space-between": 30
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="d-flex align-items-center justify-content-between"${_scopeId2}><div${_scopeId2}><div class="col-sm-12 my-3"${_scopeId2}><h1 class="text-primary-dark fw-bold"${_scopeId2}><span class="d-block"${_scopeId2}> در لحظه <span class="text-primary-light"${_scopeId2}>موتور</span> بخر </span><span class="d-block"${_scopeId2}>پرداختش با بایند</span></h1></div><div class="col-sm-8 my-3"${_scopeId2}><p${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است</p></div><div class="col-sm-7 my-3 mt-5"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-6"${_scopeId2}><button class="btn btn-primary btn-lg font-size-14 py-3 d-block w-100"${_scopeId2}>همین حالا شروع کن</button></div><div class="col-sm-6"${_scopeId2}><button class="btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100"${_scopeId2}>درخواست مشاوره </button></div></div></div></div><img alt="" class="img-fluid rounded w-50"${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "100%" })}"${_scopeId2}></div>`);
                } else {
                  return [
                    createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                      createVNode("div", null, [
                        createVNode("div", { class: "col-sm-12 my-3" }, [
                          createVNode("h1", { class: "text-primary-dark fw-bold" }, [
                            createVNode("span", { class: "d-block" }, [
                              createTextVNode(" در لحظه "),
                              createVNode("span", { class: "text-primary-light" }, "موتور"),
                              createTextVNode(" بخر ")
                            ]),
                            createVNode("span", { class: "d-block" }, "پرداختش با بایند")
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-8 my-3" }, [
                          createVNode("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است")
                        ]),
                        createVNode("div", { class: "col-sm-7 my-3 mt-5" }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("button", { class: "btn btn-primary btn-lg font-size-14 py-3 d-block w-100" }, "همین حالا شروع کن")
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("button", { class: "btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100" }, "درخواست مشاوره ")
                            ])
                          ])
                        ])
                      ]),
                      createVNode("img", {
                        alt: "",
                        class: "img-fluid rounded w-50",
                        src: _imports_0,
                        style: { "width": "100%" }
                      })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="d-flex align-items-center justify-content-between"${_scopeId2}><div${_scopeId2}><div class="col-sm-12 my-3"${_scopeId2}><h1 class="text-primary-dark fw-bold"${_scopeId2}><span class="d-block"${_scopeId2}> در لحظه <span class="text-primary-light"${_scopeId2}>طلا</span> بخر </span><span class="d-block"${_scopeId2}>پرداختش با بایند</span></h1></div><div class="col-sm-8 my-3"${_scopeId2}><p${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است</p></div><div class="col-sm-7 my-3 mt-5"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-6"${_scopeId2}><button class="btn btn-primary btn-lg font-size-14 py-3 d-block w-100"${_scopeId2}>همین حالا شروع کن</button></div><div class="col-sm-6"${_scopeId2}><button class="btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100"${_scopeId2}>درخواست مشاوره </button></div></div></div></div><img alt="" class="img-fluid rounded w-50"${ssrRenderAttr("src", _imports_1)} style="${ssrRenderStyle({ "width": "100%" })}"${_scopeId2}></div>`);
                } else {
                  return [
                    createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                      createVNode("div", null, [
                        createVNode("div", { class: "col-sm-12 my-3" }, [
                          createVNode("h1", { class: "text-primary-dark fw-bold" }, [
                            createVNode("span", { class: "d-block" }, [
                              createTextVNode(" در لحظه "),
                              createVNode("span", { class: "text-primary-light" }, "طلا"),
                              createTextVNode(" بخر ")
                            ]),
                            createVNode("span", { class: "d-block" }, "پرداختش با بایند")
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-8 my-3" }, [
                          createVNode("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است")
                        ]),
                        createVNode("div", { class: "col-sm-7 my-3 mt-5" }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("button", { class: "btn btn-primary btn-lg font-size-14 py-3 d-block w-100" }, "همین حالا شروع کن")
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("button", { class: "btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100" }, "درخواست مشاوره ")
                            ])
                          ])
                        ])
                      ]),
                      createVNode("img", {
                        alt: "",
                        class: "img-fluid rounded w-50",
                        src: _imports_1,
                        style: { "width": "100%" }
                      })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="d-flex align-items-center justify-content-between"${_scopeId2}><div${_scopeId2}><div class="col-sm-12 my-3"${_scopeId2}><h1 class="text-primary-dark fw-bold"${_scopeId2}><span class="d-block"${_scopeId2}> در لحظه <span class="text-primary-light"${_scopeId2}>لباس</span> بخر </span><span class="d-block"${_scopeId2}>پرداختش با بایند</span></h1></div><div class="col-sm-8 my-3"${_scopeId2}><p${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است</p></div><div class="col-sm-7 my-3 mt-5"${_scopeId2}><div class="row"${_scopeId2}><div class="col-sm-6"${_scopeId2}><button class="btn btn-primary btn-lg font-size-14 py-3 d-block w-100"${_scopeId2}>همین حالا شروع کن</button></div><div class="col-sm-6"${_scopeId2}><button class="btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100"${_scopeId2}>درخواست مشاوره </button></div></div></div></div><img alt="" class="img-fluid rounded w-50"${ssrRenderAttr("src", _imports_2)} style="${ssrRenderStyle({ "width": "100%" })}"${_scopeId2}></div>`);
                } else {
                  return [
                    createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                      createVNode("div", null, [
                        createVNode("div", { class: "col-sm-12 my-3" }, [
                          createVNode("h1", { class: "text-primary-dark fw-bold" }, [
                            createVNode("span", { class: "d-block" }, [
                              createTextVNode(" در لحظه "),
                              createVNode("span", { class: "text-primary-light" }, "لباس"),
                              createTextVNode(" بخر ")
                            ]),
                            createVNode("span", { class: "d-block" }, "پرداختش با بایند")
                          ])
                        ]),
                        createVNode("div", { class: "col-sm-8 my-3" }, [
                          createVNode("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است")
                        ]),
                        createVNode("div", { class: "col-sm-7 my-3 mt-5" }, [
                          createVNode("div", { class: "row" }, [
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("button", { class: "btn btn-primary btn-lg font-size-14 py-3 d-block w-100" }, "همین حالا شروع کن")
                            ]),
                            createVNode("div", { class: "col-sm-6" }, [
                              createVNode("button", { class: "btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100" }, "درخواست مشاوره ")
                            ])
                          ])
                        ])
                      ]),
                      createVNode("img", {
                        alt: "",
                        class: "img-fluid rounded w-50",
                        src: _imports_2,
                        style: { "width": "100%" }
                      })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                    createVNode("div", null, [
                      createVNode("div", { class: "col-sm-12 my-3" }, [
                        createVNode("h1", { class: "text-primary-dark fw-bold" }, [
                          createVNode("span", { class: "d-block" }, [
                            createTextVNode(" در لحظه "),
                            createVNode("span", { class: "text-primary-light" }, "موتور"),
                            createTextVNode(" بخر ")
                          ]),
                          createVNode("span", { class: "d-block" }, "پرداختش با بایند")
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-8 my-3" }, [
                        createVNode("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است")
                      ]),
                      createVNode("div", { class: "col-sm-7 my-3 mt-5" }, [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-primary btn-lg font-size-14 py-3 d-block w-100" }, "همین حالا شروع کن")
                          ]),
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100" }, "درخواست مشاوره ")
                          ])
                        ])
                      ])
                    ]),
                    createVNode("img", {
                      alt: "",
                      class: "img-fluid rounded w-50",
                      src: _imports_0,
                      style: { "width": "100%" }
                    })
                  ])
                ]),
                _: 1
              }),
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                    createVNode("div", null, [
                      createVNode("div", { class: "col-sm-12 my-3" }, [
                        createVNode("h1", { class: "text-primary-dark fw-bold" }, [
                          createVNode("span", { class: "d-block" }, [
                            createTextVNode(" در لحظه "),
                            createVNode("span", { class: "text-primary-light" }, "طلا"),
                            createTextVNode(" بخر ")
                          ]),
                          createVNode("span", { class: "d-block" }, "پرداختش با بایند")
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-8 my-3" }, [
                        createVNode("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است")
                      ]),
                      createVNode("div", { class: "col-sm-7 my-3 mt-5" }, [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-primary btn-lg font-size-14 py-3 d-block w-100" }, "همین حالا شروع کن")
                          ]),
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100" }, "درخواست مشاوره ")
                          ])
                        ])
                      ])
                    ]),
                    createVNode("img", {
                      alt: "",
                      class: "img-fluid rounded w-50",
                      src: _imports_1,
                      style: { "width": "100%" }
                    })
                  ])
                ]),
                _: 1
              }),
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                    createVNode("div", null, [
                      createVNode("div", { class: "col-sm-12 my-3" }, [
                        createVNode("h1", { class: "text-primary-dark fw-bold" }, [
                          createVNode("span", { class: "d-block" }, [
                            createTextVNode(" در لحظه "),
                            createVNode("span", { class: "text-primary-light" }, "لباس"),
                            createTextVNode(" بخر ")
                          ]),
                          createVNode("span", { class: "d-block" }, "پرداختش با بایند")
                        ])
                      ]),
                      createVNode("div", { class: "col-sm-8 my-3" }, [
                        createVNode("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است")
                      ]),
                      createVNode("div", { class: "col-sm-7 my-3 mt-5" }, [
                        createVNode("div", { class: "row" }, [
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-primary btn-lg font-size-14 py-3 d-block w-100" }, "همین حالا شروع کن")
                          ]),
                          createVNode("div", { class: "col-sm-6" }, [
                            createVNode("button", { class: "btn btn-outline-primary btn-lg font-size-14 py-3 d-block w-100" }, "درخواست مشاوره ")
                          ])
                        ])
                      ])
                    ]),
                    createVNode("img", {
                      alt: "",
                      class: "img-fluid rounded w-50",
                      src: _imports_2,
                      style: { "width": "100%" }
                    })
                  ])
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></section><section id="features" class="my-5"><div class="container"><div class="row"><div class="col-sm-4"><img alt="" class="img-fluid"${ssrRenderAttr("src", _imports_3)}></div><div class="col-sm-8"><div class="row"><div class="col-sm-12 my-2 mb-5"><h4 class="text-primary section-heading fw-bold">چرا بایند؟</h4></div><div class="col-sm-12 my-2"><p class="font-size-14">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیازلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</p></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-4"><div class="row"><div class="col-sm-12 my-3 d-flex align-items-start justify-content-start flex-column"><span class="font-size-18 fw-bold">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#00C853",
        name: "check-circle",
        size: "30",
        type: "filled"
      }, null, _parent));
      _push(` نرخ بهره پایین </span><span class="font-size-14 me-4 my-1"> منصفانه ترین نرخ بهره </span></div><div class="col-sm-12 my-3 d-flex align-items-start justify-content-start flex-column"><span class="font-size-18 fw-bold">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#00C853",
        name: "check-circle",
        size: "30",
        type: "filled"
      }, null, _parent));
      _push(` انعطاف پذیر </span><span class="font-size-14 me-4 my-1"> تعیین دوره بازپرداخت </span></div></div></div><div class="col-sm-4"><div class="row"><div class="col-sm-12 my-3 d-flex align-items-start justify-content-start flex-column"><span class="font-size-18 fw-bold">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#00C853",
        name: "check-circle",
        size: "30",
        type: "filled"
      }, null, _parent));
      _push(` کوتاهترین زمان </span><span class="font-size-14 me-4 my-1"> در کوتاهترین زمان اعتبار را دریافت کنید </span></div><div class="col-sm-12 my-3 d-flex align-items-start justify-content-start flex-column"><span class="font-size-18 fw-bold">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#00C853",
        name: "check-circle",
        size: "30",
        type: "filled"
      }, null, _parent));
      _push(` بالاترین مبلغ اعتبار </span><span class="font-size-14 me-4 my-1"> اخذ اعتبار متناسب با شرایط اعتباری شما </span></div></div></div></div></div></div></div></div></div></section><section id="progress" class="my-5"><div class="container"><div class="row"><div class="col-sm-12 my-2 mb-5"><h4 class="text-primary section-heading fw-bold">چطور وام بگیرم؟</h4></div><div class="col-sm-3"><div class="card shadow-sm rounded-4"><div class="card-body position-relative py-5 p-4 d-flex align-items-center justify-content-center"><img alt="" class="position-absolute start-0 end-0 m-auto w-100-px"${ssrRenderAttr("src", _imports_4)} style="${ssrRenderStyle({ "top": "-40px" })}"><p class="text-center fw-bold font-size-15 m-0 my-2"> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است </p></div></div></div><div class="col-sm-3"><div class="card shadow-sm rounded-4"><div class="card-body position-relative py-5 p-4 d-flex align-items-center justify-content-center"><img alt="" class="position-absolute start-0 end-0 m-auto w-100-px"${ssrRenderAttr("src", _imports_4)} style="${ssrRenderStyle({ "top": "-40px" })}"><p class="text-center fw-bold font-size-15 m-0 my-2"> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است </p></div></div></div><div class="col-sm-3"><div class="card shadow-sm rounded-4"><div class="card-body position-relative py-5 p-4 d-flex align-items-center justify-content-center"><img alt="" class="position-absolute start-0 end-0 m-auto w-100-px"${ssrRenderAttr("src", _imports_4)} style="${ssrRenderStyle({ "top": "-40px" })}"><p class="text-center fw-bold font-size-15 m-0 my-2"> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است </p></div></div></div><div class="col-sm-3"><div class="card shadow-sm rounded-4"><div class="card-body position-relative py-5 p-4 d-flex align-items-center justify-content-center"><img alt="" class="position-absolute start-0 end-0 m-auto w-100-px"${ssrRenderAttr("src", _imports_4)} style="${ssrRenderStyle({ "top": "-40px" })}"><p class="text-center fw-bold font-size-15 m-0 my-2"> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است </p></div></div></div></div></div></section><section id="faq" class="my-5"><div class="container"><div class="row"><div class="col-sm-4"><div class="card border-0 shadow-sm rounded-5 h-550-px" style="${ssrRenderStyle({ "background": "url('/images/background/faq.png')" })}"><div class="card-body text-white d-flex align-items-start justify-content-end"><div class="w-250-px p-4"><h4 class="text-start">همواره منتظر شنیدن صدای شما هستیم</h4><p class="number-format text-warning font-size-25 border-bottom border-light text-start border-warning" style="${ssrRenderStyle({ "text-spacing-trim": "space-all" })}">021-1234567</p><p class="number-format font-size-12 text-start fw-light">7روز هفته / 24 ساعت شبانه روز</p></div></div></div></div><div class="col-sm-8">`);
      _push(ssrRenderComponent(_component_question, { name: "faq" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_question_item, {
              visible: false,
              accordion: "faq",
              title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-size-15 fw-bold"${_scopeId2}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از </p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              }),
              createVNode(_component_question_item, {
                visible: false,
                accordion: "faq",
                title: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "font-size-15 fw-bold" }, " لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></section><section id="mag" class="my-5"><div class="container"><div class="row"><div class="col-sm-12"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-between my-2 mb-5"><h3 class="text-primary section-heading fw-bold">آخرین مطالب آموزشی</h3>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/mag",
        class: "text-dark"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` مشاهده همه <i class="fa fa-chevron-left align-middle font-size-12 me-2"${_scopeId}></i>`);
          } else {
            return [
              createTextVNode(" مشاهده همه "),
              createVNode("i", { class: "fa fa-chevron-left align-middle font-size-12 me-2" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="col-sm-12">`);
      _push(ssrRenderComponent(unref(Swiper), {
        loop: true,
        "slides-per-view": 2,
        "space-between": 30
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="card shadow-sm border-0 rounded-4 h-300-px" style="${ssrRenderStyle({ "background": "url('/images/blog/1.png') center center no-repeat", "background-size": "cover" })}"${_scopeId2}><div class="card-body p-0 d-flex align-items-end"${_scopeId2}><div class="w-100 rounded-4 text-white h-100-px p-3" style="${ssrRenderStyle({ "background": "linear-gradient(180deg, rgba(48,34,187,0) 0%, rgba(48,34,187,0.6446953781512605) 52%)" })}"${_scopeId2}><h4 class="mb-2"${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی</h4><div class="d-flex align-items-center justify-content-between"${_scopeId2}><p class="font-size-14 m-0"${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی لورم ایپسوم متن ساختگی با تولید سادگی</p>`);
                  _push3(ssrRenderComponent(_component_nuxt_link, {
                    to: "/mag",
                    class: "font-size-12 text-white"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` خواندن مطلب `);
                        _push4(ssrRenderComponent(_component_font_icon, {
                          name: "arrow-up-left-circle",
                          class: "align-middle",
                          size: "25",
                          type: "regular",
                          color: "#FFF"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createTextVNode(" خواندن مطلب "),
                          createVNode(_component_font_icon, {
                            name: "arrow-up-left-circle",
                            class: "align-middle",
                            size: "25",
                            type: "regular",
                            color: "#FFF"
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div></div></div></div>`);
                } else {
                  return [
                    createVNode("div", {
                      class: "card shadow-sm border-0 rounded-4 h-300-px",
                      style: { "background": "url('/images/blog/1.png') center center no-repeat", "background-size": "cover" }
                    }, [
                      createVNode("div", { class: "card-body p-0 d-flex align-items-end" }, [
                        createVNode("div", {
                          class: "w-100 rounded-4 text-white h-100-px p-3",
                          style: { "background": "linear-gradient(180deg, rgba(48,34,187,0) 0%, rgba(48,34,187,0.6446953781512605) 52%)" }
                        }, [
                          createVNode("h4", { class: "mb-2" }, "لورم ایپسوم متن ساختگی با تولید سادگی"),
                          createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                            createVNode("p", { class: "font-size-14 m-0" }, "لورم ایپسوم متن ساختگی با تولید سادگی لورم ایپسوم متن ساختگی با تولید سادگی"),
                            createVNode(_component_nuxt_link, {
                              to: "/mag",
                              class: "font-size-12 text-white"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" خواندن مطلب "),
                                createVNode(_component_font_icon, {
                                  name: "arrow-up-left-circle",
                                  class: "align-middle",
                                  size: "25",
                                  type: "regular",
                                  color: "#FFF"
                                })
                              ]),
                              _: 1
                            })
                          ])
                        ])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(SwiperSlide), null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="card shadow-sm border-0 rounded-4 h-300-px" style="${ssrRenderStyle({ "background": "url('/images/blog/2.png') center center no-repeat", "background-size": "cover" })}"${_scopeId2}><div class="card-body p-0 d-flex align-items-end"${_scopeId2}><div class="w-100 rounded-4 text-white h-100-px p-3" style="${ssrRenderStyle({ "background": "linear-gradient(180deg, rgba(48,34,187,0) 0%, rgba(48,34,187,0.6446953781512605) 52%)" })}"${_scopeId2}><h4 class="mb-2"${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی</h4><div class="d-flex align-items-center justify-content-between"${_scopeId2}><p class="font-size-14 m-0"${_scopeId2}>لورم ایپسوم متن ساختگی با تولید سادگی لورم ایپسوم متن ساختگی با تولید سادگی</p>`);
                  _push3(ssrRenderComponent(_component_nuxt_link, {
                    to: "/mag",
                    class: "font-size-12 text-white"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` خواندن مطلب `);
                        _push4(ssrRenderComponent(_component_font_icon, {
                          name: "arrow-up-left-circle",
                          class: "align-middle",
                          size: "25",
                          type: "regular",
                          color: "#FFF"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createTextVNode(" خواندن مطلب "),
                          createVNode(_component_font_icon, {
                            name: "arrow-up-left-circle",
                            class: "align-middle",
                            size: "25",
                            type: "regular",
                            color: "#FFF"
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div></div></div></div>`);
                } else {
                  return [
                    createVNode("div", {
                      class: "card shadow-sm border-0 rounded-4 h-300-px",
                      style: { "background": "url('/images/blog/2.png') center center no-repeat", "background-size": "cover" }
                    }, [
                      createVNode("div", { class: "card-body p-0 d-flex align-items-end" }, [
                        createVNode("div", {
                          class: "w-100 rounded-4 text-white h-100-px p-3",
                          style: { "background": "linear-gradient(180deg, rgba(48,34,187,0) 0%, rgba(48,34,187,0.6446953781512605) 52%)" }
                        }, [
                          createVNode("h4", { class: "mb-2" }, "لورم ایپسوم متن ساختگی با تولید سادگی"),
                          createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                            createVNode("p", { class: "font-size-14 m-0" }, "لورم ایپسوم متن ساختگی با تولید سادگی لورم ایپسوم متن ساختگی با تولید سادگی"),
                            createVNode(_component_nuxt_link, {
                              to: "/mag",
                              class: "font-size-12 text-white"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" خواندن مطلب "),
                                createVNode(_component_font_icon, {
                                  name: "arrow-up-left-circle",
                                  class: "align-middle",
                                  size: "25",
                                  type: "regular",
                                  color: "#FFF"
                                })
                              ]),
                              _: 1
                            })
                          ])
                        ])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("div", {
                    class: "card shadow-sm border-0 rounded-4 h-300-px",
                    style: { "background": "url('/images/blog/1.png') center center no-repeat", "background-size": "cover" }
                  }, [
                    createVNode("div", { class: "card-body p-0 d-flex align-items-end" }, [
                      createVNode("div", {
                        class: "w-100 rounded-4 text-white h-100-px p-3",
                        style: { "background": "linear-gradient(180deg, rgba(48,34,187,0) 0%, rgba(48,34,187,0.6446953781512605) 52%)" }
                      }, [
                        createVNode("h4", { class: "mb-2" }, "لورم ایپسوم متن ساختگی با تولید سادگی"),
                        createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                          createVNode("p", { class: "font-size-14 m-0" }, "لورم ایپسوم متن ساختگی با تولید سادگی لورم ایپسوم متن ساختگی با تولید سادگی"),
                          createVNode(_component_nuxt_link, {
                            to: "/mag",
                            class: "font-size-12 text-white"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" خواندن مطلب "),
                              createVNode(_component_font_icon, {
                                name: "arrow-up-left-circle",
                                class: "align-middle",
                                size: "25",
                                type: "regular",
                                color: "#FFF"
                              })
                            ]),
                            _: 1
                          })
                        ])
                      ])
                    ])
                  ])
                ]),
                _: 1
              }),
              createVNode(unref(SwiperSlide), null, {
                default: withCtx(() => [
                  createVNode("div", {
                    class: "card shadow-sm border-0 rounded-4 h-300-px",
                    style: { "background": "url('/images/blog/2.png') center center no-repeat", "background-size": "cover" }
                  }, [
                    createVNode("div", { class: "card-body p-0 d-flex align-items-end" }, [
                      createVNode("div", {
                        class: "w-100 rounded-4 text-white h-100-px p-3",
                        style: { "background": "linear-gradient(180deg, rgba(48,34,187,0) 0%, rgba(48,34,187,0.6446953781512605) 52%)" }
                      }, [
                        createVNode("h4", { class: "mb-2" }, "لورم ایپسوم متن ساختگی با تولید سادگی"),
                        createVNode("div", { class: "d-flex align-items-center justify-content-between" }, [
                          createVNode("p", { class: "font-size-14 m-0" }, "لورم ایپسوم متن ساختگی با تولید سادگی لورم ایپسوم متن ساختگی با تولید سادگی"),
                          createVNode(_component_nuxt_link, {
                            to: "/mag",
                            class: "font-size-12 text-white"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" خواندن مطلب "),
                              createVNode(_component_font_icon, {
                                name: "arrow-up-left-circle",
                                class: "align-middle",
                                size: "25",
                                type: "regular",
                                color: "#FFF"
                              })
                            ]),
                            _: 1
                          })
                        ])
                      ])
                    ])
                  ])
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="col-sm-12 d-flex align-items-center justify-content-start my-3 mt-4">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "angle-right-circle",
        class: "align-middle mx-1",
        size: "50",
        type: "regular",
        color: "#3022BB"
      }, null, _parent));
      _push(ssrRenderComponent(_component_font_icon, {
        name: "angle-left-circle",
        class: "align-middle mx-1",
        size: "50",
        type: "regular",
        color: "#3022BB"
      }, null, _parent));
      _push(`</div></div></div></section><section id="newsletter" class="my-5" style="${ssrRenderStyle({ "background": "url('/images/background/newsletter.png') center center no-repeat", "background-size": "cover" })}"><div class="container py-5"><div class="row"><div class="col-sm-12 my-2"><h1 class="text-white text-center">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ</h1></div><div class="col-sm-12 my-2 mt-4 d-flex align-items-center justify-content-center"><button class="btn btn-primary btn-lg font-size-14 py-3">همین حالا شروع کن</button></div></div></div></section><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-ByuEl3wn.js.map
