import { _ as _sfc_main$4 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-Dx3FDll8.mjs';
import _sfc_main$1 from './address-AId4RkVv.mjs';
import _sfc_main$2 from './image-eZFthw-d.mjs';
import _sfc_main$3 from './sana-CqyNn3nP.mjs';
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
import './dropdown-D7c3HLvA.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './provinces-udkn8CnX.mjs';

const _sfc_main = {
  __name: "mobile",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    const props = __props;
    useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const reload = async () => {
      const response = await useFetch("/profile/userData", {
        baseURL: config.public.apiBaseUrl,
        headers: {
          Authorization: `Bearer ${auth.getToken()}`
        }
      }, "$5hpGdDzmet");
      props.data.data = response.data;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$4;
      _push(`<!--[--><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-10 m-auto"><div class="row"><div class="col-sm-12 my-2"><div class="card shadow-sm"><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="row"><div class="col-12 my-2 d-flex align-items-center justify-content-between"><img alt=""${ssrRenderAttr("src", _imports_0)}><div>`);
      if (__props.data.data.user.auth_level == 1) {
        _push(`<span class="badge d-block my-2 bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">\u0627\u062D\u0631\u0627\u0632 \u0633\u0637\u062D \u06CC\u06A9</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.user.auth_level == 2) {
        _push(`<span class="badge d-block my-2 bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">\u0627\u062D\u0631\u0627\u0632 \u0633\u0637\u062D \u062F\u0648</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.user.auth_level == 0) {
        _push(`<span class="badge d-block my-2 bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u062D\u0631\u0627\u0632 \u0633\u0637\u062D \u06CC\u06A9</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.user.auth_level == 1 && __props.data.data.sana_status == 0) {
        _push(`<span class="badge d-block my-2 bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u062D\u0631\u0627\u0632 \u0633\u0637\u062D \u062F\u0648 </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="col-12 my-2"><div class="alert alert-info border-0" role="alert"><p>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "mt-1",
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-14">\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0633\u0637\u062D \u06CC\u06A9 \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 \u067E\u0634\u062A \u0648 \u0631\u0648\u06CC \u06A9\u0627\u0631\u062A \u0645\u0644\u06CC \u0648 \u0627\u0641\u0632\u0648\u062F\u0646 \u0622\u062F\u0631\u0633 \u0645\u062D\u0644 \u0633\u06A9\u0648\u0646\u062A \u0627\u0633\u062A.</span></p><p>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "mt-1",
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-14">\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0633\u0637\u062D \u062F\u0648 \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u0631\u0633\u0627\u0644 \u0641\u0631\u0645 \u062A\u06A9\u0645\u06CC\u0644 \u062B\u0628\u062A \u0646\u0627\u0645 \u0633\u0627\u0645\u0627\u0646\u0647 \u062B\u0646\u0627 \u0627\u0633\u062A.</span></p></div></div></div></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC</span><span class="fw-bold">${ssrInterpolate(__props.data.data.user.fname)} ${ssrInterpolate(__props.data.data.user.lname)}</span></div></div></div><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u0646\u0627\u0645 \u067E\u062F\u0631</span>`);
      if (__props.data.data.user.dad_name) {
        _push(`<span class="fw-bold">${ssrInterpolate(__props.data.data.user.dad_name)}</span>`);
      } else {
        _push(`<span class="fw-bold">--</span>`);
      }
      _push(`</div></div></div><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u06A9\u062F\u0645\u0644\u06CC</span><span class="fw-bold number-format">${ssrInterpolate(__props.data.data.user.national_id)}</span></div></div></div><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u062A\u0627\u0631\u06CC\u062E \u062A\u0648\u0644\u062F</span><span class="fw-bold number-format">${ssrInterpolate(__props.data.data.user.brith_date)}</span></div></div></div><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06CC\u0644</span><div><span class="fw-bold"><span class="number-format">${ssrInterpolate(__props.data.data.user.phone)}</span></span></div></div></div></div><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u0622\u062F\u0631\u0633 \u0645\u062D\u0644 \u0633\u06A9\u0648\u0646\u062A`);
      if (!__props.data.data.address) {
        _push(`<span style="${ssrRenderStyle({ "color": "red", "font-size": "12px" })}"> (\u0633\u0637\u062D 1) </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span><div>`);
      if (__props.data.data.address && __props.data.data.address.status === 0) {
        _push(`<span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F \u06A9\u0627\u0631\u0634\u0646\u0627\u0633</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.address && __props.data.data.address.status === 1) {
        _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">\u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span>`);
      if (!__props.data.data.address) {
        _push(`<span data-bs-target="#addressModal" data-bs-toggle="modal" class="font-size-12"> \u0627\u0641\u0632\u0648\u062F\u0646 \u0622\u062F\u0631\u0633 </span>`);
      } else {
        _push(`<!---->`);
      }
      if (!__props.data.data.address) {
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</span></div></div></div></div><div class="col-sm-6 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u062A\u0635\u0648\u06CC\u0631 \u0631\u0648 \u0648 \u067E\u0634\u062A \u06A9\u0627\u0631\u062A \u0645\u0644\u06CC`);
      if (__props.data.data.card_status == null) {
        _push(`<span style="${ssrRenderStyle({ "color": "red", "font-size": "12px" })}"> (\u0633\u0637\u062D 1) </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span><div>`);
      if (__props.data.data.card_status === 0) {
        _push(`<span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F \u06A9\u0627\u0631\u0634\u0646\u0627\u0633</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.card_status === 1) {
        _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">\u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span>`);
      if (__props.data.data.card_status == null) {
        _push(`<span class="font-size-12" data-bs-target="#imageModal" data-bs-toggle="modal"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.card_status == null) {
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          "data-bs-target": "#imageModal",
          "data-bs-toggle": "modal",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</span></div></div></div></div></div></div><div class="col-sm-6 my-2"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-3"><span>\u0641\u0631\u0645 \u062A\u06A9\u0645\u06CC\u0644 \u062B\u0628\u062A \u0646\u0627\u0645 \u062B\u0646\u0627`);
      if (__props.data.data.sana_status == null) {
        _push(`<span style="${ssrRenderStyle({ "color": "red", "font-size": "12px" })}"> (\u0633\u0637\u062D 2) </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span><div>`);
      if (__props.data.data.sana_status === 0) {
        _push(`<span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F \u06A9\u0627\u0631\u0634\u0646\u0627\u0633</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.sana_status === 1) {
        _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">\u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span>`);
      if (__props.data.data.sana_status == null) {
        _push(`<span class="font-size-12" data-bs-target="#sanaModal" data-bs-toggle="modal"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.data.sana_status == null) {
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          "data-bs-target": "#sanaModal",
          "data-bs-toggle": "modal",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</span></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, { onSend: reload }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { onDone: reload }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, { onDone: reload }, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=mobile-DGv-_ZIA.mjs.map
