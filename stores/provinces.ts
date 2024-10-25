import { defineStore } from 'pinia';

// Define your store
export const useProvincesStore = defineStore('provinces', {
    // State (replaces state function in Vuex)
    state: () => ({
        provinces: [
            { value: 8, title: "تهران" },
            { value: 4, title: "اصفهان" },
            { value: 11, title: "خراسان رضوی" },
            { value: 27, title: "مازندران" },
            { value: 26, title: "گیلان" },
            { value: 28, title: "مرکزی" },
            { value: 29, title: "هرمزگان" },
            { value: 30, title: "همدان" },
            { value: 31, title: "یزد" },
            { value: 25, title: "لرستان" },
            { value: 24, title: "گلستان" },
            { value: 23, title: "کهگیلویه و بویراحمد" },
            { value: 22, title: "کرمانشاه" },
            { value: 21, title: "کرمان" },
            { value: 20, title: "کردستان" },
            { value: 19, title: "قم" },
            { value: 18, title: "قزوین" },
            { value: 17, title: "فارس" },
            { value: 16, title: "سیستان و بلوچستان" },
            { value: 15, title: "سمنان" },
            { value: 14, title: "زنجان" },
            { value: 13, title: "خوزستان" },
            { value: 12, title: "خراسان شمالی" },
            { value: 10, title: "خراسان جنوبی" },
            { value: 9, title: "چهارمحال و بختیاری" },
            { value: 7, title: "بوشهر" },
            { value: 6, title: "ایلام" },
            { value: 5, title: "البرز" },
            { value: 3, title: "اردبیل" },
            { value: 2, title: "آذربایجان غربی" },
            { value: 1, title: "آذربایجان شرقی" }
        ]
    }),

    // Getters (replaces getters in Vuex)
    getters: {
        getProvinces(state) {
            return state.provinces;
        }
    }
});
