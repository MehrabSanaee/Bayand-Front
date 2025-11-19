import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, mergeProps, withCtx, createVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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
  __name: "desktop",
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
    }, "$7NoGnixs6h")), __temp = await __temp, __restore(), __temp);
    const convertToJalali = (date) => {
      return moment(date, "YYYY-MM-DD").format("jYYYY/jMM/jDD");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-12 mb-4"><div class="row d-flex align-items-center justify-content-end"><div class="col-sm-2">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account/ticket/create",
        class: "btn btn-primary btn-lg d-block w-100 font-size-13"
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
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><table class="table"><thead style="${ssrRenderStyle({ "transform": "translateY(-20px)" })}"><tr><th scope="col" class="text-center align-middle bg-light rounded-end">\u0634\u0645\u0627\u0631\u0647 \u062A\u06CC\u06A9\u062A</th><th scope="col" class="text-center align-middle bg-light">\u0639\u0646\u0648\u0627\u0646</th><th scope="col" class="text-center align-middle bg-light">\u062A\u0627\u0631\u06CC\u062E \u0622\u062E\u0631\u06CC\u0646 \u067E\u06CC\u0627\u0645</th><th scope="col" class="text-center align-middle bg-light rounded-start">\u0648\u0636\u0639\u06CC\u062A</th><th scope="col" class="text-center align-middle bg-light rounded-start">\u062C\u0632\u0626\u06CC\u0627\u062A</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(data), (item, index) => {
          _push(`<tr><td class="text-center align-middle py-3">${ssrInterpolate(item.id)}</td><td class="text-center align-middle py-3 number-format">${ssrInterpolate(item.subject)}</td><td class="text-center align-middle py-3 number-format">${ssrInterpolate(convertToJalali(item.created_at))}</td><td class="text-center align-middle">`);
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
          _push(`</td><td class="text-center align-middle py-3">`);
          _push(ssrRenderComponent(_component_nuxt_link, {
            to: { path: "/account/ticket/chat", query: { id: item.id } }
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_font_icon, {
                  name: "eye",
                  type: "regular",
                  color: "#837AD6",
                  size: "25"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_font_icon, {
                    name: "eye",
                    type: "regular",
                    color: "#837AD6",
                    size: "25"
                  })
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><div class="col-sm-12"><div class="row"><div class="col-sm-2 d-flex align-items-center justify-content-between"><label for="number" class="font-size-12 w-200-px">\u062A\u0639\u062F\u0627\u062F \u062F\u0631 \u0635\u0641\u062D\u0647</label><select class="form-select" id="number"><option value="10">10</option><option value="25">25</option><option value="50">50</option><option value="100">100</option></select></div><div class="col-sm-1 d-flex align-items-center justify-content-start"><button class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px d-flex align-items-center justify-content-center mx-1"><i class="fa fa-chevron-right" style="${ssrRenderStyle({ "font-size": "12px" })}"></i></button><button class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px d-flex align-items-center justify-content-center mx-1"><i class="fa fa-chevron-left" style="${ssrRenderStyle({ "font-size": "12px" })}"></i></button></div></div></div></div></div>`);
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>\u0634\u0645\u0627 \u0647\u0646\u0648\u0632 \u062A\u06CC\u06A9\u062A \u062B\u0628\u062A \u0634\u062F\u0647 \u0627\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>\u0627\u0632 \u062F\u06A9\u0645\u0647 \u0628\u0627\u0644\u0627\u06CC \u0635\u0641\u062D\u0647 \u062C\u0647\u062A \u0627\u0641\u0632\u0648\u062F\u0646 \u062A\u06CC\u06A9\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.</p></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/ticket/index/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-DJXaRSvm.mjs.map
