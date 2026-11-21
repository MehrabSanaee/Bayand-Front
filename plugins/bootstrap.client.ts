// plugins/bootstrap.client.ts
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin(() => {
    // Load Bootstrap JS on client so modal instances and backdrop handling work
    // @ts-ignore
    import('bootstrap/dist/js/bootstrap.bundle.min.js').catch(() => {})
})