import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { reactive, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "detail",
  __ssrInlineRender: true,
  setup(__props) {
    const item = reactive({
      code: "X123",
      name: "مهربانی بانک ملت",
      price: 1e7,
      date: "1403/02/02",
      ref: "123456789123456",
      description: "هزینه اعتبارسنجی",
      type: {
        id: 1,
        title: "واریز",
        slug: "send"
      },
      status: {
        id: 1,
        title: "موفق",
        slug: "success"
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "offcanvas offcanvas-bottom offcanvas-item fade",
        id: "detail",
        tabindex: "-1",
        "aria-labelledby": "detailLabel",
        style: { "width": "100% !important" }
      }, _attrs))}><div class="d-flex justify-content-between align-items-center mx-2 px-2 py-4"><h6 class="offcanvas-title mx-2" id="detailLabel">جزئیات تراکنش</h6>`);
      _push(ssrRenderComponent(_component_font_icon, {
        "aria-label": "Close",
        color: "#837AD6",
        "data-bs-dismiss": "offcanvas",
        name: "times-circle",
        size: "30",
        type: "regular"
      }, null, _parent));
      _push(`</div><div class="offcanvas-body py-3"><div class="row my-3 mx-3 gap-3 d-flex align-items-center justify-content-center"><div class="col-12 my-1"><span class="mx-1">وام:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).name)}</span></div><div class="col-12 my-1"><span class="mx-1">شماره تراکنش</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).code)}</span></div><div class="col-12 my-1"><span class="mx-1">مبلغ:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(item).price))} ریال</span></div><div class="col-12 my-1"><span class="mx-1">نوع تراکنش: </span><span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">${ssrInterpolate(unref(item).type.title)}</span></div><div class="col-12 my-1"><span class="mx-1">وضعیت: </span>`);
      if (unref(item).status.slug == "success") {
        _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">${ssrInterpolate(unref(item).status.title)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(item).status.slug == "error") {
        _push(`<span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">${ssrInterpolate(unref(item).status.title)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-12 my-1"><span class="mx-1">وام:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).name)}</span></div><div class="col-12 my-1"><span class="mx-1">شماره تراکنش</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).code)}</span></div><div class="col-12 my-1"><span class="mx-1">مبلغ:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(item).price))} ریال</span></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/transaction/includes/offcanvas/detail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=detail-BK-yjUjv.js.map
