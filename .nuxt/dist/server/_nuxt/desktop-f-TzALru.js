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
      storeName: "",
      agentName: "",
      agentPosition: "",
      contactNumber: "",
      email: "",
      storeField: "",
      storeAddress: "",
      description: ""
    });
    const errors = ref({
      storeName: "",
      agentName: "",
      agentPosition: "",
      contactNumber: "",
      storeField: "",
      description: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container" }, _attrs))} data-v-2d7f28a4><div class="mx-5" data-v-2d7f28a4>`);
      if (showAlert.value) {
        _push(`<div class="${ssrRenderClass([alertClass.value, "alert"])}" role="alert" data-v-2d7f28a4><div class="d-flex align-items-center" data-v-2d7f28a4>`);
        _push(ssrRenderComponent(_component_font_icon, {
          name: alertIcon.value,
          size: "24",
          color: alertIconColor.value
        }, null, _parent));
        _push(`<span class="me-2" data-v-2d7f28a4>${ssrInterpolate(alertMessage.value)}</span></div><button type="button" class="btn-close" data-v-2d7f28a4></button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="row mb-3" data-v-2d7f28a4><div class="col-12 d-flex justify-content-end align-items-center" data-v-2d7f28a4><div class="d-flex align-items-center justify-content-center" data-v-2d7f28a4>`);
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
      _push(`</div></div></div><div class="rounded" style="${ssrRenderStyle({ "border": "1px solid #e3e6ff" })}" data-v-2d7f28a4><div class="bg-info-subtle p-3" data-v-2d7f28a4><h5 class="mb-0 fw-bold" data-v-2d7f28a4>درخواست ثبت فروشگاه</h5></div><form data-v-2d7f28a4><div class="row g-3 mt-1 px-4" data-v-2d7f28a4><div class="col-md-3" data-v-2d7f28a4><label for="storeName" class="form-label" data-v-2d7f28a4>نام فروشگاه *</label><input type="text" id="storeName"${ssrRenderAttr("value", formData.value.storeName)} class="${ssrRenderClass([{ "is-invalid": errors.value.storeName }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.storeName) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.storeName)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-3" data-v-2d7f28a4><label for="agentName" class="form-label" data-v-2d7f28a4>نام نماینده فروشگاه *</label><input type="text" id="agentName"${ssrRenderAttr("value", formData.value.agentName)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentName }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.agentName) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.agentName)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-3" data-v-2d7f28a4><label for="agentPosition" class="form-label" data-v-2d7f28a4>سمت نماینده فروشگاه *</label><input type="text" id="agentPosition"${ssrRenderAttr("value", formData.value.agentPosition)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentPosition }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.agentPosition) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.agentPosition)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-3" data-v-2d7f28a4><label for="contactNumber" class="form-label" data-v-2d7f28a4>شماره تماس نماینده فروشگاه *</label><input type="text" id="contactNumber"${ssrRenderAttr("value", formData.value.contactNumber)} class="${ssrRenderClass([{ "is-invalid": errors.value.contactNumber }, "form-control py-3 border border-1"])}" maxlength="11" placeholder="09123456789" data-v-2d7f28a4>`);
      if (errors.value.contactNumber) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.contactNumber)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="row g-3 mt-1 px-4" data-v-2d7f28a4><div class="col-md-6" data-v-2d7f28a4><label for="email" class="form-label" data-v-2d7f28a4>ایمیل</label><input type="email" class="form-control py-3 border border-1 text-start" id="email" placeholder="LandTech@example.com"${ssrRenderAttr("value", formData.value.email)} data-v-2d7f28a4></div><div class="col-md-6" data-v-2d7f28a4><label for="storeField" class="form-label" data-v-2d7f28a4>حوزه فعالیت فروشگاه *</label><input type="text" id="storeField"${ssrRenderAttr("value", formData.value.storeField)} class="${ssrRenderClass([{ "is-invalid": errors.value.storeField }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.storeField) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.storeField)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="row g-3 mt-1 px-4" data-v-2d7f28a4><div class="col-12" data-v-2d7f28a4><label for="storeAddress" class="form-label" data-v-2d7f28a4>آدرس فروشگاه</label><input type="text" class="form-control py-3 border border-1" id="storeAddress" placeholder="آدرس"${ssrRenderAttr("value", formData.value.storeAddress)} data-v-2d7f28a4></div></div><div class="row g-3 mt-3 px-4" data-v-2d7f28a4><div class="col-12" data-v-2d7f28a4><label for="description" class="form-label" data-v-2d7f28a4>توضیحات *</label><textarea id="description" rows="3" class="${ssrRenderClass([{ "is-invalid": errors.value.description }, "form-control border border-1"])}" data-v-2d7f28a4>${ssrInterpolate(formData.value.description)}</textarea>`);
      if (errors.value.description) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.description)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mt-4 mb-4 px-4" data-v-2d7f28a4><button type="submit" class="btn btn-primary py-2 d-block w-100"${ssrIncludeBooleanAttr(isSubmitting.value) ? " disabled" : ""} data-v-2d7f28a4>${ssrInterpolate(isSubmitting.value ? "در حال ارسال..." : "ثبت درخواست")}</button></div></form></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/create/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2d7f28a4"]]);
export {
  desktop as default
};
//# sourceMappingURL=desktop-f-TzALru.js.map
