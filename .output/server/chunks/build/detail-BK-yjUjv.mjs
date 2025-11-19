import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { reactive, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

const _sfc_main = {
  __name: "detail",
  __ssrInlineRender: true,
  setup(__props) {
    const item = reactive({
      code: "X123",
      name: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0628\u0627\u0646\u06A9 \u0645\u0644\u062A",
      price: 1e7,
      date: "1403/02/02",
      ref: "123456789123456",
      description: "\u0647\u0632\u06CC\u0646\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC",
      type: {
        id: 1,
        title: "\u0648\u0627\u0631\u06CC\u0632",
        slug: "send"
      },
      status: {
        id: 1,
        title: "\u0645\u0648\u0641\u0642",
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
      }, _attrs))}><div class="d-flex justify-content-between align-items-center mx-2 px-2 py-4"><h6 class="offcanvas-title mx-2" id="detailLabel">\u062C\u0632\u0626\u06CC\u0627\u062A \u062A\u0631\u0627\u06A9\u0646\u0634</h6>`);
      _push(ssrRenderComponent(_component_font_icon, {
        "aria-label": "Close",
        color: "#837AD6",
        "data-bs-dismiss": "offcanvas",
        name: "times-circle",
        size: "30",
        type: "regular"
      }, null, _parent));
      _push(`</div><div class="offcanvas-body py-3"><div class="row my-3 mx-3 gap-3 d-flex align-items-center justify-content-center"><div class="col-12 my-1"><span class="mx-1">\u0648\u0627\u0645:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).name)}</span></div><div class="col-12 my-1"><span class="mx-1">\u0634\u0645\u0627\u0631\u0647 \u062A\u0631\u0627\u06A9\u0646\u0634</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).code)}</span></div><div class="col-12 my-1"><span class="mx-1">\u0645\u0628\u0644\u063A:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(item).price))} \u0631\u06CC\u0627\u0644</span></div><div class="col-12 my-1"><span class="mx-1">\u0646\u0648\u0639 \u062A\u0631\u0627\u06A9\u0646\u0634: </span><span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">${ssrInterpolate(unref(item).type.title)}</span></div><div class="col-12 my-1"><span class="mx-1">\u0648\u0636\u0639\u06CC\u062A: </span>`);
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
      _push(`</div><div class="col-12 my-1"><span class="mx-1">\u0648\u0627\u0645:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).name)}</span></div><div class="col-12 my-1"><span class="mx-1">\u0634\u0645\u0627\u0631\u0647 \u062A\u0631\u0627\u06A9\u0646\u0634</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref(item).code)}</span></div><div class="col-12 my-1"><span class="mx-1">\u0645\u0628\u0644\u063A:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(item).price))} \u0631\u06CC\u0627\u0644</span></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/transaction/includes/offcanvas/detail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=detail-BK-yjUjv.mjs.map
