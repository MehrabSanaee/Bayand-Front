import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, mergeProps, withCtx, createVNode, unref, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-D7D2gNDn.mjs';
import moment from 'moment-jalaali';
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
    useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/support/tickets", {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": `Bearer ${auth.getToken()}` }
    }, "$WmtD0eCWm5")), __temp = await __temp, __restore(), __temp);
    const convertToJalali = (date) => {
      return moment(date, "YYYY-MM-DD").format("jYYYY/jMM/jDD");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-12 mb-4"><div class="row d-flex align-items-center justify-content-end"><div class="col-sm-2">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account/ticket/create",
        class: "btn btn-primary btn-lg py-3 d-block w-100 font-size-13",
        style: { "line-height": "20px" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>\u062B\u0628\u062A \u062A\u06CC\u06A9\u062A \u062C\u062F\u06CC\u062F</span>`);
            _push2(ssrRenderComponent(_component_font_icon, {
              name: "plus-circle",
              type: "regular",
              color: "#FFF",
              size: "20",
              class: "me-2"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, "\u062B\u0628\u062A \u062A\u06CC\u06A9\u062A \u062C\u062F\u06CC\u062F"),
              createVNode(_component_font_icon, {
                name: "plus-circle",
                type: "regular",
                color: "#FFF",
                size: "20",
                class: "me-2"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
      if (unref(data).length > 0) {
        _push(`<div class="col-sm-12 my-2"><div class="row"><!--[-->`);
        ssrRenderList(unref(data), (item, index) => {
          _push(`<div class="col-12 my-2"><div class="card border border-light border-dashed border-1"><div class="card-body"><div class="row"><div class="col-12 my-2 d-flex align-items-center justify-content-between"><span><span class="mx-1">\u062A\u0627\u0631\u06CC\u062E:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(convertToJalali(item.created_at))}</span></span>`);
          _push(ssrRenderComponent(_component_nuxt_link, {
            to: { path: "/account/ticket/chat", query: { id: item.id } }
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span class="font-size-10 text-primary"${_scopeId}> \u062C\u0632\u0626\u06CC\u0627\u062A <i class="fa fa-chevron-left align-middle font-size-8"${_scopeId}></i></span>`);
              } else {
                return [
                  createVNode("span", { class: "font-size-10 text-primary" }, [
                    createTextVNode(" \u062C\u0632\u0626\u06CC\u0627\u062A "),
                    createVNode("i", { class: "fa fa-chevron-left align-middle font-size-8" })
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div><div class="col-12 my-2"><span class="mx-1">\u0639\u0646\u0648\u0627\u0646:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.subject)}</span></div><div class="col-12 my-2"><span class="mx-1">\u0634\u0646\u0627\u0633\u0647 \u062A\u06CC\u06A9\u062A: </span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.id)}</span></div><div class="col-12 my-2"><span class="mx-1">\u0648\u0636\u0639\u06CC\u062A \u062A\u06CC\u06A9\u062A: </span>`);
          if (item.status == "1") {
            _push(`<span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0627\u0633\u062E</span>`);
          } else {
            _push(`<!---->`);
          }
          if (item.status == "2") {
            _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">\u067E\u0627\u0633\u062E \u062F\u0627\u062F\u0647 \u0634\u062F\u0647</span>`);
          } else {
            _push(`<!---->`);
          }
          if (item.status == "3") {
            _push(`<span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">\u0628\u0633\u062A\u0647 \u0634\u062F\u0647</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div></div></div></div>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>\u0634\u0645\u0627 \u0647\u0646\u0648\u0632 \u062A\u06CC\u06A9\u062A\u06CC \u062B\u0628\u062A \u0646\u06A9\u0631\u062F\u0647\u200C\u0627\u06CC\u062F.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>\u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u062F\u06A9\u0645\u0647 \u062B\u0628\u062A \u062A\u06CC\u06A9\u062A \u062C\u062F\u06CC\u062F \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0642\u062F\u0627\u0645 \u0628\u0647 \u062B\u0628\u062A \u062A\u06CC\u06A9\u062A \u0646\u0645\u0627\u06CC\u06CC\u062F.</p></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/ticket/index/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=mobile-DxCTPnlj.mjs.map
