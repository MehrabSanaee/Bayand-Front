import { _ as __nuxt_component_0 } from './dropdown-D7c3HLvA.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { reactive, resolveComponent, mergeProps, unref, useSSRContext } from 'vue';
import { b as useNuxtApp, u as useRouter } from './server.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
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
  setup(__props) {
    const meta = reactive({
      filter: "all",
      date: {
        from: "",
        to: ""
      }
    });
    const { $helper } = useNuxtApp();
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_form_dropdown = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      const _component_date_picker = resolveComponent("date-picker");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}>`);
      if (__props.data.items.length > 0) {
        _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-12 mb-5"><div class="row"><div class="col-sm-3 offset-1 d-flex align-items-center justify-content-end"><label class="font-size-14 fw-bold w-100-px" for="number">\u0641\u06CC\u0644\u062A\u0631 \u0648\u0627\u0645:</label>`);
        _push(ssrRenderComponent(_component_form_dropdown, {
          modelValue: unref(meta).filter,
          "onUpdate:modelValue": ($event) => unref(meta).filter = $event,
          items: [{ title: "\u0647\u0645\u0647", value: "all" }, { title: "\u0627\u0639\u062A\u0628\u0627\u0631 \u0647\u0627", value: "1" }, { title: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0645\u0644\u062A 2", value: "2" }, { title: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0645\u0644\u062A 3", value: "3" }],
          label: "\u0641\u06CC\u0644\u062A\u0631 \u0648\u0627\u0645",
          size: "sm",
          style: { "width": "250px" }
        }, null, _parent));
        _push(`</div><div class="col-sm-4 d-flex align-items-center justify-content-start"><label class="font-size-14 fw-bold w-100-px" for="number">\u0646\u0648\u0639 \u062A\u0631\u0627\u06A9\u0646\u0634:</label><div class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-1",
          color: "#3022BB",
          name: "check-circle",
          size: "25",
          type: "filled"
        }, null, _parent));
        _push(`<span class="mx-1">\u0648\u0627\u0631\u06CC\u0632</span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-1",
          color: "#837AD6",
          name: "times-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-1",
          color: "#3022BB",
          name: "check-circle",
          size: "25",
          type: "filled"
        }, null, _parent));
        _push(`<span class="mx-1">\u0648\u0627\u0631\u06CC\u0632</span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-1",
          color: "#837AD6",
          name: "times-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`</div></div><div class="col-sm-4 d-flex align-items-center justify-content-end"><span class="font-size-14">\u0627\u0646\u062A\u062E\u0627\u0628 \u062A\u0627\u0631\u06CC\u062E \u0627\u0632:</span><div class="input-group border border-1 rounded mx-2 w-200-px" style="${ssrRenderStyle({ "padding": "2px" })}"><span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#DDD",
          name: "calendar",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`</span><input id="date-from"${ssrRenderAttr("value", unref(meta).date.from)} class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">`);
        _push(ssrRenderComponent(_component_date_picker, {
          modelValue: unref(meta).date.from,
          "onUpdate:modelValue": ($event) => unref(meta).date.from = $event,
          "display-format": "jYYYY/jMM/jDD",
          "custom-input": "#date-from",
          color: "#3022BB"
        }, null, _parent));
        _push(`</div><span>\u062A\u0627</span><div class="input-group border border-1 rounded mx-2 w-200-px" style="${ssrRenderStyle({ "padding": "2px" })}"><span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#DDD",
          name: "calendar",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`</span><input id="date-to"${ssrRenderAttr("value", unref(meta).date.to)} class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">`);
        _push(ssrRenderComponent(_component_date_picker, {
          modelValue: unref(meta).date.to,
          "onUpdate:modelValue": ($event) => unref(meta).date.to = $event,
          "display-format": "jYYYY/jMM/jDD",
          "custom-input": "#date-to",
          color: "#3022BB"
        }, null, _parent));
        _push(`</div></div></div></div><div class="col-sm-12"><table class="table"><thead style="${ssrRenderStyle({ "transform": "translateY(-20px)" })}"><tr><th class="text-center align-middle bg-light rounded-end" scope="col">\u0634\u0645\u0627\u0631\u0647 \u062A\u0631\u0627\u06A9\u0646\u0634</th><th class="text-center align-middle bg-light" scope="col">\u0646\u0627\u0645 \u0648\u0627\u0645</th><th class="text-center align-middle bg-light" scope="col">\u062A\u0627\u0631\u06CC\u062E</th><th class="text-center align-middle bg-light" scope="col">\u0645\u0628\u0644\u063A (\u0631\u06CC\u0627\u0644)</th><th class="text-center align-middle bg-light" scope="col">\u0646\u0648\u0639 \u062A\u0631\u0627\u06A9\u0646\u0634</th><th class="text-center align-middle bg-light" scope="col">\u0648\u0636\u0639\u06CC\u062A</th><th class="text-center align-middle bg-light" scope="col">\u0634\u0646\u0627\u0633\u0647 \u067E\u0631\u062F\u0627\u062E\u062A \u0628\u0627\u0646\u06A9\u06CC</th><th class="text-center align-middle bg-light rounded-start" scope="col">\u0634\u0631\u062D</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(__props.data.items, (item, index) => {
          _push(`<tr><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.code)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.name)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3 number-format"])}">${ssrInterpolate(item.date)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(unref($helper).getCurrency(item.price))}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}"><span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">${ssrInterpolate(item.type.title)}</span></td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}">`);
          if (item.status.slug == "success") {
            _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">${ssrInterpolate(item.status.title)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (item.status.slug == "error") {
            _push(`<span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">${ssrInterpolate(item.status.title)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.ref)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === __props.data.items.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.description)}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-2 d-flex align-items-center justify-content-between"><label class="font-size-12 w-200-px" for="number">\u062A\u0639\u062F\u0627\u062F \u062F\u0631 \u0635\u0641\u062D\u0647</label><select id="number" class="form-select"><option value="10">10</option><option value="25">25</option><option value="50">50</option><option value="100">100</option></select></div><div class="col-sm-1 d-flex align-items-center justify-content-start"><button class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px d-flex align-items-center justify-content-center mx-1"><i class="fa fa-chevron-right" style="${ssrRenderStyle({ "font-size": "12px" })}"></i></button><button class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px d-flex align-items-center justify-content-center mx-1"><i class="fa fa-chevron-left" style="${ssrRenderStyle({ "font-size": "12px" })}"></i></button></div></div></div></div></div>`);
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>\u062A\u0631\u0627\u06A9\u0646\u0634\u06CC \u0628\u0631\u0627\u06CC \u0634\u0645\u0627 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.</h4></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/transaction/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-DneHR7TS.mjs.map
