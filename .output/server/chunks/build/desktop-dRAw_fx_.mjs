import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { ref, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-D7D2gNDn.mjs';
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
        _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-12"><table class="table"><thead style="${ssrRenderStyle({ "transform": "translateY(-20px)" })}"><tr><th scope="col" class="text-center align-middle bg-light rounded-end">\u0646\u0627\u0645 \u0648\u0627\u0645</th><th scope="col" class="text-center align-middle bg-light">\u0634\u0645\u0627\u0631\u0647 \u0642\u0633\u0637</th><th scope="col" class="text-center align-middle bg-light">\u0645\u0628\u0644\u063A \u0642\u0633\u0637 (\u0631\u06CC\u0627\u0644)</th><th scope="col" class="text-center align-middle bg-light">\u0645\u0648\u0639\u062F \u0642\u0633\u0637</th><th scope="col" class="text-center align-middle bg-light">\u067E\u0627\u062F\u0627\u0634 / \u062C\u0631\u06CC\u0645\u0647 (\u0631\u06CC\u0627\u0644)</th><th scope="col" class="text-center align-middle bg-light">\u0645\u0628\u0644\u063A \u0642\u0627\u0628\u0644 \u067E\u0631\u062F\u0627\u062E\u062A (\u0631\u06CC\u0627\u0644)</th><th scope="col" class="text-center align-middle bg-light rounded-start">\u0648\u0636\u0639\u06CC\u062A</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(paginatedInstallments), (item, key) => {
          _push(`<tr><td class="text-center align-middle">${ssrInterpolate(item.loan_name)}</td><td class="text-center align-middle number-format">${ssrInterpolate(item.installment_number)}</td><td class="text-center align-middle">${ssrInterpolate(unref($helper).getCurrency(item.amount))}</td><td class="text-center align-middle number-format">${ssrInterpolate(item.due_date)}</td><td class="${ssrRenderClass([[{ "text-success": !item.overdue }, { "text-danger": item.overdue === true }], "text-center align-middle"])}">${ssrInterpolate(item.RW_PL < 0 ? unref($helper).getCurrency(item.RW_PL * -1) : unref($helper).getCurrency(item.RW_PL * 1))}</td><td class="py-3">`);
          if (item.overdue === true) {
            _push(`<span class="font-size-22 fw-bold d-block text-center">${ssrInterpolate(unref($helper).getCurrency(item.amount + item.RW_PL))}</span>`);
          } else {
            _push(`<span class="font-size-22 fw-bold d-block text-center">${ssrInterpolate(unref($helper).getCurrency(item.amount + item.RW_PL))}</span>`);
          }
          _push(`</td><td class="text-center align-middle">`);
          if (item.status === 1) {
            _push(`<span class="text-success">\u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647</span>`);
          } else {
            _push(`<!---->`);
          }
          if (item.status === 0 && item.overdue) {
            _push(`<button style="${ssrRenderStyle({ "height": "45px !important", "line-height": "1" })}" class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12"> \u067E\u0631\u062F\u0627\u062E\u062A \u06A9\u0646\u06CC\u062F `);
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
              _push(`<button style="${ssrRenderStyle({ "height": "45px !important", "line-height": "1" })}" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12"> \u067E\u0631\u062F\u0627\u062E\u062A \u06A9\u0646\u06CC\u062F `);
              _push(ssrRenderComponent(_component_font_icon, {
                name: "arrow-up-left-circle",
                class: "me-2",
                type: "regular",
                color: "#0287C3",
                size: "18"
              }, null, _parent));
              _push(`</button>`);
            } else {
              _push(`<button style="${ssrRenderStyle({ "height": "45px !important", "line-height": "1" })}" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12" disabled> \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A </button>`);
            }
            _push(`<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><div class="col-sm-12"><div class="row"><div class="col-sm-2 d-flex align-items-center justify-content-between"><label for="number" class="font-size-12 w-200-px">\u062A\u0639\u062F\u0627\u062F \u062F\u0631 \u0635\u0641\u062D\u0647</label><select class="form-select" id="number"><option value="10"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "10") : ssrLooseEqual(unref(itemsPerPage), "10")) ? " selected" : ""}>10</option><option value="25"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "25") : ssrLooseEqual(unref(itemsPerPage), "25")) ? " selected" : ""}>25</option><option value="50"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "50") : ssrLooseEqual(unref(itemsPerPage), "50")) ? " selected" : ""}>50</option><option value="100"${ssrIncludeBooleanAttr(Array.isArray(unref(itemsPerPage)) ? ssrLooseContain(unref(itemsPerPage), "100") : ssrLooseEqual(unref(itemsPerPage), "100")) ? " selected" : ""}>100</option></select></div><div class="col-sm-1 d-flex align-items-center justify-content-start">`);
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
        _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>\u0634\u0645\u0627 \u0647\u0646\u0648\u0632 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0646\u06A9\u0631\u062F\u0647\u200C\u0627\u06CC\u062F.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>\u0647\u0645\u06CC\u0646 \u062D\u0627\u0644\u0627 \u0627\u0632 \u0628\u06CC\u0646 \u0637\u0631\u062D\u200C\u0647\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0628\u0627 \u0645\u0628\u0627\u0644\u063A \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0645\u062A\u0646\u0648\u0639\u060C \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0648\u062F \u0631\u0627 \u062B\u0628\u062A \u0646\u0645\u0627\u06CC\u06CC\u062F.</p></div><div class="col-sm-12 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/request",
          class: "btn btn-primary btn-lg font-size-13"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u0645\u0634\u0627\u0647\u062F\u0647 \u0637\u0631\u062D \u0647\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631\u06CC `);
            } else {
              return [
                createTextVNode(" \u0645\u0634\u0627\u0647\u062F\u0647 \u0637\u0631\u062D \u0647\u0627\u06CC \u0627\u0639\u062A\u0628\u0627\u0631\u06CC ")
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
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-dRAw_fx_.mjs.map
