import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { e as useAuthStore } from "../server.mjs";
import { ref, computed, mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import "hookable";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { useRouter } from "vue-router";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ufo";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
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
  props: {
    data: Object
  },
  setup(__props) {
    useAuthStore();
    useRouter();
    const isSubmitting = ref(false);
    const showAlert = ref(false);
    const alertMessage = ref("");
    const alertType = ref("");
    const alertClass = computed(() => ({
      "alert-success": alertType.value === "success",
      "alert-danger": alertType.value === "danger",
      "d-flex justify-content-between align-items-center": true
    }));
    const alertIcon = computed(
      () => alertType.value === "success" ? "check-circle" : "times-circle"
    );
    const alertIconColor = computed(
      () => alertType.value === "success" ? "#28a745" : "#dc3545"
    );
    const formData = ref({
      orgName: "",
      agentName: "",
      agentPosition: "",
      agentContact: "",
      email: "",
      orgContact: "",
      description: ""
    });
    const errors = ref({
      orgName: "",
      agentName: "",
      agentPosition: "",
      agentContact: "",
      description: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row d-flex align-items-center justify-content-center" }, _attrs))} data-v-efa1e81e><div class="col-12" data-v-efa1e81e>`);
      if (showAlert.value) {
        _push(`<div class="${ssrRenderClass([alertClass.value, "alert"])}" role="alert" data-v-efa1e81e><div class="d-flex align-items-center" data-v-efa1e81e>`);
        _push(ssrRenderComponent(_component_font_icon, {
          name: alertIcon.value,
          size: "24",
          color: alertIconColor.value
        }, null, _parent));
        _push(`<span class="me-2" data-v-efa1e81e>${ssrInterpolate(alertMessage.value)}</span></div><button type="button" class="btn-close" data-v-efa1e81e></button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="row mb-3" data-v-efa1e81e><div class="col-12 d-flex justify-content-end align-items-center" data-v-efa1e81e><div class="d-flex align-items-center justify-content-center" data-v-efa1e81e>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account",
        class: "text-primary fs-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_font_icon, {
              color: "#3022BB",
              name: "angle-right-circle",
              size: "20",
              type: "regular"
            }, null, _parent2, _scopeId));
            _push2(` بازگشت به خانه`);
          } else {
            return [
              createVNode(_component_font_icon, {
                color: "#3022BB",
                name: "angle-right-circle",
                size: "20",
                type: "regular"
              }),
              createTextVNode(" بازگشت به خانه")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="rounded" style="${ssrRenderStyle({ "border": "1px solid #e3e6ff" })}" data-v-efa1e81e><div class="form-header p-3" style="${ssrRenderStyle({ "background-color": "#e0e0ff" })}" data-v-efa1e81e><h5 class="mb-0 fw-bold" data-v-efa1e81e>دریافت اعتبار سازمانی</h5></div><form data-v-efa1e81e><div class="row g-3 mt-1 px-4" data-v-efa1e81e><div class="col-md-6" data-v-efa1e81e><label for="orgName" class="form-label" data-v-efa1e81e>نام سازمان*</label><input type="text" id="orgName"${ssrRenderAttr("value", formData.value.orgName)} class="${ssrRenderClass([{ "is-invalid": errors.value.orgName }, "form-control py-3 border border-1"])}" data-v-efa1e81e>`);
      if (errors.value.orgName) {
        _push(`<div class="invalid-feedback" data-v-efa1e81e>${ssrInterpolate(errors.value.orgName)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-6" data-v-efa1e81e><label for="agentName" class="form-label" data-v-efa1e81e>نام نماینده سازمان*</label><input type="text" id="agentName"${ssrRenderAttr("value", formData.value.agentName)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentName }, "form-control py-3 border border-1"])}" data-v-efa1e81e>`);
      if (errors.value.agentName) {
        _push(`<div class="invalid-feedback" data-v-efa1e81e>${ssrInterpolate(errors.value.agentName)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="row g-3 mt-1 px-4" data-v-efa1e81e><div class="col-md-6" data-v-efa1e81e><label for="agentPosition" class="form-label" data-v-efa1e81e>سمت نماینده سازمان*</label><input type="text" id="agentPosition"${ssrRenderAttr("value", formData.value.agentPosition)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentPosition }, "form-control py-3 border border-1"])}" data-v-efa1e81e>`);
      if (errors.value.agentPosition) {
        _push(`<div class="invalid-feedback" data-v-efa1e81e>${ssrInterpolate(errors.value.agentPosition)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-6" data-v-efa1e81e><label for="agentContact" class="form-label" data-v-efa1e81e>شماره تماس نماینده سازمان*</label><input type="text" id="agentContact"${ssrRenderAttr("value", formData.value.agentContact)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentContact }, "form-control py-3 border border-1"])}" maxlength="11" placeholder="09123456789" data-v-efa1e81e>`);
      if (errors.value.agentContact) {
        _push(`<div class="invalid-feedback" data-v-efa1e81e>${ssrInterpolate(errors.value.agentContact)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="row g-3 mt-1 px-4" data-v-efa1e81e><div class="col-md-6" data-v-efa1e81e><label for="email" class="form-label" data-v-efa1e81e>ایمیل</label><input type="email" class="form-control py-3 border border-1 text-center" id="email" placeholder="LandTech@example.com"${ssrRenderAttr("value", formData.value.email)} data-v-efa1e81e></div><div class="col-md-6" data-v-efa1e81e><label for="orgContact" class="form-label" data-v-efa1e81e>شماره تماس سازمان</label><input type="text" class="form-control py-3 border border-1" id="orgContact"${ssrRenderAttr("value", formData.value.orgContact)} data-v-efa1e81e></div></div><div class="row g-3 mt-2 px-4" data-v-efa1e81e><div class="col-12" data-v-efa1e81e><label for="description" class="form-label" data-v-efa1e81e>توضیحات*</label><textarea id="description" rows="3" class="${ssrRenderClass([{ "is-invalid": errors.value.description }, "form-control py-3 border border-1"])}" data-v-efa1e81e>${ssrInterpolate(formData.value.description)}</textarea>`);
      if (errors.value.description) {
        _push(`<div class="invalid-feedback" data-v-efa1e81e>${ssrInterpolate(errors.value.description)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mt-3 mb-3 px-4" data-v-efa1e81e><button type="submit" class="btn btn-primary d-block py-2 w-100"${ssrIncludeBooleanAttr(isSubmitting.value) ? " disabled" : ""} data-v-efa1e81e>${ssrInterpolate(isSubmitting.value ? "در حال ارسال..." : "ثبت درخواست")}</button></div></form></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/credit/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-efa1e81e"]]);
export {
  desktop as default
};
//# sourceMappingURL=desktop-CzsVFDI-.js.map
