<template>
  <accordion name="accordion">
    <accordion-item :visible="true" :index="0" title="اعتبار دریافت شده">
      <div v-if="data.credit.length > 0" class="row">
        <div class="col-sm-6">
          <div class="card border border-dashed border-1 rounded border-light">
            <div class="card-body">
              <div class="row">
                <div class="col-12 my-2">
                  <div class="row h-100 align-items-start">
                    <div class="col-sm-12 my-2">
                      <span class="mb-2 d-block ">نام وام:</span>
                      <swiper
                          slides-per-view="2"
                          scrollbar
                          space-between="5"
                      >
                        <swiper-slide v-for="(credit, index) in data.credit" :key="index">
                          <button
                              :class="['btn', index === creditIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'text-black', 'mx-2' , 'badge' , 'd-block' , 'w-100' , 'font-size-10']"
                              @click="setCreditButton(index)">
                            <font-icon
                                v-if="index === creditIndex"
                                color="#3022BB"
                                name="check-circle"
                                size="20"
                            ></font-icon>
                            {{ credit.loan_name }}
                          </button>
                        </swiper-slide>
                      </swiper>
                    </div>
                    <div class="col-sm-12 mt-auto">
                      <p class="fw-bold font-size-14 number-format">تاریخ تخصیص اعتبار: {{ convertToJalali(creditData[creditIndex]['created_at']) }}</p>
                      <p class="fw-bold font-size-14 number-format">اعتبار تخصیص داده شده: {{ $helper.getCurrency(creditData[creditIndex]['credit_amount']) }} ريال</p>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12 my-1">
                      <button class="btn btn-primary btn-lg py-2 bg-primary-subtle text-dark fw-bold border-0 w-100">
                        <div class="d-flex align-items-center justify-content-between" style="margin-top: -5px;">
                          <span class="font-size-14">اعتبار خرج شده: </span>
                          <span class="font-size-14 number-format">{{
                              $helper.getCurrency(creditData[creditIndex]['use_amount'])
                            }} ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end"
                             style="margin-top: -17px;">{{ $helper.numberToWords(creditData[creditIndex]['use_amount'] / 10) }} تومان
                        </div>
                      </button>
                    </div>
                    <div class="col-sm-12 my-1">
                      <button
                          class="btn btn-primary btn-lg py-2 border-0 text-white w-100">
                        <div class="d-flex align-items-center justify-content-between" style="margin-top: -5px;">
                          <span class="font-size-14">اعتبار باقیمانده: </span>
                          <span class="font-size-14 number-format">{{
                              $helper.getCurrency(creditData[creditIndex]['credit_amount'] - creditData[creditIndex]['use_amount'])
                            }} ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end"
                             style="margin-top: -17px;">{{ $helper.numberToWords((creditData[creditIndex]['credit_amount'] - creditData[creditIndex]['use_amount']) / 10) }} تومان
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 mt-2">
                  <button class="btn btn-warning text-dark d-block w-100 font-size-14" @click="$router.push('/account/store')"
                          style="height: 45px !important;line-height: 20px;">
                    فروشگاه های پذیرنده
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row text-center" v-else>
        <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
        <span class="px-3 font-size-15 text-danger">
                    اعتباری هنوز به شما تخصیص داده نشده است
                    </span>
      </div>
    </accordion-item>
    <accordion-item :visible="false" :index="1" title="تراکنش ها">
      <div class="row">
        <div class="col-sm-12" v-if="data.transaction.length > 0">
          <div class="row" v-for="(item, index) in filteredTransactions" :key="index">
            <div v-for="transaction in item" :key="transaction.id" class="col-12 my-2">
              <div class="card border border-light border-dashed border-2">
                <div class="card-body">
                  <div class="row">
                    <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                      <span>
                        <span class="mx-1">تاریخ:</span>
                        <span class="number-format mx-1 fw-bold">{{ convertToJalali(transaction.created_at) }}</span>
                      </span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">وام:</span>
                      <span class="number-format mx-1 fw-bold">{{ transaction.loan_name }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">شناسه تراکنش: </span>
                      <span class="number-format mx-1 fw-bold">{{ transaction.id }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">مبلغ:</span>
                      <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency(transaction.amount || 0) }} ریال</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">شرح: </span>
                      <span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">{{ transaction.pay_for }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center h-100" v-else>
          <div class="row w-100">
            <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
              <img src="/images/shapes/empty.webp" style="width: 400px;"  alt="">
            </div>
            <div class="col-sm-12 d-flex align-items-center justify-content-center">
              <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
            </div>
            <div class="col-sm-12 d-flex align-items-center justify-content-center text-center">
              <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
            </div>
            <div class="col-sm-12 d-flex align-items-center justify-content-center mb-2">
              <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
                مشاهده طرح های اعتباری
              </nuxt-link>
            </div>
          </div>
        </div>
      </div>
      <detail />
      <filter-box />
    </accordion-item>
  </accordion>
</template>

<script setup>
import detail from '~/pages/account/transaction/includes/offcanvas/detail.vue'
import filterBox from '~/pages/account/transaction/includes/offcanvas/filter.vue'
import {Swiper, SwiperSlide} from "swiper/vue";
import moment from "moment-jalaali";

defineProps({
  data: Object,
});
const meta = reactive({
  filter: 'all',
  date: {
    from: '',
    to: ''
  },
  selectedLoan: ''
});
const {$helper} = useNuxtApp();

const router = useRouter();

const config = useRuntimeConfig();        //Use nuxt.config for get base URL

const creditData = ref(null);
const auth = useAuthStore();
const {data} = await useFetch('/loan/userCredit', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    Authorization: `Bearer ${auth.getToken()}`
  }
});
if (data.value.credit){
  creditData.value = data.value.credit;
} else {
  creditData.value = null;
}

const creditIndex = ref(0);
const setCreditButton = (index) => {
  creditIndex.value = index;
}

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};

const filteredTransactions = computed(() => {
  let transactions = data.value.transaction;

  if (meta.selectedLoan) {
    transactions = transactions.filter(item => item.some(transaction => transaction.credit_id === meta.selectedLoan));
  }

  if (meta.date.from && meta.date.to) {
    const fromDate = moment(meta.date.from, 'jYYYY/jMM/jDD').format('YYYY-MM-DD');
    const toDate = moment(meta.date.to, 'jYYYY/jMM/jDD').format('YYYY-MM-DD');

    transactions = transactions.filter(item => item.some(transaction => {
      const transactionDate = moment(transaction.created_at, 'YYYY-MM-DD');
      return transactionDate.isBetween(fromDate, toDate, null, '[]');
    }));
  }

  //Sort by created at date
  transactions.forEach(item => {
    item.sort((a, b) => {
      const dateA = moment(a.created_at, 'YYYY-MM-DD');
      const dateB = moment(b.created_at, 'YYYY-MM-DD');
      return dateB.diff(dateA);
    });
  });

  return transactions;
});

</script>
