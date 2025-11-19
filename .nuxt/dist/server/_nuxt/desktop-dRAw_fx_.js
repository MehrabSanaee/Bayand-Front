import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { ref, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./virtual_public-D7D2gNDn.js";
import "moment-jalaali";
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
  __name: "desktop",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { $helper } = useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const itemsPerPage = ref(10);
    const currentPage = ref(1);
    const auth = useAuthStore();
    const isLoading = ref(true);
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/userInstallments", {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": "Bearer " + auth.getToken() }
    }, "$pNqovab43i")), __temp = await __temp, __restore(), __temp);
    isLoading.value = false;
    const paginatedInstallments = computed(() => {
      const allInstallments = data.value.flatMap((loan) => loan.installments.map((installment) => ({ ...installment, loan_name: loan.loan.name })));
      allInstallments.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
      const start = (currentPage.value - 1) * itemsPerPage.value;
      return allInstallments.slice(start, start + itemsPerPage.value);
    });
    const hasNextPage = computed(() => {
      return data.value.flatMap((loan) => loan.installments).length > currentPage.value * itemsPerPage.value;
    });
    const nextPage = () => {
      if (hasNextPage.value) {
        currentPage.value++;
      }
    };
    const prevPage = () => {
      if (currentPage.value > 1) {
        currentPage.value--;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}>`);
      if (unref(isLoading)) {
        _push(`<div class="d-flex justify-content-center align-items-center" style="${ssrRenderStyle({ "min-height": "450px" })}"><span class="loader"></span></div>`);
      } else if (unref(data).length > 0) {
        _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-12"><table class="table"><thead style="${ssrRenderStyle({ "transform": "translateY(-20px)" })}"><tr><th scope="col" class="text-center align-middle bg-light rounded-end">نام وام</th><th scope="col" class="text-center align-middle bg-light">شماره قسط</th><th scope="col" class="text-center align-middle bg-light">مبلغ قسط (ریال)</th><th scope="col" class="text-center align-middle bg-light">موعد قسط</th><th scope="col" class="text-center align-middle bg-light">پاداش / جریمه (ریال)</th><th scope="col" class="text-center align-middle bg-light">مبلغ قابل پرداخت (ریال)</th><th scope="col" class="text-center align-middle bg-light rounded-start">وضعیت</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(paginatedInstallments), (item, key) => {
          _push(`<tr><td class="text-center align-middle">${ssrInterpolate(item.loan_name)}</td><td class="text-center align-middle number-format">${ssrInterpolate(item.installment_number)}</td><td class="text-center align-middle">${ssrInterpolate(unref($helper).getCurrency(item.amount))}</td><td class="text-center align-middle number-format">${ssrInterpolate(item.due_date)}</td><td class="${ssrRenderClass([[{ "text-success": !item.overdue }, { "text-danger": item.overdue === true }], "text-center align-middle"])}">${ssrInterpolate(item.RW_PL < 0 ? unref($helper).getCurrency(item.RW_PL * -1) : unref($helper).getCurrency(item.RW_PL * 1))}</td><td class="py-3">`);
          if (item.overdue === true) {
            _push(`<span class="font-size-22 fw-bold d-block text-center">${ssrInterpolate(unref($helper).getCurrency(item.amount + item.RW_PL))}</span>`);
          } else {
            _push(`<span class="font-size-22 fw-bold d-block text-center">${ssrInterpolate(unref($helper).getCurrency(item.amount + item.RW_PL))}</span>`);
          }
          _push(`</td><td class="text-center align-middle">`);
          if (item.status === 1) {
            _push(`<span class="text-success">پرداخت شده</span>`);
          } else {
            _push(`<!---->`);
          }
          if (item.status === 0 && item.overdue) {
            _push(`<button style="${ssrRenderStyle({ "height": "45px !important", "line-height": "1" })}" class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12"> پرداخت کنید `);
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
              _push(`<button style="${ssrRenderStyle({ "height": "45px !important", "line-height": "1" })}" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12"> پرداخت کنید `);
              _push(ssrRenderComponent(_component_font_icon, {
                name: "arrow-up-left-circle",
                class: "me-2",
                type: "regular",
                color: "#0287C3",
                size: "18"
              }, null, _parent));
              _push(`</button>`);
            } else {
              _push(`<button style="${ssrRenderStyle({ "height": "45px !important", "line-height": "1" })}" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12" disabled> در انتظار پرداخت </button>`);
            }
            _push(`<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><div class="col-sm-12"><div class="row"><div class="col-sm-2 d-flex align-items-center justify-content-between"><label for="number" class="font-size-12 w-200-px">تعداد در صفحه</label><select class="form-select" id="number"><option value="10"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "10") : ssrLooseEqual(unref(itemsPerPage), "10")) ? " selected" : ""}>10</option><option value="25"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "25") : ssrLooseEqual(unref(itemsPerPage), "25")) ? " selected" : ""}>25</option><option value="50"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "50") : ssrLooseEqual(unref(itemsPerPage), "50")) ? " selected" : ""}>50</option><option value="100"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "100") : ssrLooseEqual(unref(itemsPerPage), "100")) ? " selected" : ""}>100</option></select></div><div class="col-sm-1 d-flex align-items-center justify-content-start">`);
        if (unref(currentPage) > 1) {
          _push(ssrRenderComponent(_component_font_icon, {
            onClick: prevPage,
            class: "mx-1",
            name: "angle-left-circle",
            type: "regular",
            size: "25",
            color: "#837AD6",
            style: { "transform": "rotate(180deg)" }
          }, null, _parent));
        } else {
          _push(ssrRenderComponent(_component_font_icon, {
            onClick: prevPage,
            class: "mx-1",
            name: "angle-left-circle",
            type: "regular",
            size: "25",
            color: "gray",
            style: { "transform": "rotate(180deg)" }
          }, null, _parent));
        }
        if (unref(hasNextPage)) {
          _push(ssrRenderComponent(_component_font_icon, {
            onClick: nextPage,
            class: "mx-1",
            name: "angle-right-circle",
            type: "regular",
            size: "25",
            color: "#837AD6",
            style: { "transform": "rotate(180deg)" }
          }, null, _parent));
        } else {
          _push(ssrRenderComponent(_component_font_icon, {
            onClick: nextPage,
            class: "mx-1",
            name: "angle-right-circle",
            type: "regular",
            size: "25",
            color: "gray",
            style: { "transform": "rotate(180deg)" }
          }, null, _parent));
        }
        _push(`</div></div></div></div></div>`);
      } else {
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p></div><div class="col-sm-12 d-flex align-items-center justify-content-center">`);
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
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/install/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-dRAw_fx_.js.map
