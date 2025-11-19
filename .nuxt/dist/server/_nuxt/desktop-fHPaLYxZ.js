import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { _ as __nuxt_component_2, a as __nuxt_component_3 } from "./item-Cez_cpiS.js";
import { u as useRouter, e as useAuthStore } from "../server.mjs";
import { reactive, ref, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from "vue";
import "hookable";
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from "vue/server-renderer";
import _sfc_main$1 from "./fileUpload-CqIz2m_l.js";
import "ufo";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ofetch";
import "#internal/nuxt/paths";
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
import "ldrs";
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
      const alert = (void 0).querySelector(".uploadAlert");
      alert.classList.add("d-none");
      const done = (void 0).querySelector(".uploadDone");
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
      _push(`<span class="px-3 font-size-14">متقاضی محترم لطفا ابتدا نسبت به مشاهده آموزش دریافت وام همچنین مطالعه پرسش های متداول اقدام نموده و در صورت نیاز نسبت به ثبت تیکت اقدام فرمایید</span></div><div class="row"><div class="col-md-5"><div class="row mb-3"><div class="col-sm-6"><button type="button" class="btn bg-warning-subtle w-100 d-block">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#CC9A06",
        name: "video-play",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` آموزش دریافت وام ۱ </button></div><div class="col-sm-6"><button type="button" class="btn bg-warning-subtle w-100 d-block">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#CC9A06",
        name: "video-play",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` آموزش دریافت وام ۲ </button></div></div><div class="d-flex align-items-center justify-content-between mb-3"><h4 class="fw-bold">افزودن تیکت جدید</h4>`);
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
            _push2(` بازگشت به تیکت ها `);
          } else {
            return [
              createVNode(_component_font_icon, {
                name: "angle-right-circle",
                type: "regular",
                color: "#3022BB",
                size: "20"
              }),
              createTextVNode(" بازگشت به تیکت ها ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><form><div class="mb-3"><label for="department" class="form-label fw-bold">انتخاب دپارتمان</label><select class="form-select py-2 border border-1" id="department" required><option selected disabled value="0"> دپارتمان مورد نظر را انتخاب کنید. </option><option value="مالی"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).department) ? ssrLooseContain(unref(formData).department, "مالی") : ssrLooseEqual(unref(formData).department, "مالی")) ? " selected" : ""}>امور مالی</option><option value="پشتیبانی"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).department) ? ssrLooseContain(unref(formData).department, "پشتیبانی") : ssrLooseEqual(unref(formData).department, "پشتیبانی")) ? " selected" : ""}>امور پشتیبانی</option><option value="فنی"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).department) ? ssrLooseContain(unref(formData).department, "فنی") : ssrLooseEqual(unref(formData).department, "فنی")) ? " selected" : ""}>امور فنی</option></select>`);
      if (unref(validationErrors).department) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).department)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="row g-3 mb-3"><div class="col-md-6"><label for="subject" class="form-label fw-bold">موضوع پیام</label><input type="text" class="form-control py-2 border border-1" id="subject" placeholder="موضوع خود را بنویسید." required${ssrRenderAttr("value", unref(formData).subject)}>`);
      if (unref(validationErrors).subject) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).subject)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-6"><label for="priority" class="form-label fw-bold">درجه اهمیت</label><select class="form-select py-2 border border-1" id="priority" required><option selected disabled value="0">درجه اهمیت را انتخاب کنید.</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).priority) ? ssrLooseContain(unref(formData).priority, "3") : ssrLooseEqual(unref(formData).priority, "3")) ? " selected" : ""}>کم</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).priority) ? ssrLooseContain(unref(formData).priority, "2") : ssrLooseEqual(unref(formData).priority, "2")) ? " selected" : ""}>متوسط</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).priority) ? ssrLooseContain(unref(formData).priority, "1") : ssrLooseEqual(unref(formData).priority, "1")) ? " selected" : ""}>زیاد</option></select>`);
      if (unref(validationErrors).priority) {
        _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(validationErrors).priority)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mb-3"><label for="description" class="form-label fw-bold">توضیحات</label><textarea class="form-control py-2 border border-1" id="description" rows="4" placeholder="متن پیام خود را بنویسید." required>${ssrInterpolate(unref(formData).message)}</textarea>`);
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
      _push(`<label for="file-upload" class="form-label">ارسال فایل‌های ضمیمه</label><div class="uploadAlert alert alert-info border-0 d-flex align-items-center p-1" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        class: "",
        name: "info-circle",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-2 font-size-14">محدودیت حجم ارسال : 5 مگابایت</span></div><div class="uploadDone alert alert-success border-0 d-flex align-items-center d-none p-1" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "rgb(0, 80, 33.2)",
        class: "",
        name: "check-circle",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-2 font-size-14">فایل با موفقیت آپلود شد</span></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        showModal: unref(showModal),
        closeModal,
        uploadData: unref(uploadModalData),
        onFilePath: uploadDone
      }, null, _parent));
      _push(`<button type="button" class="btn btn-primary d-block w-100 py-2"> ارسال </button></form></div><div class="col-md-7"><div class="card border border-1 border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h4 class="fw-bold">پرسش های متداول</h4><div class="w-50"><div class="input-group border border-1 border-light rounded mb-3"><input type="search" class="form-control bg-white border-0 py-3" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0" })}" placeholder="عبارت مورد نظر را بنویسید."><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1">`);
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
              title: "هر فرد می تواند درخواست چند اعتبار را داشته باشد؟",
              visible: true
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> در حال حاضر هر فرد می تواند فقط یک اعتبار دریافت نماید. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " در حال حاضر هر فرد می تواند فقط یک اعتبار دریافت نماید. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 1,
              title: "آیا اعتبار دریافتی را می‌توان برای خرید بیشتر از یک کالا یا در فروشگاه های متفاوت استفاده کرد؟",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> شما می توانید اعتبار دریافتی خود را در فروشگاه های مختلف برای هر تعداد محصول یا خدمتی که نیاز دارید استفاده نمایید. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " شما می توانید اعتبار دریافتی خود را در فروشگاه های مختلف برای هر تعداد محصول یا خدمتی که نیاز دارید استفاده نمایید. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 2,
              title: "باز پرداخت اقساط چند ماه می باشد؟",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> اعتبار دریافتی را می توانید به صوت اقساط 12یا 18 ماهه باز پرداخت نماید. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " اعتبار دریافتی را می توانید به صوت اقساط 12یا 18 ماهه باز پرداخت نماید. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 3,
              title: "ضمانت مورد نیاز برای دریافت اعتبار چیست؟",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> برای دریافت اعتبار نیاز به ضامن نبوده و تنها یک برگ چک صیادی کافی می باشد. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " برای دریافت اعتبار نیاز به ضامن نبوده و تنها یک برگ چک صیادی کافی می باشد. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_faq_item, {
              index: 4,
              title: "آیا دریافت اعتبار بدون چک صیادی و یا استفاده از چک صیادی دیگران امکان پذیر می باشد؟",
              visible: false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-3"${_scopeId2}> چک ضمانت جهت دریافت اعتبار می بایست به نام فرد درخواست کننده اعتبار باشد. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-3" }, " چک ضمانت جهت دریافت اعتبار می بایست به نام فرد درخواست کننده اعتبار باشد. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_faq_item, {
                index: 0,
                title: "هر فرد می تواند درخواست چند اعتبار را داشته باشد؟",
                visible: true
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " در حال حاضر هر فرد می تواند فقط یک اعتبار دریافت نماید. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 1,
                title: "آیا اعتبار دریافتی را می‌توان برای خرید بیشتر از یک کالا یا در فروشگاه های متفاوت استفاده کرد؟",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " شما می توانید اعتبار دریافتی خود را در فروشگاه های مختلف برای هر تعداد محصول یا خدمتی که نیاز دارید استفاده نمایید. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 2,
                title: "باز پرداخت اقساط چند ماه می باشد؟",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " اعتبار دریافتی را می توانید به صوت اقساط 12یا 18 ماهه باز پرداخت نماید. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 3,
                title: "ضمانت مورد نیاز برای دریافت اعتبار چیست؟",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " برای دریافت اعتبار نیاز به ضامن نبوده و تنها یک برگ چک صیادی کافی می باشد. ")
                ]),
                _: 1
              }),
              createVNode(_component_faq_item, {
                index: 4,
                title: "آیا دریافت اعتبار بدون چک صیادی و یا استفاده از چک صیادی دیگران امکان پذیر می باشد؟",
                visible: false
              }, {
                default: withCtx(() => [
                  createVNode("p", { class: "py-3" }, " چک ضمانت جهت دریافت اعتبار می بایست به نام فرد درخواست کننده اعتبار باشد. ")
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
      _push(` خیابان شریعتی، خیابان مطهری، پلاک 15، واحد 8 </p><p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">`);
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
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-fHPaLYxZ.js.map
