import { defineStore } from 'pinia';

// Define your store
export const useProvincesStore = defineStore('provinces', {
    // State (replaces state function in Vuex)
    state: () => ({
        provinces: [
            { value: "تهران", title: "تهران" },
            { value: "اصفهان", title: "اصفهان" },
            { value:  "خراسان رضوی", title: "خراسان رضوی" },
            { value:  "مازندران", title: "مازندران" },
            { value:  "گیلان", title: "گیلان" },
            { value:  "مرکزی", title: "مرکزی" },
            { value:  "هرمزگان", title: "هرمزگان" },
            { value:  "همدان", title: "همدان" },
            { value:  "یزد", title: "یزد" },
            { value:  "لرستان", title: "لرستان" },
            { value:  "گلستان", title: "گلستان" },
            { value:  "کهگیلویه و بویراحمد", title: "کهگیلویه و بویراحمد" },
            { value:  "کرمانشاه", title: "کرمانشاه" },
            { value:  "کرمان", title: "کرمان" },
            { value:  "کردستان", title: "کردستان" },
            { value:  "قم", title: "قم" },
            { value:  "قزوین", title: "قزوین" },
            { value:  "فارس", title: "فارس" },
            { value:  "سیستان و بلوچستان", title: "سیستان و بلوچستان" },
            { value:  "سمنان", title: "سمنان" },
            { value:  "زنجان", title: "زنجان" },
            { value:  "خوزستان", title: "خوزستان" },
            { value:  "خراسان شمالی", title: "خراسان شمالی" },
            { value:  "خراسان جنوبی", title: "خراسان جنوبی" },
            { value: "چهارمحال و بختیاری", title: "چهارمحال و بختیاری" },
            { value: "بوشهر", title: "بوشهر" },
            { value: "ایلام", title: "ایلام" },
            { value: "البرز", title: "البرز" },
            { value: "اردبیل", title: "اردبیل" },
            { value: "آذربایجان غربی", title: "آذربایجان غربی" },
            { value: "آذربایجان شرقی", title: "آذربایجان شرقی" }
        ]
    }),

    // Getters (replaces getters in Vuex)
    getters: {
        getProvinces(state) {
            return state.provinces;
        }
    }
});
