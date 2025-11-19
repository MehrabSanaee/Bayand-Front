import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { ref, reactive, computed, unref, useSSRContext } from "vue";
import "hookable";
import { e as useAuthStore, l as useRoute } from "../server.mjs";
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import _sfc_main$1 from "./fileUpload-BO6Udtut.js";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
import "ldrs";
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
    useAuthStore();
    useRoute();
    const incomeDocReq = ref(true);
    const sum = ref();
    const checkDate = ref();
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
      _push(` 1- درخواست </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 2 - اعتبارسنجی </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 4) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 3 - مدارک </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 5 }, { "btn-outline-light bg-white": __props.meta.step != 5 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 5) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 4 - ثبت </button></div></div></div><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">مدارک مورد نیاز</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>تصویر روی چک <span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></span><div>`);
      if (!unref(images)["checkFront"]) {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ارسال تصویر </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
        _push(`</span>`);
      } else {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ویرایش </span>`);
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
      _push(`</div></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>تصویر پشت چک <span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></span><div>`);
      if (!unref(images)["checkBack"]) {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ارسال تصویر </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "align-top me-1",
          color: "#837AD6",
          name: "plus-circle",
          size: "20",
          type: "regular"
        }, null, _parent));
        _push(`</span>`);
      } else {
        _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ویرایش </span>`);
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
        _push(`تصویر مستندات درآمدی <span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></span><div>`);
        if (!unref(images)["incomeDoc"]) {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ارسال تصویر </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "plus-circle",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        } else {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ویرایش </span>`);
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
          _push(`<div class="alert alert-info border-0 p-2" style="${ssrRenderStyle({ "position": "absolute", "z-index": "999" })}" role="alert"><span class="px-3 font-size-10">این یک توضیح برای تصویر مستندات درآمدی است.</span></div>`);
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
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>تصویر گواهی اشتغال به کار</span><div>`);
        if (!unref(images)["workCert"]) {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ارسال تصویر </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "plus-circle",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        } else {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ویرایش </span>`);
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
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12"><div class="card bg-light shadow-sm border-0"><div class="card-body d-flex align-items-center justify-content-between rounded py-2"><span>تصویر نامه کسر از حقوق</span><div>`);
        if (!unref(images)["deduction"]) {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ارسال تصویر </span>`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "align-top me-1",
            color: "#837AD6",
            name: "plus-circle",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(`</span>`);
        } else {
          _push(`<span style="${ssrRenderStyle({ "cursor": "pointer" })}"><span class="font-size-12"> ویرایش </span>`);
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
      _push(`<div class="col-sm-12 my-2"><div class="form-group"><label for="check-number" class="mb-2">شماره 16 رقمی چک صیادی<span class="text-right" style="${ssrRenderStyle({ "color": "red" })}">*</span></label><div class="input-group border border-1 rounded mb-3"><span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: unref(iconStatus).name,
        size: 25,
        type: "regular",
        color: unref(iconStatus).color
      }, null, _parent));
      _push(`</span><input type="number" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" placeholder="شماره 16 رقمی چک را مطابق با توضیحات وارد کنید." aria-label="Username" aria-describedby="basic-addon1" maxlength="16"${ssrRenderAttr("value", unref(serial))}></div></div></div></div></div></div></div></div></div><div class="col-sm-7"><div class="row"><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">توضیحات</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#FFC107",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-10">جهت وارد کردن اطلاعات چک، رعایت موارد زیر الزامی است. هر گونه تغییر، خط خوردگی، ظهرنویسی و یا متن اضافه منجر به عدم تایید خواهد شد و مورد تایید تامین کننده قرار نمی گیرد.</span></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 p-2" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-10">روی شماره‌های مندرج بر عکس چک کلیک کنید تا توضیحات را ببینید.</span></div></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="row row-cols-7"><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 1 }, { "bg-light text-dark": unref(check) != 1 }], "rounded d-flex align-items-center justify-content-center number-format"])}">1</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 2 }, { "bg-light text-dark": unref(check) != 2 }], "rounded d-flex align-items-center justify-content-center number-format"])}">2</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 3 }, { "bg-light text-dark": unref(check) != 3 }], "rounded d-flex align-items-center justify-content-center number-format"])}">3</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 4 }, { "bg-light text-dark": unref(check) != 4 }], "rounded d-flex align-items-center justify-content-center number-format"])}">4</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 5 }, { "bg-light text-dark": unref(check) != 5 }], "rounded d-flex align-items-center justify-content-center number-format"])}">5</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 6 }, { "bg-light text-dark": unref(check) != 6 }], "rounded d-flex align-items-center justify-content-center number-format"])}">6</div></div><div class="col"><div class="${ssrRenderClass([[{ "bg-primary text-white": unref(check) == 7 }, { "bg-light text-dark": unref(check) != 7 }], "rounded d-flex align-items-center justify-content-center number-format"])}">7</div></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 p-2" role="alert"><span class="px-3 font-size-10">`);
      if (unref(check) == 1) {
        _push(`<!--[-->1- شماره 16 رقمی چک صیادی را در این قسمت می‌توان مشاهده کرد.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 2) {
        _push(`<!--[-->2- در این قسمت ، تاریخ چک به تاریخ ${ssrInterpolate(unref(checkDate))} به عدد نوشته شود.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 3) {
        _push(`<!--[-->3- در این قسمت ، معادل حروفی تاریخ ثبت شود. همچنین در هیچ قسمتی از چک ( پشت و رو ) به جر تاریخ مشخص شده ، تاریخی را ثبت نکنید.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 4) {
        _push(`<!--[-->4- در این قسمت مبلغ چک معادل ${ssrInterpolate(_ctx.$helper.numberToWords(unref(sum)))} ريال درج گردد.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 5) {
        _push(`<!--[-->5- چک باید در وجه شرکت سرزمین تجارت آینده سپیدار درج شود.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 6) {
        _push(`<!--[-->6- شناسه ملی باید 14014082414 درج شود.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (unref(check) == 7) {
        _push(`<!--[-->7- در این قسمت مبلغ چک معادل ${ssrInterpolate(_ctx.$helper.getCurrency(unref(sum)))} ريال ( معادل 1/2 برابر کل مبلغ تعهدات ) درج شود.<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span></div></div></div></div><div class="col-sm-6"><img${ssrRenderAttr("src", "/images/check/" + unref(check) + ".svg")} class="img-fluid" alt=""></div></div></div></div></div></div></div><div class="col-sm-12 my-2"><button${ssrIncludeBooleanAttr(!unref(submitBtn)) ? " disabled" : ""} class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14">ارسال</button></div></div></div><div class="col-sm-12 mt-3"><h5>نکات قابل توجه در تنظیم چک:</h5><ul><li> تنها چک صیادی بنفش رنگ به نام شخص متقاضی مجاز است و چک صادر شده نباید هیچ گونه خط خوردگی، متن اضافه و پشت نویسی داشته باشد. </li><li> چک صیادی همه بانک ها قابل قبول است. </li><li> از نوشتن خط ممتد (-) بجای رقم صفر (0) و معادل سازی ریال به تومان خودداری کنید. </li><li>رقم درج شده در چک، نشان دهنده مبلغ ضمانت شماست و به معنی مبلغ نهایی بازپرداخت نیست.</li><li>از نوشتن کلمه <b>ضمانت</b> رو یا پشت چک خودداری کنید</li><li>توجه کنید شماره شعبه و شناسه ۱۶ رقمی چک مخدوش یا ناخوانا نشده باشد.</li><li>پیش از بارگزاری تصویر، چک باید در سامانه صیاد ثبت شود.</li></ul></div></div>`);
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
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=step4-TAMjVnKh.js.map
