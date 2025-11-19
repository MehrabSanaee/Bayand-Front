import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { ref, reactive, computed, unref, useSSRContext } from 'vue';
import { e as useAuthStore } from './server.mjs';
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import _sfc_main$1 from './fileUpload-C2X8rPPg.mjs';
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
import 'ldrs';

const _sfc_main = {
  __name: "step4",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  setup(__props, { emit: __emit }) {
    const showIncomeDocAlert = ref(false);
    const incomeDocReq = ref(true);
    useAuthStore();
    const check = ref(1);
    const uploadModalData = ref("");
    const showModal = ref(false);
    const closeModal = () => {
      showModal.value = false;
    };
    const images = reactive([]);
    const uploadDone = (data) => {
      images[uploadModalData.value] = data;
      closeModal();
    };
    const submitBtn = ref(false);
    const serial = ref("");
    const iconStatus = computed(() => {
      if (serial.value.length === 0) {
        return { name: "pen", color: "gray" };
      } else if (serial.value.length === 16) {
        return { name: "check-circle", color: "#28A745" };
      } else {
        return { name: "times-circle", color: "#DC3545" };
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      _push(`<!--[--><div class="row"><div class="col-sm-5"><div class="row"><div class="col-sm-12 my-2"><div class="row"><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 1) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 1- \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 2 - \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 4) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 3 - \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9 </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 5 }, { "btn-outline-light bg-white": __props.meta.step != 5 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 5) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 4 - \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div></div></div><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0645\u062F\u0627\u0631\u06A9 \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>\u062A\u0635\u0648\u06CC\u0631 \u0631\u0648\u06CC \u0686\u06A9 <span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></span><div>`);
      if (!unref(images)["checkFront"]) {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
        _push(`</span>`);
      } else {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0648\u06CC\u0631\u0627\u06CC\u0634 </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "edit",
          size: "20",
          type: "regular"
        }, null, _parent));
        _push(`</span>`);
      }
      _push(`</div></div></div></div>`);
      if (unref(images)["checkFront"]) {
        _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-3"><img alt="" class="img-fluid"${ssrRenderAttr("src", unref(images)["checkFront"])}></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>\u062A\u0635\u0648\u06CC\u0631 \u067E\u0634\u062A \u0686\u06A9 <span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></span><div>`);
      if (!unref(images)["checkBack"]) {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
        _push(`</span>`);
      } else {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0648\u06CC\u0631\u0627\u06CC\u0634 </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "edit",
          size: "20",
          type: "regular"
        }, null, _parent));
        _push(`</span>`);
      }
      _push(`</div></div></div></div>`);
      if (unref(images)["checkBack"]) {
        _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-3"><img alt="" class="img-fluid"${ssrRenderAttr("src", unref(images)["checkBack"])}></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (unref(incomeDocReq)) {
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "20",
          type: "regular",
          onMouseover: ($event) => showIncomeDocAlert.value = true,
          onMouseleave: ($event) => showIncomeDocAlert.value = false
        }, null, _parent));
        _push(`\u062A\u0635\u0648\u06CC\u0631 \u0645\u0633\u062A\u0646\u062F\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC <span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></span><div>`);
        if (!unref(images)["incomeDoc"]) {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "plus-circle",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        } else {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0648\u06CC\u0631\u0627\u06CC\u0634 </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "edit",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        }
        _push(`</div></div></div>`);
        if (unref(showIncomeDocAlert)) {
          _push(`<div class="alert alert-info border-0 p-2" style="${ssrRenderStyle({ "position": "absolute", "z-index": "999" })}" role="alert"><span class="px-3 font-size-10">\u0627\u06CC\u0646 \u06CC\u06A9 \u062A\u0648\u0636\u06CC\u062D \u0628\u0631\u0627\u06CC \u062A\u0635\u0648\u06CC\u0631 \u0645\u0633\u062A\u0646\u062F\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC \u0627\u0633\u062A.</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(images)["incomeDoc"]) {
          _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-3"><img alt="" class="img-fluid"${ssrRenderAttr("src", unref(images)["incomeDoc"])}></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(incomeDocReq)) {
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>\u062A\u0635\u0648\u06CC\u0631 \u06AF\u0648\u0627\u0647\u06CC \u0627\u0634\u062A\u063A\u0627\u0644 \u0628\u0647 \u06A9\u0627\u0631</span><div>`);
        if (!unref(images)["workCert"]) {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "plus-circle",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        } else {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0648\u06CC\u0631\u0627\u06CC\u0634 </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "edit",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        }
        _push(`</div></div></div></div>`);
        if (unref(images)["workCert"]) {
          _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-3"><img alt="" class="img-fluid"${ssrRenderAttr("src", unref(images)["workCert"])}></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(incomeDocReq)) {
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>\u062A\u0635\u0648\u06CC\u0631 \u0646\u0627\u0645\u0647 \u06A9\u0633\u0631 \u0627\u0632 \u062D\u0642\u0648\u0642</span><div>`);
        if (!unref(images)["deduction"]) {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "plus-circle",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        } else {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> \u0648\u06CC\u0631\u0627\u06CC\u0634 </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "edit",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        }
        _push(`</div></div></div></div>`);
        if (unref(images)["deduction"]) {
          _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-3"><img alt="" class="img-fluid"${ssrRenderAttr("src", unref(images)["deduction"])}></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="col-sm-12 my-2"><div class="form-group"><label for="check-number" class="mb-2">\u0634\u0645\u0627\u0631\u0647 16 \u0631\u0642\u0645\u06CC \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC<span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></label><div class="input-group border border-1 rounded mb-3"><span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: unref(iconStatus).name,
        size: 25,
        type: "regular",
        color: unref(iconStatus).color
      }, null, _parent));
      _push(`</span><input type="number" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" placeholder="\u0634\u0645\u0627\u0631\u0647 16 \u0631\u0642\u0645\u06CC \u0686\u06A9 \u0631\u0627 \u0645\u0637\u0627\u0628\u0642 \u0628\u0627 \u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F." aria-label="Username" aria-describedby="basic-addon1" maxlength="16"${ssrRenderAttr("value", unref(serial))}></div></div></div></div></div></div></div></div></div><div class="col-sm-7"><div class="row"><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u062A\u0648\u0636\u06CC\u062D\u0627\u062A</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#FFC107",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-10">\u062C\u0647\u062A \u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0686\u06A9\u060C \u0631\u0639\u0627\u06CC\u062A \u0645\u0648\u0627\u0631\u062F \u0632\u06CC\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A. \u0647\u0631 \u06AF\u0648\u0646\u0647 \u062A\u063A\u06CC\u06CC\u0631\u060C \u062E\u0637 \u062E\u0648\u0631\u062F\u06AF\u06CC\u060C \u0638\u0647\u0631\u0646\u0648\u06CC\u0633\u06CC \u0648 \u06CC\u0627 \u0645\u062A\u0646 \u0627\u0636\u0627\u0641\u0647 \u0645\u0646\u062C\u0631 \u0628\u0647 \u0639\u062F\u0645 \u062A\u0627\u06CC\u06CC\u062F \u062E\u0648\u0627\u0647\u062F \u0634\u062F \u0648 \u0645\u0648\u0631\u062F \u062A\u0627\u06CC\u06CC\u062F \u062A\u0627\u0645\u06CC\u0646 \u06A9\u0646\u0646\u062F\u0647 \u0642\u0631\u0627\u0631 \u0646\u0645\u06CC \u06AF\u06CC\u0631\u062F.</span></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 p-2" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-10">\u0631\u0648\u06CC \u0634\u0645\u0627\u0631\u0647\u200C\u0647\u0627\u06CC \u0645\u0646\u062F\u0631\u062C \u0628\u0631 \u0639\u06A9\u0633 \u0686\u06A9 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F.</span></div></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="row row-cols-7"><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 1 }, { "bg-light text-dark": unref(check) != 1 }], "rounded d-flex align-items-center justify-content-center number-format"])}">1</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 2 }, { "bg-light text-dark": unref(check) != 2 }], "rounded d-flex align-items-center justify-content-center number-format"])}">2</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 3 }, { "bg-light text-dark": unref(check) != 3 }], "rounded d-flex align-items-center justify-content-center number-format"])}">3</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 4 }, { "bg-light text-dark": unref(check) != 4 }], "rounded d-flex align-items-center justify-content-center number-format"])}">4</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 5 }, { "bg-light text-dark": unref(check) != 5 }], "rounded d-flex align-items-center justify-content-center number-format"])}">5</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 6 }, { "bg-light text-dark": unref(check) != 6 }], "rounded d-flex align-items-center justify-content-center number-format"])}">6</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 7 }, { "bg-light text-dark": unref(check) != 7 }], "rounded d-flex align-items-center justify-content-center number-format"])}">7</div></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 p-2" role="alert"><span class="px-3 font-size-10">`);
      if (unref(check) == 1) {
        _push(`<!--[-->1- \u0634\u0645\u0627\u0631\u0647 16 \u0631\u0642\u0645\u06CC \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0631\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0642\u0633\u0645\u062A \u0645\u06CC\u200C\u062A\u0648\u0627\u0646 \u0645\u0634\u0627\u0647\u062F\u0647 \u06A9\u0631\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 2) {
        _push(`<!--[-->2- \u062F\u0631 \u0627\u06CC\u0646 \u0642\u0633\u0645\u062A \u060C \u062A\u0627\u0631\u06CC\u062E \u0686\u06A9 \u0628\u0647 \u062A\u0627\u0631\u06CC\u062E 1403/01/01 \u0628\u0647 \u0639\u062F\u062F \u0646\u0648\u0634\u062A\u0647 \u0634\u0648\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 3) {
        _push(`<!--[-->3- \u062F\u0631 \u0627\u06CC\u0646 \u0642\u0633\u0645\u062A \u060C \u0645\u0639\u0627\u062F\u0644 \u0627\u0648\u0644 \u0641\u0631\u0648\u0631\u062F\u06CC\u0646 \u06CC\u06A9 \u0647\u0632\u0627\u0631 \u0648 \u0686\u0647\u0627\u0631\u0635\u062F \u0648 \u0633\u0647 \u062B\u0628\u062A \u0634\u0648\u062F. \u0647\u0645\u0686\u0646\u06CC\u0646 \u062F\u0631 \u0647\u06CC\u0686 \u0642\u0633\u0645\u062A\u06CC \u0627\u0632 \u0686\u06A9 ( \u067E\u0634\u062A \u0648 \u0631\u0648 ) \u0628\u0647 \u062C\u0631 \u062A\u0627\u0631\u06CC\u062E \u0645\u0634\u062E\u0635 \u0634\u062F\u0647 \u060C \u062A\u0627\u0631\u06CC\u062E\u06CC \u0631\u0627 \u062B\u0628\u062A \u0646\u06A9\u0646\u06CC\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 4) {
        _push(`<!--[-->4- \u062F\u0631 \u0627\u06CC\u0646 \u0642\u0633\u0645\u062A \u0645\u0628\u0644\u063A \u0686\u06A9 \u0645\u0639\u0627\u062F\u0644 \u06CC\u06A9 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F \u0648 \u0686\u0647\u0627\u0631\u0635\u062F \u0648 \u0647\u0641\u062A\u0627\u062F \u0648 \u0634\u0634 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u0631\u064A\u0627\u0644 \u062F\u0631\u062C \u06AF\u0631\u062F\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 5) {
        _push(`<!--[-->5- \u0686\u06A9 \u0628\u0627\u06CC\u062F \u062F\u0631 \u0648\u062C\u0647 \u0634\u0631\u06A9\u062A \u0628\u0627\u06CC\u0646\u062F \u062F\u0631\u062C \u0634\u0648\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 6) {
        _push(`<!--[-->6- \u0634\u0646\u0627\u0633\u0647 \u0645\u0644\u06CC \u0628\u0627\u06CC\u062F 14010056890 \u062F\u0631\u062C \u0634\u0648\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 7) {
        _push(`<!--[-->7- \u062F\u0631 \u0627\u06CC\u0646 \u0642\u0633\u0645\u062A \u0645\u0628\u0644\u063A \u0686\u06A9 \u0645\u0639\u0627\u062F\u0644 1.476.000.000 \u0631\u064A\u0627\u0644 ( \u0645\u0639\u0627\u062F\u0644 1/2 \u0628\u0631\u0627\u0628\u0631 \u06A9\u0644 \u0645\u0628\u0644\u063A \u062A\u0639\u0647\u062F\u0627\u062A ) \u062F\u0631\u062C \u0634\u0648\u062F.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span></div></div></div></div><div class="col-sm-6"><img${ssrRenderAttr("src", "/images/check/" + unref(check) + ".svg")} class="img-fluid" alt=""></div></div></div></div></div></div></div><div class="col-sm-12 my-2"><button${ssrIncludeBooleanAttr(!unref(submitBtn)) ? " disabled" : ""} class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14">\u0627\u0631\u0633\u0627\u0644</button></div></div></div><div class="col-sm-12 mt-3"><h5>\u0646\u06A9\u0627\u062A \u0642\u0627\u0628\u0644 \u062A\u0648\u062C\u0647 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645 \u0686\u06A9:</h5><ul><li> \u062A\u0646\u0647\u0627 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0646\u0641\u0634 \u0631\u0646\u06AF \u0628\u0647 \u0646\u0627\u0645 \u0634\u062E\u0635 \u0645\u062A\u0642\u0627\u0636\u06CC \u0645\u062C\u0627\u0632 \u0627\u0633\u062A \u0648 \u0686\u06A9 \u0635\u0627\u062F\u0631 \u0634\u062F\u0647 \u0646\u0628\u0627\u06CC\u062F \u0647\u06CC\u0686 \u06AF\u0648\u0646\u0647 \u062E\u0637 \u062E\u0648\u0631\u062F\u06AF\u06CC\u060C \u0645\u062A\u0646 \u0627\u0636\u0627\u0641\u0647 \u0648 \u067E\u0634\u062A \u0646\u0648\u06CC\u0633\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F. </li><li> \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0647\u0645\u0647 \u0628\u0627\u0646\u06A9 \u0647\u0627 \u0642\u0627\u0628\u0644 \u0642\u0628\u0648\u0644 \u0627\u0633\u062A. </li><li> \u0627\u0632 \u0646\u0648\u0634\u062A\u0646 \u062E\u0637 \u0645\u0645\u062A\u062F (-) \u0628\u062C\u0627\u06CC \u0631\u0642\u0645 \u0635\u0641\u0631 (0) \u0648 \u0645\u0639\u0627\u062F\u0644 \u0633\u0627\u0632\u06CC \u0631\u06CC\u0627\u0644 \u0628\u0647 \u062A\u0648\u0645\u0627\u0646 \u062E\u0648\u062F\u062F\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F. </li><li>\u0631\u0642\u0645 \u062F\u0631\u062C \u0634\u062F\u0647 \u062F\u0631 \u0686\u06A9\u060C \u0646\u0634\u0627\u0646 \u062F\u0647\u0646\u062F\u0647 \u0645\u0628\u0644\u063A \u0636\u0645\u0627\u0646\u062A \u0634\u0645\u0627\u0633\u062A \u0648 \u0628\u0647 \u0645\u0639\u0646\u06CC \u0645\u0628\u0644\u063A \u0646\u0647\u0627\u06CC\u06CC \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u06CC\u0633\u062A.</li><li>\u0627\u0632 \u0646\u0648\u0634\u062A\u0646 \u06A9\u0644\u0645\u0647 <b>\u0636\u0645\u0627\u0646\u062A</b> \u0631\u0648 \u06CC\u0627 \u067E\u0634\u062A \u0686\u06A9 \u062E\u0648\u062F\u062F\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F</li><li>\u062A\u0648\u062C\u0647 \u06A9\u0646\u06CC\u062F \u0634\u0645\u0627\u0631\u0647 \u0634\u0639\u0628\u0647 \u0648 \u0634\u0646\u0627\u0633\u0647 \u06F1\u06F6 \u0631\u0642\u0645\u06CC \u0686\u06A9 \u0645\u062E\u062F\u0648\u0634 \u06CC\u0627 \u0646\u0627\u062E\u0648\u0627\u0646\u0627 \u0646\u0634\u062F\u0647 \u0628\u0627\u0634\u062F.</li><li>\u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0631\u06AF\u0632\u0627\u0631\u06CC \u062A\u0635\u0648\u06CC\u0631\u060C \u0686\u06A9 \u0628\u0627\u06CC\u062F \u062F\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0635\u06CC\u0627\u062F \u062B\u0628\u062A \u0634\u0648\u062F.</li></ul></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        showModal: unref(showModal),
        closeModal,
        uploadData: unref(uploadModalData),
        onFilePath: uploadDone
      }, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/steps/step4.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=step4-0rk0hxDz.mjs.map
