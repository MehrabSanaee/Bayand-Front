import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as __nuxt_component_2, a as __nuxt_component_3 } from './item-Cez_cpiS.mjs';
import { u as useRouter, e as useAuthStore } from './server.mjs';
import { reactive, ref, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import _sfc_main$1 from './fileUpload-CqIz2m_l.mjs';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
  __name: "desktop",
  __ssrInlineRender: true,
  setup(__props) {
    useRouter();
    useAuthStore();
    const formData = reactive({
      department: 0,
      priority: 0,
      subject: null,
      message: null,
      attachment: null,
      file: null
    });
    const validationErrors = reactive({
      department: "",
      priority: "",
      subject: "",
      message: "",
      attachment: ""
    });
    const uploadModalData = ref("");
    const showModal = ref(false);
    const closeModal = () => {
      showModal.value = false;
    };
    const uploadDone = (data) => {
      formData.file = data;
      closeModal();
      const alert = (undefined).querySelector(".uploadAlert");
      alert.classList.add("d-none");
      const done = (undefined).querySelector(".uploadDone");
      done.classList.remove("d-none");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      const _component_nuxt_link = __nuxt_component_0;
      const _component_faq = __nuxt_component_2;
      const _component_faq_item = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container my-5 p-1" }, _attrs))}><div class="alert alert-info border-0 d-flex text-end align-items-start p-4" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-14">\u0645\u062A\u0642\u0627\u0636\u06CC \u0645\u062D\u062A\u0631\u0645 \u0644\u0637\u0641\u0627 \u0627\u0628\u062A\u062F\u0627 \u0646\u0633\u0628\u062A \u0628\u0647 \u0645\u0634\u0627\u0647\u062F\u0647 \u0622\u0645\u0648\u0632\u0634 \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0627\u0645 \u0647\u0645\u0686\u0646\u06CC\u0646 \u0645\u0637\u0627\u0644\u0639\u0647 \u067E\u0631\u0633\u0634 \u0647\u0627\u06CC \u0645\u062A\u062F\u0627\u0648\u0644 \u0627\u0642\u062F\u0627\u0645 \u0646\u0645\u0648\u062F\u0647 \u0648 \u062F\u0631 \u0635\u0648\u0631\u062A \u0646\u06CC\u0627\u0632 \u0646\u0633\u0628\u062A \u0628\u0647 \u062B\u0628\u062A \u062A\u06CC\u06A9\u062A \u0627\u0642\u062F\u0627\u0645 \u0641\u0631\u0645\u0627\u06CC\u06CC\u062F</span></div><div class="row"><div class="col-md-5"><div class="row mb-3"><div class="col-sm-6"><button type="button" class="btn bg-warning-subtle w-100 d-block">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#CC9A06",
        name: "video-play",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` \u0622\u0645\u0648\u0632\u0634 \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0627\u0645 \u06F1 </button></div><div class="col-sm-6"><button type="button" class="btn bg-warning-subtle w-100 d-block">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#CC9A06",
        name: "video-play",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` \u0622\u0645\u0648\u0632\u0634 \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0627\u0645 \u06F2 </button></div></div><div class="d-flex align-items-center justify-content-between mb-3"><h4 class="fw-bold">\u0627\u0641\u0632\u0648\u062F\u0646 \u062A\u06CC\u06A9\u062A \u062C\u062F\u06CC\u062F</h4>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account/ticket",
        class: "text-primary fw-bold fs-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_font_icon, {
              name: "angle-right-circle",
              type: "regular",
              color: "#3022BB",
              size: "20"
            }, null, _parent2, _scopeId));
            _push2(` \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062A\u06CC\u06A9\u062A \u0647\u0627 `);
          } else {
            return [
              createVNode(_component_font_icon, {
                name: "angle-right-circle",
                type: "regular",
                color: "#3022BB",
                size: "20"
              }),
              createTextVNode(" \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062A\u06CC\u06A9\u062A \u0647\u0627 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><form><div class="mb-3"><label for="department" class="form-label fw-bold">\u0627\u0646\u062A\u062E\u0627\u0628 \u062F\u067E\u0627\u0631\u062A\u0645\u0627\u0646</label><select class="form-select py-2 border border-1" id="department" required><option selected disabled value="0"> \u062F\u067E\u0627\u0631\u062A\u0645\u0627\u0646 \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F. </option><option value="\u0645\u0627\u0644\u06CC"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).department) ? ssrLooseContain(unref(formData).department, "\u0645\u0627\u0644\u06CC") : ssrLooseEqual(unref(formData).department, "\u0645\u0627\u0644\u06CC")) ? " selected" : ""}>\u0627\u0645\u0648\u0631 \u0645\u0627\u0644\u06CC</option><option value="\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).department) ? ssrLooseContain(unref(formData).department, "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC") : ssrLooseEqual(unref(formData).department, "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC")) ? " selected" : ""}>\u0627\u0645\u0648\u0631 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC</option><option value="\u0641\u0646\u06CC"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).department) ? ssrLooseContain(unref(formData).department, "\u0641\u0646\u06CC") : ssrLooseEqual(unref(formData).department, "\u0641\u0646\u06CC")) ? " selected" : ""}>\u0627\u0645\u0648\u0631 \u0641\u0646\u06CC</option></select>`);
      if (unref(validationErrors).department) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).department)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="row g-3 mb-3"><div class="col-md-6"><label for="subject" class="form-label fw-bold">\u0645\u0648\u0636\u0648\u0639 \u067E\u06CC\u0627\u0645</label><input type="text" class="form-control py-2 border border-1" id="subject" placeholder="\u0645\u0648\u0636\u0648\u0639 \u062E\u0648\u062F \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F." required${ssrRenderAttr("value", unref(formData).subject)}>`);
      if (unref(validationErrors).subject) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).subject)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-6"><label for="priority" class="form-label fw-bold">\u062F\u0631\u062C\u0647 \u0627\u0647\u0645\u06CC\u062A</label><select class="form-select py-2 border border-1" id="priority" required><option selected disabled value="0">\u062F\u0631\u062C\u0647 \u0627\u0647\u0645\u06CC\u062A \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).priority) ? ssrLooseContain(unref(formData).priority, "3") : ssrLooseEqual(unref(formData).priority, "3")) ? " selected" : ""}>\u06A9\u0645</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).priority) ? ssrLooseContain(unref(formData).priority, "2") : ssrLooseEqual(unref(formData).priority, "2")) ? " selected" : ""}>\u0645\u062A\u0648\u0633\u0637</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).priority) ? ssrLooseContain(unref(formData).priority, "1") : ssrLooseEqual(unref(formData).priority, "1")) ? " selected" : ""}>\u0632\u06CC\u0627\u062F</option></select>`);
      if (unref(validationErrors).priority) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).priority)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mb-3"><label for="description" class="form-label fw-bold">\u062A\u0648\u0636\u06CC\u062D\u0627\u062A</label><textarea class="form-control py-2 border border-1" id="description" rows="4" placeholder="\u0645\u062A\u0646 \u067E\u06CC\u0627\u0645 \u062E\u0648\u062F \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F." required>${ssrInterpolate(unref(formData).message)}</textarea>`);
      if (unref(validationErrors).message) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).message)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="d-flex align-items-center justify-content-between mb-3">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#3022BB",
        name: "paperclip",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`<label for="file-upload" class="form-label">\u0627\u0631\u0633\u0627\u0644 \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u0636\u0645\u06CC\u0645\u0647</label><div class="uploadAlert alert alert-info border-0 d-flex align-items-center p-1" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        class: "",
        name: "info-circle",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-2 font-size-14">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062D\u062C\u0645 \u0627\u0631\u0633\u0627\u0644 : 5 \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A</span></div><div class="uploadDone alert alert-success border-0 d-flex align-items-center d-none p-1" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "rgb(0, 80, 33.2)",
        class: "",
        name: "check-circle",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-2 font-size-14">\u0641\u0627\u06CC\u0644 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0622\u067E\u0644\u0648\u062F \u0634\u062F</span></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        showModal: unref(showModal),
        closeModal,
        uploadData: unref(uploadModalData),
        onFilePath: uploadDone
      }, null, _parent));
      _push(`<button type="button" class="btn btn-primary d-block w-100 py-2"> \u0627\u0631\u0633\u0627\u0644 </button></form></div><div class="col-md-7"><div class="card border border-1 border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h4 class="fw-bold">\u067E\u0631\u0633\u0634 \u0647\u0627\u06CC \u0645\u062A\u062F\u0627\u0648\u0644</h4><div class="w-50"><div class="input-group border border-1 border-light rounded mb-3"><input type="search" class="form-control bg-white border-0 py-3" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0" })}" placeholder="\u0639\u0628\u0627\u0631\u062A \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F."><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#222",
        class: "",
        name: "search",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`</span></div></div></div><div class="card-body">`);
      _push(ssrRenderComponent(_component_faq, { name: "faq" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 0,
              title: "\u0647\u0631 \u0641\u0631\u062F \u0645\u06CC \u062A\u0648\u0627\u0646\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0686\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u0631\u0627 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F\u061F",
              visible: true
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> \u062F\u0631 \u062D\u0627\u0644 \u062D\u0627\u0636\u0631 \u0647\u0631 \u0641\u0631\u062F \u0645\u06CC \u062A\u0648\u0627\u0646\u062F \u0641\u0642\u0637 \u06CC\u06A9 \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0645\u0627\u06CC\u062F. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " \u062F\u0631 \u062D\u0627\u0644 \u062D\u0627\u0636\u0631 \u0647\u0631 \u0641\u0631\u062F \u0645\u06CC \u062A\u0648\u0627\u0646\u062F \u0641\u0642\u0637 \u06CC\u06A9 \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0645\u0627\u06CC\u062F. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 1,
              title: "\u0622\u06CC\u0627 \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0631\u0627 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646 \u0628\u0631\u0627\u06CC \u062E\u0631\u06CC\u062F \u0628\u06CC\u0634\u062A\u0631 \u0627\u0632 \u06CC\u06A9 \u06A9\u0627\u0644\u0627 \u06CC\u0627 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0645\u062A\u0641\u0627\u0648\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0631\u062F\u061F",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> \u0634\u0645\u0627 \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u062E\u0648\u062F \u0631\u0627 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0645\u062E\u062A\u0644\u0641 \u0628\u0631\u0627\u06CC \u0647\u0631 \u062A\u0639\u062F\u0627\u062F \u0645\u062D\u0635\u0648\u0644 \u06CC\u0627 \u062E\u062F\u0645\u062A\u06CC \u06A9\u0647 \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u06CC\u062F \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0646\u0645\u0627\u06CC\u06CC\u062F. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " \u0634\u0645\u0627 \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u062E\u0648\u062F \u0631\u0627 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0645\u062E\u062A\u0644\u0641 \u0628\u0631\u0627\u06CC \u0647\u0631 \u062A\u0639\u062F\u0627\u062F \u0645\u062D\u0635\u0648\u0644 \u06CC\u0627 \u062E\u062F\u0645\u062A\u06CC \u06A9\u0647 \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u06CC\u062F \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0646\u0645\u0627\u06CC\u06CC\u062F. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 2,
              title: "\u0628\u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0642\u0633\u0627\u0637 \u0686\u0646\u062F \u0645\u0627\u0647 \u0645\u06CC \u0628\u0627\u0634\u062F\u061F",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0631\u0627 \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0628\u0647 \u0635\u0648\u062A \u0627\u0642\u0633\u0627\u0637 12\u06CC\u0627 18 \u0645\u0627\u0647\u0647 \u0628\u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0645\u0627\u06CC\u062F. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0631\u0627 \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0628\u0647 \u0635\u0648\u062A \u0627\u0642\u0633\u0627\u0637 12\u06CC\u0627 18 \u0645\u0627\u0647\u0647 \u0628\u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0645\u0627\u06CC\u062F. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 3,
              title: "\u0636\u0645\u0627\u0646\u062A \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632 \u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0686\u06CC\u0633\u062A\u061F",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> \u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0636\u0627\u0645\u0646 \u0646\u0628\u0648\u062F\u0647 \u0648 \u062A\u0646\u0647\u0627 \u06CC\u06A9 \u0628\u0631\u06AF \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u06A9\u0627\u0641\u06CC \u0645\u06CC \u0628\u0627\u0634\u062F. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " \u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0636\u0627\u0645\u0646 \u0646\u0628\u0648\u062F\u0647 \u0648 \u062A\u0646\u0647\u0627 \u06CC\u06A9 \u0628\u0631\u06AF \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u06A9\u0627\u0641\u06CC \u0645\u06CC \u0628\u0627\u0634\u062F. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 4,
              title: "\u0622\u06CC\u0627 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u062F\u0648\u0646 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0648 \u06CC\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u062F\u06CC\u06AF\u0631\u0627\u0646 \u0627\u0645\u06A9\u0627\u0646 \u067E\u0630\u06CC\u0631 \u0645\u06CC \u0628\u0627\u0634\u062F\u061F",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> \u0686\u06A9 \u0636\u0645\u0627\u0646\u062A \u062C\u0647\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0645\u06CC \u0628\u0627\u06CC\u0633\u062A \u0628\u0647 \u0646\u0627\u0645 \u0641\u0631\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06A9\u0646\u0646\u062F\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0634\u062F. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " \u0686\u06A9 \u0636\u0645\u0627\u0646\u062A \u062C\u0647\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0645\u06CC \u0628\u0627\u06CC\u0633\u062A \u0628\u0647 \u0646\u0627\u0645 \u0641\u0631\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06A9\u0646\u0646\u062F\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0634\u062F. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_faq_item, {
                index: 0,
                title: "\u0647\u0631 \u0641\u0631\u062F \u0645\u06CC \u062A\u0648\u0627\u0646\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0686\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u0631\u0627 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F\u061F",
                visible: true
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " \u062F\u0631 \u062D\u0627\u0644 \u062D\u0627\u0636\u0631 \u0647\u0631 \u0641\u0631\u062F \u0645\u06CC \u062A\u0648\u0627\u0646\u062F \u0641\u0642\u0637 \u06CC\u06A9 \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u0645\u0627\u06CC\u062F. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 1,
                title: "\u0622\u06CC\u0627 \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0631\u0627 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646 \u0628\u0631\u0627\u06CC \u062E\u0631\u06CC\u062F \u0628\u06CC\u0634\u062A\u0631 \u0627\u0632 \u06CC\u06A9 \u06A9\u0627\u0644\u0627 \u06CC\u0627 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0645\u062A\u0641\u0627\u0648\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0631\u062F\u061F",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " \u0634\u0645\u0627 \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u062E\u0648\u062F \u0631\u0627 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627\u06CC \u0645\u062E\u062A\u0644\u0641 \u0628\u0631\u0627\u06CC \u0647\u0631 \u062A\u0639\u062F\u0627\u062F \u0645\u062D\u0635\u0648\u0644 \u06CC\u0627 \u062E\u062F\u0645\u062A\u06CC \u06A9\u0647 \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u06CC\u062F \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0646\u0645\u0627\u06CC\u06CC\u062F. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 2,
                title: "\u0628\u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0642\u0633\u0627\u0637 \u0686\u0646\u062F \u0645\u0627\u0647 \u0645\u06CC \u0628\u0627\u0634\u062F\u061F",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u0631\u0627 \u0645\u06CC \u062A\u0648\u0627\u0646\u06CC\u062F \u0628\u0647 \u0635\u0648\u062A \u0627\u0642\u0633\u0627\u0637 12\u06CC\u0627 18 \u0645\u0627\u0647\u0647 \u0628\u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0645\u0627\u06CC\u062F. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 3,
                title: "\u0636\u0645\u0627\u0646\u062A \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632 \u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0686\u06CC\u0633\u062A\u061F",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " \u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0636\u0627\u0645\u0646 \u0646\u0628\u0648\u062F\u0647 \u0648 \u062A\u0646\u0647\u0627 \u06CC\u06A9 \u0628\u0631\u06AF \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u06A9\u0627\u0641\u06CC \u0645\u06CC \u0628\u0627\u0634\u062F. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 4,
                title: "\u0622\u06CC\u0627 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u062F\u0648\u0646 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0648 \u06CC\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u062F\u06CC\u06AF\u0631\u0627\u0646 \u0627\u0645\u06A9\u0627\u0646 \u067E\u0630\u06CC\u0631 \u0645\u06CC \u0628\u0627\u0634\u062F\u061F",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " \u0686\u06A9 \u0636\u0645\u0627\u0646\u062A \u062C\u0647\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0645\u06CC \u0628\u0627\u06CC\u0633\u062A \u0628\u0647 \u0646\u0627\u0645 \u0641\u0631\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06A9\u0646\u0646\u062F\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0627\u0634\u062F. ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><footer class="mt-5 p-3 rounded d-flex align-items-center justify-content-center" style="${ssrRenderStyle({ "background": "rgb(215 211 241)" })}"><div class="d-flex align-items-center justify-content-around gap-3"><p class="m-0 d-flex align-items-center px-3 font-size-12">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "envelope",
        type: "regular",
        size: "25",
        class: "align-middle ms-1",
        color: "#837AD6"
      }, null, _parent));
      _push(` bayand.info@gmail.com </p><p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "phone",
        type: "regular",
        size: "25",
        class: "align-middle ms-1",
        color: "#837AD6"
      }, null, _parent));
      _push(`021-88442779 </p><p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "location-pin",
        type: "regular",
        size: "25",
        class: "align-middle ms-1",
        color: "#837AD6"
      }, null, _parent));
      _push(` \u062E\u06CC\u0627\u0628\u0627\u0646 \u0634\u0631\u06CC\u0639\u062A\u06CC\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0645\u0637\u0647\u0631\u06CC\u060C \u067E\u0644\u0627\u06A9 15\u060C \u0648\u0627\u062D\u062F 8 </p><p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "instagram",
        type: "regular",
        size: "25",
        class: "align-middle ms-1",
        color: "#837AD6"
      }, null, _parent));
      _push(` bayand.ir </p></div></footer></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/ticket/create/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-fHPaLYxZ.mjs.map
