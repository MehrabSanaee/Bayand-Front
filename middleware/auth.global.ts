import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuthStore()

    // Allow access to auth pages and public routes without token
    const publicRoutes = [
        '/auth/login',
        '/auth/loginAsUser',
        '/auth/register',
    ]

    if (publicRoutes.includes(to.path)) {
        return
    }

    if (!auth.token) {
        return navigateTo('/auth/login')
    }
})

