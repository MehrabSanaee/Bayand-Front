import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { l as useRoute, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ref, withAsyncContext, reactive, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import _sfc_main$1 from './fileUpload-CqIz2m_l.mjs';
import moment from 'moment-jalaali';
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
import 'ldrs';

const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const ticketId = ref(route.query.id);
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const token = auth.getToken();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/support/tickets/chat/${ticketId.value}`, {
      baseURL: config.public.apiBaseUrl,
      headers: { "Authorization": `Bearer ${token}` }
    }, "$pZWCJHtJJa")), __temp = await __temp, __restore(), __temp);
    const convertToJalali = (timestamp) => {
      return moment(timestamp).format("jYYYY/jMM/jDD \u0633\u0627\u0639\u062A HH:mm");
    };
    const formData = reactive({
      message: null,
      attachments: null
    });
    ref();
    const uploadModalData = ref("");
    const showModal = ref(false);
    const closeModal = () => {
      showModal.value = false;
    };
    const uploadDone = (data2) => {
      formData.attachments = data2;
      closeModal();
      const alert = (undefined).querySelector(".uploadAlert");
      alert.classList.add("d-none");
      const done = (undefined).querySelector(".uploadDone");
      done.classList.remove("d-none");
    };
    const message = ref([]);
    const fetchMessages = async () => {
      try {
        const response2 = await fetch(`${config.public.apiBaseUrl}/support/tickets/chat/${ticketId.value}`, {
          headers: { "Authorization": "Bearer " + auth.getToken() }
        });
        message.value = await response2.json();
        formData.message = null;
        formData.attachments = null;
        const alert = (void 0).querySelector(".uploadAlert");
        alert.classList.remove("d-none");
        const done = (void 0).querySelector(".uploadDone");
        done.classList.add("d-none");
      } catch (error) {
        console.error("There was an error fetching the vendors!", error);
      }
    };
    fetchMessages();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container" }, _attrs))}><div class="row mb-3"><div class="col-12 d-flex justify-content-between align-items-center"><h5 class="fw-bold">${ssrInterpolate(unref(data).ticket.subject)}</h5><div class="d-flex align-items-center justify-content-center">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account/ticket",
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
            _push2(` \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062A\u06CC\u06A9\u062A\u200C\u0647\u0627`);
          } else {
            return [
              createVNode(_component_font_icon, {
                color: "#3022BB",
                name: "angle-right-circle",
                size: "20",
                type: "regular"
              }),
              createTextVNode(" \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062A\u06CC\u06A9\u062A\u200C\u0647\u0627")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<i></i></div></div></div><div class="border rounded p-3"><div class="row mb-3"><!--[-->`);
      ssrRenderList(message.value.messages, (message2) => {
        _push(`<div class="d-flex justify-content-center mb-3">`);
        if (message2.is_replay === 0) {
          _push(`<div class="p-3 mx-4 rounded" style="${ssrRenderStyle({ "width": "100%", "background-color": "#ECEDEF !important" })}"><strong>${ssrInterpolate(unref(data).user.fname)} ${ssrInterpolate(unref(data).user.lname)}</strong><p class="my-3">${ssrInterpolate(message2.message)}</p><div class="row"><div class="col-6 d-flex" style="${ssrRenderStyle({ "align-items": "center" })}">`);
          if (message2.attachments_name) {
            _push(ssrRenderComponent(_component_font_icon, {
              color: "black",
              class: "",
              name: "file",
              size: "20",
              type: "regular"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          if (message2.attachments_name) {
            _push(`<a style="${ssrRenderStyle({ "direction": "ltr", "margin-bottom": "0", "text-align": "left", "font-size": "12px" })}"${ssrRenderAttr("href", message2.attachments_path)} target="_blank" class="text-muted">${ssrInterpolate(message2.attachments_name)}</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="col-6 d-flex" style="${ssrRenderStyle({ "align-items": "center", "justify-content": "end" })}"><p style="${ssrRenderStyle({ "margin-bottom": "0", "text-align": "left", "font-size": "12px" })}" class="text-muted">${ssrInterpolate(convertToJalali(message2.created_at))}</p></div></div></div>`);
        } else {
          _push(`<div class="p-3 mx-4 rounded" style="${ssrRenderStyle({ "width": "100%", "background-color": "#e3e6ff !important" })}">`);
          if (message2.responding_user === null) {
            _push(`<strong>\u06A9\u0627\u0631\u0634\u0646\u0627\u0633</strong>`);
          } else {
            _push(`<strong>message.responding_user</strong>`);
          }
          _push(`<p class="my-3">${ssrInterpolate(message2.message)}</p><div class="row"><div class="col-6 d-flex" style="${ssrRenderStyle({ "align-items": "center" })}">`);
          if (message2.attachments_name) {
            _push(ssrRenderComponent(_component_font_icon, {
              color: "black",
              class: "",
              name: "file",
              size: "20",
              type: "regular"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          if (message2.attachments_name) {
            _push(`<a${ssrRenderAttr("href", message2.attachments_path)} target="_blank" style="${ssrRenderStyle({ "direction": "ltr", "margin-bottom": "0", "text-align": "left", "font-size": "12px" })}" class="text-muted">${ssrInterpolate(message2.attachments_name)}</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="col-6 d-flex" style="${ssrRenderStyle({ "align-items": "center", "justify-content": "end" })}"><p style="${ssrRenderStyle({ "margin-bottom": "0", "text-align": "left", "font-size": "12px" })}" class="text-muted">${ssrInterpolate(convertToJalali(message2.created_at))}</p></div></div></div>`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--></div><div class="row mt-4"><div class="col-12"><div class="d-flex justify-content-center mx-4"><textarea class="form-control mb-3" placeholder="\u0645\u062A\u0646 \u067E\u06CC\u0627\u0645 \u062E\u0648\u062F \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F..." rows="4">${ssrInterpolate(unref(formData).message)}</textarea></div><div class="d-flex justify-content-between align-items-center mx-4"><button class="btn btn-primary btn-lg rounded d-block w-25">\u0627\u0631\u0633\u0627\u0644</button><div><button class="btn btn-link">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#3022BB",
        name: "paperclip",
        size: "20",
        type: "regular"
      }, null, _parent));
      _push(`<span class="small">\u0627\u0631\u0633\u0627\u0644 \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u0636\u0645\u06CC\u0645\u0647</span></button><div class="uploadAlert alert alert-info border-0 d-flex align-items-center p-1" role="alert">`);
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
      _push(`<span class="px-2 font-size-14">\u0641\u0627\u06CC\u0644 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0622\u067E\u0644\u0648\u062F \u0634\u062F</span></div></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        showModal: showModal.value,
        closeModal,
        uploadData: uploadModalData.value,
        onFilePath: uploadDone
      }, null, _parent));
      _push(`</div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/ticket/chat/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-xNxuirN-.mjs.map
