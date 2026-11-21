<template>
  <div class="row">
    <div class="col-sm-12" v-if="data.length > 0">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="row">
            <div v-for="(item,key) in paginatedInstallments" :key="key" class="col-12 my-2">
              <div class="card border border-light border-dashed border-2">
                <div class="card-body">
                  <div class="row">
                    <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                      <span>
                        <span class="mx-1">موعد قسط:</span>
                        <span class="number-format mx-1 fw-bold">{{ item.due_date.replace(/-/g, '/') }}</span>
                      </span>

                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">نام وام:</span>
                      <span class="number-format mx-1 fw-bold">{{ item.loan_name }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">مبلغ قسط:</span>
                      <span class="number-format mx-1">{{ $helper.getCurrency(item.amount) }} ریال</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">پاداش جریمه:</span>
                      <span :class="[{'text-success': !item.overdue},{'text-danger':  item.overdue === true}]">{{ item.RW_PL < 0 ? $helper.getCurrency((item.RW_PL * -1)) : $helper.getCurrency((item.RW_PL * 1)) }} ریال</span>
                    </div>
                    <div class="col-12 my-2" v-if="item.status !== 1">
                      <span class="mx-1">مبلغ قایل پرداخت:</span>
                      <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency((item.amount + item.RW_PL)) }} ریال</span>
                    </div>
                    <div class="col-12 my-2" v-else>
                      <span class="mx-1">تاریخ پرداخت:</span>
                      <span class="number-format mx-1 fw-bold">{{ convertToJalali(item.payment_date) }} </span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">وضعیت: </span>
                      <template v-if="item.status === 1">
                        <span class="text-success">پرداخت شده</span>
                      </template>


                      <template v-if="item.status === 0 && item.overdue">
                        <button style="height: 40px !important; line-height: 1;" class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12">
                          پرداخت کنید
                          <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#A92626" size="18"/>
                        </button>
                      </template>
                      <template v-else-if="item.status === 0 && !item.overdue">
                        <button v-if="item.is_pending && item.is_pending === true" style="height: 40px !important; line-height: 1;" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12">
                          پرداخت کنید
                          <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#0287C3" size="18"/>
                        </button>
                        <button v-else style="height: 40px !important; line-height: 1;" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12" disabled>
                          در انتظار پرداخت
                        </button>
                      </template>
                    </div>
                  </div>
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
          <img src="/images/shapes/empty.webp" style="width: 400px;"  class="img-fluid w-200-px" alt="">
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <h4>جهت پرداخت اقساط خود به نرم افزار بلوبانک مراجعه کنید.</h4>
        </div>
        <!-- <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
            مشاهده طرح های اعتباری
          </nuxt-link>
        </div> -->
      </div>
    </div>
  </div>
  <detail />
</template>

<script setup>
import detail from '~/pages/account/install/includes/offcanvas/detail.vue'

import moment from "moment-jalaali";

const {$helper} = useNuxtApp();
const router = useRouter();

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const itemsPerPage = ref(10);
const currentPage = ref(1);
const auth = useAuthStore();
const {data} = await useFetch('/loan/userInstallments', {
  baseURL: config.public.apiBaseUrl,
  headers: {'Authorization': 'Bearer ' + auth.getToken()}
});
const paginatedInstallments = computed(() => {
  // Flatten the installments and sort them by due_date
  const allInstallments = data.value.flatMap(loan => loan.installments.map(installment => ({ ...installment, loan_name: loan.loan.name })));
  allInstallments.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

  const start = (currentPage.value - 1) * itemsPerPage.value;
  return allInstallments.slice(start, start + itemsPerPage.value);
});

const hasNextPage = computed(() => {
  return data.value.flatMap(loan => loan.installments).length > currentPage.value * itemsPerPage.value;
});

const currentIndex = (index) => {
  return index + (currentPage.value - 1) * itemsPerPage.value;
};

const nextPage = () => {
  if (hasNextPage.value) {
    currentPage.value++;
  }
};

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
};
</script>