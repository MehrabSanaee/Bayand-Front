<template>
  <accordion name="accordion">
    <accordion-item :index="0" :visible="true" title="اعتبار دریافت شده">
      <div class="row" v-if="data.credit.length > 0">
        <div class="col-sm-6 mt-4"  v-for="(item, index) in data.credit" :key="index">
          <div class="card border border-dashed border-1 rounded border-light">
            <div class="card-body">
              <div class="row">
                <div class="col-sm-8">
                  <div class="row h-100 align-items-start">
                    <div class="col-sm-12">
                      <p class="fw-bold font-size-14 number-format">نام وام: بالون</p>
                      <p class="fw-bold font-size-14 number-format">اعتبار تخصیص داده شده: {{$helper.getCurrency(item['credit_amount'])}} ريال</p>
                      <p class="fw-bold font-size-14 number-format">تاریخ تخصیص اعتبار: {{convertToJalali(item['created_at'])}}</p>
                    </div>
                  </div>
                </div>
                <div class="col-sm-4">
                  <div class="mb-2">
                    <progress-bar style="width: 120px;height: 120px;" :value="item['percentage']"/>
                  </div>
                  <div class="d-flex align-items-center justify-content-around">
                  <span class="font-size-10 d-flex align-items-center">
                    <i class="w-10-px h-10-px d-block rounded-circle bg-primary mx-1"></i>
                    اعتبار باقیمانده
                  </span>
                    <span class="font-size-10 d-flex align-items-center">
                    <i class="w-10-px h-10-px d-block rounded-circle bg-primary-subtle mx-1"></i>
                    اعتبار خرج شده
                  </span>
                  </div>
                </div>
                <div class="col-sm-12 mt-2">
                  <button class="btn btn-warning text-dark d-block w-100 font-size-14"  @click="$router.push('/account/store')"
                          style="height: 45px !important;line-height: 20px;">
                    فروشگاه های پذیرنده
                  </button>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-6">
                      <button class="btn btn-primary btn-lg py-2 bg-primary-subtle text-dark fw-bold border-0 w-100">
                        <div class="d-flex align-items-center justify-content-between" style="margin-top: -5px;">
                          <span class="font-size-14">اعتبار خرج شده: </span>
                          <span class="font-size-14 number-format">{{ $helper.getCurrency(item['use_amount']) }} ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end"
                             style="margin-top: -17px;">{{ $helper.getCurrency((item['use_amount'] / 10)) }} تومان
                        </div>
                      </button>
                    </div>
                    <div class="col-sm-6">
                      <button
                          class="btn btn-primary btn-lg py-2 border-0 text-white w-100">
                        <div class="d-flex align-items-center justify-content-between" style="margin-top: -5px;">
                          <span class="font-size-14">اعتبار باقیمانده: </span>
                          <span class="font-size-14 number-format">{{$helper.getCurrency(item['credit_amount'] - item['use_amount'])}} ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end"
                             style="margin-top: -17px;">{{ $helper.numberToWords(((item['credit_amount'] - item['use_amount']) / 10)) }} تومان
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                <!--                <div class="col-sm-12 my-2">-->
                <!--                  <button class="btn btn-primary btn-lg d-block w-100 font-size-14">درخواست وام جدید</button>-->
                <!--                </div>-->
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="col-sm-12 d-flex align-items-center justify-content-center h-100">
        <div class="row w-100">
          <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
            <img src="/images/shapes/empty.webp" style="width: 400px;"  alt="">
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center mb-2">
            <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
              مشاهده طرح های اعتباری
            </nuxt-link>
          </div>
        </div>
      </div>
    </accordion-item>
    <accordion-item :index="1" :visible="false" title="تراکنش">

      <div v-if="data.transaction.length > 0" class="row my-4">

        <div class="col-sm-12 mb-5">
          <div class="row">
            <div class="col-sm-5 offset-1 d-flex align-items-center justify-content-start">
              <label class="font-size-14 fw-bold w-100-px" for="number">فیلتر وام:</label>
              <select name="filterSelect" id="filterSelect" v-model="meta.selectedLoan" style="width: 200px; border: 1px solid #dee2e6; border-radius: .5rem; padding: 0.375rem 0.75rem;">
                <option value="">همه</option>
                <option v-for="item in data.credit" :key="item.id" :value="item.credit_id">{{item.loan_name}}</option>
              </select>

            </div>

            <div class="col-sm-6 d-flex align-items-center justify-content-end">
              <span class="font-size-14"> تاریخ: </span>

              <div class="input-group border border-1 rounded mx-2 w-200-px" style="padding: 2px;">
                      <span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">
                        <font-icon color="#DDD" name="calendar" size="25" type="regular"></font-icon>
                      </span>

                <input id="date-from"  v-model="meta.date.from" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">

                <date-picker
                    v-model="meta.date.from"
                    :display-format="'jYYYY/jMM/jDD'"
                    custom-input="#date-from"
                    color="#3022BB"
                />
              </div>
              <span>تا</span>
              <div class="input-group border border-1 rounded mx-2 w-200-px" style="padding: 2px;">
                      <span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">
                        <font-icon color="#DDD" name="calendar" size="25" type="regular"></font-icon>
                      </span>
                <input id="date-to"  v-model="meta.date.to" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">

                <date-picker
                    v-model="meta.date.to"
                    :display-format="'jYYYY/jMM/jDD'"
                    custom-input="#date-to"
                    color="#3022BB"
                />
              </div>
            </div>

          </div>
        </div>
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th class="text-center align-middle bg-light rounded-end" scope="col">شماره تراکنش</th>
              <th class="text-center align-middle bg-light" scope="col">نام وام</th>
              <th class="text-center align-middle bg-light" scope="col">تاریخ</th>
              <th class="text-center align-middle bg-light" scope="col">مبلغ (ریال)</th>
              <th class="text-center align-middle bg-light rounded-start" scope="col">شرح</th>
            </tr>
            </thead>
            <tbody>
            <template v-for="(item, index) in filteredTransactions" :key="index">
              <tr v-for="transaction in item" :key="transaction.id">
                <td class="text-center align-middle py-3 border-0 border-bottom border-2">{{ transaction.id }}</td>
                <td class="text-center align-middle py-3 border-0 border-bottom border-2">{{ transaction.loan_name }}</td>
                <td class="text-center align-middle py-3 border-0 border-bottom border-2">{{ convertToJalali(transaction.created_at) }}</td>
                <td class="text-center align-middle py-3 border-0 border-bottom border-2">{{ $helper.getCurrency(transaction.amount || 0) }}</td>
                <td class="text-center align-middle py-3 border-0 border-bottom border-2">{{ transaction.pay_for }}</td>
              </tr>
            </template>
            </tbody>
          </table>
        </div>
      </div>
      <div v-else class="col-sm-12 d-flex align-items-center justify-content-center h-100">
        <div class="row w-100">
          <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
            <img src="/images/shapes/empty.svg" alt="">
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center mb-2">
            <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
              مشاهده طرح های اعتباری
            </nuxt-link>
          </div>
        </div>
      </div>


    </accordion-item>
  </accordion>
</template>

<script setup>

import ProgressBar from "~/components/progressBar.vue";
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

const { $helper } = useNuxtApp();
const config = useRuntimeConfig();
const auth = useAuthStore();

const router = useRouter();
const {data} = await useFetch('/loan/userCredit', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    Authorization: `Bearer ${auth.getToken()}`
  }
});

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};

const dropdownItems = computed(() => {
  return data.value.credit.map(credit => ({
    title: credit.loan_name,
    value: credit.id
  }));
});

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

