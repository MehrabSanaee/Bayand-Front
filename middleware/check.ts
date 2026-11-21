// middleware/checkAli.js
export default defineNuxtRouteMiddleware((to) => {
    console.log(1)
    // Check if "ali" exists in the URL path
    if (to.path.includes('includes')) {
        // Redirect to the 404 page or any other page
        return navigateTo('/404', { replace: true })
    }
})