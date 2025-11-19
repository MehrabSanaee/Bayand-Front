import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { ref, withAsyncContext, computed, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderStyle, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./virtual_public-D7D2gNDn.js";
import _sfc_main$1 from "./detail-Dxyi6fGj.js";
import moment from "moment-jalaali";
import "ufo";
import "hookable";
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
const _sfc_main = {
  __name: "mobile",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { $helper } = useNuxtApp();
    useRouter();
    const convertToJalali = (date) => {
      return moment(date, "YYYY-MM-DD").format("jYYYY/jMM/jDD");
    };
    const config = useRuntimeConfig();
    const itemsPerPage = ref(10);
    const currentPage = ref(1);
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/userInstallments", {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": "Bearer " + auth.getToken() }
    }, "$CQnzStsn1F")), __temp = await __temp, __restore(), __temp);
    const paginatedInstallments = computed(() => {
      const allInstallments = data.value.flatMap((loan) => loan.installments.map((installment) => ({ ...installment, loan_name: loan.loan.name })));
      allInstallments.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
      const start = (currentPage.value - 1) * itemsPerPage.value;
      return allInstallments.slice(start, start + itemsPerPage.value);
    });
    computed(() => {
      return data.value.flatMap((loan) => loan.installments).length > currentPage.value * itemsPerPage.value;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<!--[--><div class="row">`);
      if (unref(data).length > 0) {
        _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-12 my-2"><div class="row"><!--[-->`);
        ssrRenderList(unref(paginatedInstallments), (item, key) => {
          _push(`<div class="col-12 my-2"><div class="card border border-light border-dashed border-2"><div class="card-body"><div class="row"><div class="col-12 my-2 d-flex align-items-center justify-content-between"><span><span class="mx-1">موعد قسط:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.due_date.replace(/-/g, "/"))}</span></span></div><div class="col-12 my-2"><span class="mx-1">نام وام:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.loan_name)}</span></div><div class="col-12 my-2"><span class="mx-1">مبلغ قسط:</span><span class="number-format mx-1">${ssrInterpolate(unref($helper).getCurrency(item.amount))} ریال</span></div><div class="col-12 my-2"><span class="mx-1">پاداش جریمه:</span><span class="${ssrRenderClass([{ "text-success": !item.overdue }, { "text-danger": item.overdue === true }])}">${ssrInterpolate(item.RW_PL < 0 ? unref($helper).getCurrency(item.RW_PL * -1) : unref($helper).getCurrency(item.RW_PL * 1))} ریال</span></div>`);
          if (item.status !== 1) {
            _push(`<div class="col-12 my-2"><span class="mx-1">مبلغ قایل پرداخت:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref($helper).getCurrency(item.amount + item.RW_PL))} ریال</span></div>`);
          } else {
            _push(`<div class="col-12 my-2"><span class="mx-1">تاریخ پرداخت:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(convertToJalali(item.payment_date))}</span></div>`);
          }
          _push(`<div class="col-12 my-2"><span class="mx-1">وضعیت: </span>`);
          if (item.status === 1) {
            _push(`<span class="text-success">پرداخت شده</span>`);
          } else {
            _push(`<!---->`);
          }
          if (item.status === 0 && item.overdue) {
            _push(`<button style="${ssrRenderStyle({ "height": "40px !important", "line-height": "1" })}" class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12"> پرداخت کنید `);
            _push(ssrRenderComponent(_component_font_icon, {
              name: "arrow-up-left-circle",
              class: "me-2",
              type: "regular",
              color: "#A92626",
              size: "18"
            }, null, _parent));
            _push(`</button>`);
          } else if (item.status === 0 && !item.overdue) {
            _push(`<!--[-->`);
            if (item.is_pending && item.is_pending === true) {
              _push(`<button style="${ssrRenderStyle({ "height": "40px !important", "line-height": "1" })}" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12"> پرداخت کنید `);
              _push(ssrRenderComponent(_component_font_icon, {
                name: "arrow-up-left-circle",
                class: "me-2",
                type: "regular",
                color: "#0287C3",
                size: "18"
              }, null, _parent));
              _push(`</button>`);
            } else {
              _push(`<button style="${ssrRenderStyle({ "height": "40px !important", "line-height": "1" })}" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12" disabled> در انتظار پرداخت </button>`);
            }
            _push(`<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div></div></div></div>`);
        });
        _push(`<!--]--></div></div></div></div>`);
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" class="img-fluid w-200-px" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p></div><div class="col-sm-12 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/request",
          class: "btn btn-primary btn-lg font-size-13"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` مشاهده طرح های اعتباری `);
            } else {
              return [
                createTextVNode(" مشاهده طرح های اعتباری ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/install/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=mobile-TbjMBnUb.js.map
