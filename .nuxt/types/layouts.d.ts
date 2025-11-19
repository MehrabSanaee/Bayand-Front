import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "auth" | "components-app-footer" | "components-app-header" | "components-main-footer" | "components-main-header" | "components-sidebar" | "default" | "main"
declare module "../../node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}