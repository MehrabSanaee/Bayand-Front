import { defineStore } from 'pinia'
import { useCookie } from '#app' // Nuxt's built-in composable for cookies


export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: useCookie('token').value || null,
    }),
    actions: {
        async login(form: Object) {
            const { $api } = useNuxtApp();  // Access NuxtApp

            // @ts-ignore
            await $api.create('/auth/login',form).then((value) => {
                this.setToken(value.data.data.token)

                setTimeout(() => {
                    this.init();

                },300);
            }).catch((error: any) => {
                console.error('Login error:', error)
            });

        },
        setToken(token: string) {
            const tokenCookie = useCookie('token'); // Initialize the cookie inside the action

            this.token = token
            tokenCookie.value = token; // Store the token in cookies
        },
        setUser(user: any) {
            this.user = user
            try {
                localStorage.setItem('user', JSON.stringify(user))
            } catch (_) {}
        },
        logout() {
            const tokenCookie = useCookie('token'); // Access the cookie

            this.token = null
            this.user = null
            tokenCookie.value = ''; // Clear the token from the cookie
            localStorage.removeItem('user')
        },
        async init() {
            const { $api } = useNuxtApp();  // Access NuxtApp
            if (!this.token) return

            // @ts-ignore
            await $api.create('/auth/init',{ index: 1 },{
                headers: {
                    Authorization: `Bearer ${this.token}`,
                },
            }).then((value: { data: { data: any; }; }) => {
                this.setUser(value.data.data);
            }).catch((error: any) => {
                console.error('Failed to fetch user:', error)
                this.logout()
            })
        },
        getUser() {
            return this.user;
        },
        getToken() {
            return this.token || localStorage.getItem('token');
        },
        fetchUser() {
            return this.user || localStorage.getItem('user');
        }
    },
    getters: {
        isAuthenticated: (state) => !!state.token,
    },
});
