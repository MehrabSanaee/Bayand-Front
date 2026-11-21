import { defineStore } from 'pinia';

// Define your store
export const useCitiesStore = defineStore('cities', {
    // State (replaces state function in Vuex)
    state: () => ({
        cities: {
            "تهران": [
                { value: "تهران", title: "تهران" },
                { value: "شهریار", title: "شهریار" },
                { value: "ورامین", title: "ورامین" },
                { value: "فیروزکوه", title: "فیروزکوه" },
                { value: "دماوند", title: "دماوند" },
                { value: "پردیس", title: "پردیس" },
                { value: "پیشوا", title: "پیشوا" },
                { value: "رباط کریم", title: "رباط کریم" },
                { value: "ملارد", title: "ملارد" },
                { value: "پردیس", title: "پردیس" }
            ],
            "اصفهان": [
                { value: "اصفهان", title: "اصفهان" },
                { value: "کاشان", title: "کاشان" },
                { value: "نجف‌آباد", title: "نجف‌آباد" },
                { value: "خمینی‌شهر", title: "خمینی‌شهر" },
                { value: "شاهین‌شهر", title: "شاهین‌شهر" },
                { value: "مبارکه", title: "مبارکه" },
                { value: "فولادشهر", title: "فولادشهر" },
                { value: "گلپایگان", title: "گلپایگان" },
                { value: "نطنز", title: "نطنز" },
                { value: "نطنز", title: "نطنز" }
            ],
            "خراسان رضوی": [
                { value: "مشهد", title: "مشهد" },
                { value: "نیشابور", title: "نیشابور" },
                { value: "سبزوار", title: "سبزوار" },
                { value: "تربت حیدریه", title: "تربت حیدریه" },
                { value: "کاشمر", title: "کاشمر" },
                { value: "گناباد", title: "گناباد" },
                { value: "قوچان", title: "قوچان" },
                { value: "تربت جام", title: "تربت جام" },
                { value: "چناران", title: "چناران" },
                { value: "سرخس", title: "سرخس" }
            ],
            "مازندران": [
                { value: "ساری", title: "ساری" },
                { value: "بابل", title: "بابل" },
                { value: "آمل", title: "آمل" },
                { value: "قائم‌شهر", title: "قائم‌شهر" },
                { value: "بهشهر", title: "بهشهر" },
                { value: "نکا", title: "نکا" },
                { value: "نور", title: "نور" },
                { value: "تنکابن", title: "تنکابن" },
                { value: "رامسر", title: "رامسر" },
                { value: "چالوس", title: "چالوس" }
            ],
            "گیلان": [
                { value: "رشت", title: "رشت" },
                { value: "انزلی", title: "انزلی" },
                { value: "لاهیجان", title: "لاهیجان" },
                { value: "آستارا", title: "آستارا" },
                { value: "تالش", title: "تالش" },
                { value: "فومن", title: "فومن" },
                { value: "صومعه‌سرا", title: "صومعه‌سرا" },
                { value: "رودبار", title: "رودبار" },
                { value: "املش", title: "املش" },
                { value: "لنگرود", title: "لنگرود" }
            ],
            "مرکزی": [
                { value: "اراک", title: "اراک" },
                { value: "خمین", title: "خمین" },
                { value: "محلات", title: "محلات" },
                { value: "دلیجان", title: "دلیجان" },
                { value: "ساوه", title: "ساوه" },
                { value: "تفرش", title: "تفرش" },
                { value: "کمیجان", title: "کمیجان" },
                { value: "آشتیان", title: "آشتیان" },
                { value: "شازند", title: "شازند" },
                { value: "زرندیه", title: "زرندیه" }
            ],
            "هرمزگان": [
                { value: "بندرعباس", title: "بندرعباس" },
                { value: "قشم", title: "قشم" },
                { value: "کیش", title: "کیش" },
                { value: "میناب", title: "میناب" },
                { value: "بندرلنگه", title: "بندرلنگه" },
                { value: "جاسک", title: "جاسک" },
                { value: "حاجی‌آباد", title: "حاجی‌آباد" },
                { value: "رودان", title: "رودان" },
                { value: "پارسیان", title: "پارسیان" },
                { value: "ابوموسی", title: "ابوموسی" }
            ],
            "همدان": [
                { value: "همدان", title: "همدان" },
                { value: "ملایر", title: "ملایر" },
                { value: "تویسرکان", title: "تویسرکان" },
                { value: "نهاوند", title: "نهاوند" },
                { value: "کبودرآهنگ", title: "کبودرآهنگ" },
                { value: "رزن", title: "رزن" },
                { value: "اسدآباد", title: "اسدآباد" },
                { value: "فامنین", title: "فامنین" },
                { value: "بهار", title: "بهار" },
                { value: "قروه درجزین", title: "قروه درجزین" }
            ],
            "یزد": [
                { value: "یزد", title: "یزد" },
                { value: "میبد", title: "میبد" },
                { value: "اردکان", title: "اردکان" },
                { value: "بافق", title: "بافق" },
                { value: "مهریز", title: "مهریز" },
                { value: "تفت", title: "تفت" },
                { value: "ابرکوه", title: "ابرکوه" },
                { value: "خاتم", title: "خاتم" },
                { value: "اشکذر", title: "اشکذر" },
                { value: "بهاباد", title: "بهاباد" }
            ],
            "لرستان": [
                { value: "خرم‌آباد", title: "خرم‌آباد" },
                { value: "بروجرد", title: "بروجرد" },
                { value: "دورود", title: "دورود" },
                { value: "کوهدشت", title: "کوهدشت" },
                { value: "الیگودرز", title: "الیگودرز" },
                { value: "نورآباد", title: "نورآباد" },
                { value: "پلدختر", title: "پلدختر" },
                { value: "ازنا", title: "ازنا" },
                { value: "سلسله", title: "سلسله" },
                { value: "رومشکان", title: "رومشکان" }
            ],
            "گلستان": [
                { value: "گرگان", title: "گرگان" },
                { value: "گنبدکاووس", title: "گنبدکاووس" },
                { value: "آق‌قلا", title: "آق‌قلا" },
                { value: "علی‌آباد کتول", title: "علی‌آباد کتول" },
                { value: "مینودشت", title: "مینودشت" },
                { value: "کردکوی", title: "کردکوی" },
                { value: "بندرگز", title: "بندرگز" },
                { value: "ترکمن", title: "ترکمن" },
                { value: "رامیان", title: "رامیان" },
                { value: "آزادشهر", title: "آزادشهر" }
            ],
            "کهگیلویه و بویراحمد": [
                { value: "یاسوج", title: "یاسوج" },
                { value: "دوگنبدان", title: "دوگنبدان" },
                { value: "گچساران", title: "گچساران" },
                { value: "دنا", title: "دنا" },
                { value: "بویراحمد", title: "بویراحمد" },
                { value: "بهمئی", title: "بهمئی" },
                { value: "لنده", title: "لنده" },
                { value: "چرام", title: "چرام" },
                { value: "باشت", title: "باشت" },
                { value: "سوق", title: "سوق" }
            ],
            "کرمانشاه": [
                { value: "کرمانشاه", title: "کرمانشاه" },
                { value: "اسلام‌آباد غرب", title: "اسلام‌آباد غرب" },
                { value: "کنگاور", title: "کنگاور" },
                { value: "سنقر", title: "سنقر" },
                { value: "پاوه", title: "پاوه" },
                { value: "جوانرود", title: "جوانرود" },
                { value: "هرسین", title: "هرسین" },
                { value: "صحنه", title: "صحنه" },
                { value: "گیلانغرب", title: "گیلانغرب" },
                { value: "روانسر", title: "روانسر" }
            ],
            "کرمان": [
                { value: "کرمان", title: "کرمان" },
                { value: "رفسنجان", title: "رفسنجان" },
                { value: "جیرفت", title: "جیرفت" },
                { value: "سیرجان", title: "سیرجان" },
                { value: "بم", title: "بم" },
                { value: "زاهدان", title: "زاهدان" },
                { value: "کهنوج", title: "کهنوج" },
                { value: "زرند", title: "زرند" },
                { value: "بافت", title: "بافت" },
                { value: "راور", title: "راور" }
            ],
            "کردستان": [
                { value: "سنندج", title: "سنندج" },
                { value: "سقز", title: "سقز" },
                { value: "مریوان", title: "مریوان" },
                { value: "بانه", title: "بانه" },
                { value: "بیجار", title: "بیجار" },
                { value: "قروه", title: "قروه" },
                { value: "کامیاران", title: "کامیاران" },
                { value: "دهگلان", title: "دهگلان" },
                { value: "دیواندره", title: "دیواندره" },
                { value: "سروآباد", title: "سروآباد" }
            ],
            "قم": [
                { value: "قم", title: "قم" }
            ],
            "قزوین": [
                { value: "قزوین", title: "قزوین" },
                { value: "تاکستان", title: "تاکستان" },
                { value: "آبیک", title: "آبیک" },
                { value: "بوئین‌زهرا", title: "بوئین‌زهرا" },
                { value: "البرز", title: "البرز" },
                { value: "آوج", title: "آوج" }
            ],
            "فارس": [
                { value: "شیراز", title: "شیراز" },
                { value: "مرودشت", title: "مرودشت" },
                { value: "جهرم", title: "جهرم" },
                { value: "فسا", title: "فسا" },
                { value: "کازرون", title: "کازرون" },
                { value: "لار", title: "لار" },
                { value: "داراب", title: "داراب" },
                { value: "فیروزآباد", title: "فیروزآباد" },
                { value: "نی‌ریز", title: "نی‌ریز" },
                { value: "آباده", title: "آباده" }
            ],
            "سیستان و بلوچستان": [
                { value: "زاهدان", title: "زاهدان" },
                { value: "زابل", title: "زابل" },
                { value: "چابهار", title: "چابهار" },
                { value: "ایرانشهر", title: "ایرانشهر" },
                { value: "خاش", title: "خاش" },
                { value: "سراوان", title: "سراوان" },
                { value: "نیک‌شهر", title: "نیک‌شهر" },
                { value: "کنارک", title: "کنارک" },
                { value: "سرباز", title: "سرباز" },
                { value: "میرجاوه", title: "میرجاوه" }
            ],
            "سمنان": [
                { value: "سمنان", title: "سمنان" },
                { value: "شاهرود", title: "شاهرود" },
                { value: "دامغان", title: "دامغان" },
                { value: "گرمسار", title: "گرمسار" },
                { value: "آرادان", title: "آرادان" },
                { value: "مهدیشهر", title: "مهدیشهر" },
                { value: "میامی", title: "میامی" },
                { value: "سرخه", title: "سرخه" },
                { value: "ایوانکی", title: "ایوانکی" },
                { value: "بیارجمند", title: "بیارجمند" }
            ],
            "زنجان": [
                { value: "زنجان", title: "زنجان" },
                { value: "ابهر", title: "ابهر" },
                { value: "خدابنده", title: "خدابنده" },
                { value: "طارم", title: "طارم" },
                { value: "ماهنشان", title: "ماهنشان" },
                { value: "سلطانیه", title: "سلطانیه" },
                { value: "ایجرود", title: "ایجرود" },
                { value: "خرمدره", title: "خرمدره" },
                { value: "هیدج", title: "هیدج" },
                { value: "قیدار", title: "قیدار" }
            ],
            "خوزستان": [
                { value: "اهواز", title: "اهواز" },
                { value: "دزفول", title: "دزفول" },
                { value: "ماهشهر", title: "ماهشهر" },
                { value: "خرمشهر", title: "خرمشهر" },
                { value: "آبادان", title: "آبادان" },
                { value: "ایذه", title: "ایذه" },
                { value: "شوشتر", title: "شوشتر" },
                { value: "اندیمشک", title: "اندیمشک" },
                { value: "شوش", title: "شوش" },
                { value: "بندر ماهشهر", title: "بندر ماهشهر" }
            ],
            "خراسان شمالی": [
                { value: "بجنورد", title: "بجنورد" },
                { value: "شیروان", title: "شیروان" },
                { value: "اسفراین", title: "اسفراین" },
                { value: "جاجرم", title: "جاجرم" },
                { value: "فاروج", title: "فاروج" },
                { value: "گرمه", title: "گرمه" },
                { value: "راز و جرگلان", title: "راز و جرگلان" },
                { value: "مانه و سملقان", title: "مانه و سملقان" }
            ],
            "خراسان جنوبی": [
                { value: "بیرجند", title: "بیرجند" },
                { value: "فردوس", title: "فردوس" },
                { value: "قائن", title: "قائن" },
                { value: "نهبندان", title: "نهبندان" },
                { value: "سربیشه", title: "سربیشه" },
                { value: "درمیان", title: "درمیان" },
                { value: "زیرکوه", title: "زیرکوه" },
                { value: "خوسف", title: "خوسف" },
                { value: "بشرویه", title: "بشرویه" },
                { value: "طبس", title: "طبس" }
            ],
            "چهارمحال و بختیاری": [
                { value: "شهرکرد", title: "شهرکرد" },
                { value: "بروجن", title: "بروجن" },
                { value: "فارسان", title: "فارسان" },
                { value: "لردگان", title: "لردگان" },
                { value: "اردل", title: "اردل" },
                { value: "کوهرنگ", title: "کوهرنگ" },
                { value: "کیار", title: "کیار" },
                { value: "سامان", title: "سامان" },
                { value: "بن", title: "بن" },
                { value: "نافچ", title: "نافچ" }
            ],
            "بوشهر": [
                { value: "بوشهر", title: "بوشهر" },
                { value: "برازجان", title: "برازجان" },
                { value: "گناوه", title: "گناوه" },
                { value: "خارک", title: "خارک" },
                { value: "جم", title: "جم" },
                { value: "دیر", title: "دیر" },
                { value: "کنگان", title: "کنگان" },
                { value: "تنگستان", title: "تنگستان" },
                { value: "دشتستان", title: "دشتستان" },
                { value: "دشتی", title: "دشتی" }
            ],
            "ایلام": [
                { value: "ایلام", title: "ایلام" },
                { value: "دهلران", title: "دهلران" },
                { value: "آبدانان", title: "آبدانان" },
                { value: "دره‌شهر", title: "دره‌شهر" },
                { value: "ایوان", title: "ایوان" },
                { value: "مهران", title: "مهران" },
                { value: "چرداول", title: "چرداول" },
                { value: "ملکشاهی", title: "ملکشاهی" },
                { value: "بدره", title: "بدره" },
                { value: "هلیلان", title: "هلیلان" }
            ],
            "البرز": [
                { value: "کرج", title: "کرج" },
                { value: "فردیس", title: "فردیس" },
                { value: "محمدشهر", title: "محمدشهر" },
                { value: "ماهدشت", title: "ماهدشت" },
                { value: "اشتهارد", title: "اشتهارد" },
                { value: "چهارباغ", title: "چهارباغ" },
                { value: "کمال‌شهر", title: "کمال‌شهر" },
                { value: "مشکین‌دشت", title: "مشکین‌دشت" },
                { value: "ماهدشت", title: "ماهدشت" },
                { value: "محمدشهر", title: "محمدشهر" }
            ],
            "اردبیل": [
                { value: "اردبیل", title: "اردبیل" },
                { value: "پارس‌آباد", title: "پارس‌آباد" },
                { value: "خلخال", title: "خلخال" },
                { value: "مشگین‌شهر", title: "مشگین‌شهر" },
                { value: "بیله‌سوار", title: "بیله‌سوار" },
                { value: "گرمی", title: "گرمی" },
                { value: "نمین", title: "نمین" },
                { value: "نیر", title: "نیر" },
                { value: "کوثر", title: "کوثر" },
                { value: "سرعین", title: "سرعین" }
            ],
            "آذربایجان غربی": [
                { value: "ارومیه", title: "ارومیه" },
                { value: "خوی", title: "خوی" },
                { value: "میاندوآب", title: "میاندوآب" },
                { value: "بوکان", title: "بوکان" },
                { value: "مهاباد", title: "مهاباد" },
                { value: "سلماس", title: "سلماس" },
                { value: "نقده", title: "نقده" },
                { value: "پیرانشهر", title: "پیرانشهر" },
                { value: "سردشت", title: "سردشت" },
                { value: "اشنویه", title: "اشنویه" }
            ],
            "آذربایجان شرقی": [
                { value: "تبریز", title: "تبریز" },
                { value: "مراغه", title: "مراغه" },
                { value: "مرند", title: "مرند" },
                { value: "میانه", title: "میانه" },
                { value: "اهر", title: "اهر" },
                { value: "بناب", title: "بناب" },
                { value: "سراب", title: "سراب" },
                { value: "شبستر", title: "شبستر" },
                { value: "هشترود", title: "هشترود" },
                { value: "کلیبر", title: "کلیبر" }
            ]
        }
    }),

    // Getters (replaces getters in Vuex)
    getters: {
        getCitiesByProvince: (state) => (province) => {
            return state.cities[province] || [];
        },
        getAllCities: (state) => {
            return state.cities;
        }
    }
}); 