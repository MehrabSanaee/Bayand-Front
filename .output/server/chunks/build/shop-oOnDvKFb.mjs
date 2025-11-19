import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { useSSRContext, ref, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderSlot } from 'vue/server-renderer';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "shop",
  __ssrInlineRender: true,
  props: {
    text: { type: String, default: "\u0646\u0627\u0634\u0646\u0627\u0633" },
    show: { type: Boolean, default: false },
    color: { type: String, default: "#ECEDEF" },
    image: { type: String, default: "/images/shapes/hand-mobile.png" },
    loans: { type: Array, default: () => [] },
    type: { type: String, default: "" }
  },
  setup(__props) {
    const props = __props;
    const show = ref(props.show);
    const randId = ref(0);
    randId.value = Math.random() * 1e3;
    const { $windowSize } = useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        style: `background-color: ${__props.color};`,
        class: "card shadow-sm rounded position-relative"
      }, _attrs))} data-v-3f1f9077><div class="card-body p-0" data-v-3f1f9077><div${ssrRenderAttr("aria-controls", "shop-" + unref(randId))}${ssrRenderAttr("data-bs-target", "#shop-" + unref(randId))} aria-expanded="false" class="${ssrRenderClass([[{ "h-120-px": (_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["sm", "md", "lg", "xl"]) }], "shop d-flex align-items-start justify-content-between"])}" data-bs-toggle="collapse" data-v-3f1f9077><img${ssrRenderAttr("src", "https://admin.bayand.ir/" + __props.image)} alt="" class="rounded-start w-100 h-100" data-v-3f1f9077>`);
      if (__props.type === "offline") {
        _push(`<div class="label" style="${ssrRenderStyle({ "position": "absolute", "left": "5px", "top": "5px", "font-size": "13px", "background": "red", "color": "white", "padding": "0 5px", "border-radius": "20px" })}" data-v-3f1f9077><span data-v-3f1f9077>\u062D\u0636\u0648\u0631\u06CC</span></div>`);
      } else {
        _push(`<div class="label" style="${ssrRenderStyle({ "position": "absolute", "left": "5px", "top": "5px", "font-size": "13px", "background": "blue", "color": "white", "padding": "0 5px", "border-radius": "20px" })}" data-v-3f1f9077><span data-v-3f1f9077>\u0622\u0646\u0644\u0627\u06CC\u0646</span></div>`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<button class="${ssrRenderClass([[{ "bg-primary": unref(show) }, { "border-primary-subtle": !unref(show) }], "btn btn-outline-primary position-absolute text-center text-primary w-30-px h-30-px rounded-circle d-flex align-items-center justify-content-center m-auto left-0-px right-0-px"])}" style="${ssrRenderStyle(!unref(show) ? "top: 95%;background-color:" + __props.color + " !important;" : "top: 97%;")}" data-v-3f1f9077>`);
        if (!unref(show)) {
          _push(`<i class="fa fa-chevron-down" data-v-3f1f9077></i>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(show)) {
          _push(`<i class="fa fa-chevron-up text-white" data-v-3f1f9077></i>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      if ((_c = unref($windowSize)) == null ? undefined : _c.widthCheck(["xs"])) {
        _push(`<button class="${ssrRenderClass([[{ "bg-primary": unref(show) }, { "border-primary-subtle": !unref(show) }], "btn btn-outline-primary position-absolute text-center w-30-px h-30-px rounded-circle d-flex align-items-center justify-content-center m-auto left-0-px right-0-px"])}"${ssrRenderAttr("aria-expanded", unref(show))} style="${ssrRenderStyle(!unref(show) ? "top: 94%;background-color:" + __props.color + " !important;" : "top: 96%")}" data-v-3f1f9077>`);
        if (!unref(show)) {
          _push(ssrRenderComponent(_component_font_icon, {
            class: "",
            color: "#ACA7E4",
            name: "angle-down",
            size: "20",
            type: "regular"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(show)) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#FFF",
            name: "angle-up",
            size: "20",
            style: { "left": "0", "right": "0" },
            type: "regular"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="bg-white py-2 px-3 rounded-bottom" data-v-3f1f9077><span class="fw-bold font-size-22" data-v-3f1f9077>${ssrInterpolate(__props.text)}</span><p class="my-2" data-v-3f1f9077>\u0648\u0627\u0645 \u0647\u0627\u06CC \u0642\u0627\u0628\u0644 \u062A\u062E\u0635\u06CC\u0635:</p><div class="d-flex align-items-center justify-content-start" data-v-3f1f9077>`);
      if (__props.loans.length > 0) {
        _push(ssrRenderComponent(unref(Swiper), {
          "slides-per-view": "2",
          scrollbar: "",
          "space-between": "5"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<!--[-->`);
              ssrRenderList(__props.loans, (loan) => {
                _push2(ssrRenderComponent(unref(SwiperSlide), null, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<h5 class="d-inline-block mx-2" style="${ssrRenderStyle({ "margin-right": "0 !important" })}" data-v-3f1f9077${_scopeId2}><span class="py-2 fw-normal font-size-14 badge bg-info-subtle border-info text-info rounded-pill border-1 border number-format" data-v-3f1f9077${_scopeId2}>${ssrInterpolate(loan.loan.name)}</span></h5>`);
                    } else {
                      return [
                        createVNode("h5", {
                          class: "d-inline-block mx-2",
                          style: { "margin-right": "0 !important" }
                        }, [
                          createVNode("span", { class: "py-2 fw-normal font-size-14 badge bg-info-subtle border-info text-info rounded-pill border-1 border number-format" }, toDisplayString(loan.loan.name), 1)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              return [
                (openBlock(true), createBlock(Fragment, null, renderList(__props.loans, (loan) => {
                  return openBlock(), createBlock(unref(SwiperSlide), null, {
                    default: withCtx(() => [
                      createVNode("h5", {
                        class: "d-inline-block mx-2",
                        style: { "margin-right": "0 !important" }
                      }, [
                        createVNode("span", { class: "py-2 fw-normal font-size-14 badge bg-info-subtle border-info text-info rounded-pill border-1 border number-format" }, toDisplayString(loan.loan.name), 1)
                      ])
                    ]),
                    _: 2
                  }, 1024);
                }), 256))
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<h5 class="d-inline-block mx-2" style="${ssrRenderStyle({ "margin-right": "0 !important" })}" data-v-3f1f9077><span class="py-2 fw-normal font-size-14 badge bg-danger-subtle border-danger text-danger rounded-pill border-1 border number-format" data-v-3f1f9077>\u0648\u0627\u0645 \u0642\u0627\u0628\u0644 \u062A\u062E\u0635\u06CC\u0635\u06CC \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F</span></h5>`);
      }
      _push(`</div><div${ssrRenderAttr("id", "shop-" + unref(randId))} class="${ssrRenderClass([{ "show": unref(show) }, "collapse bg-white p-3 pt-4"])}" data-v-3f1f9077>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3f1f9077"]]);

export { __nuxt_component_1 as _ };
//# sourceMappingURL=shop-oOnDvKFb.mjs.map
