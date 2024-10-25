<template>
  <div class="row">
    <div class="col-sm-12" v-if="data.length > 0">
      <div class="row">
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th scope="col" class="text-center align-middle bg-light rounded-end">نام وام</th>
              <th scope="col" class="text-center align-middle bg-light">شماره قسط</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ قسط (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light">موعد قسط</th>
              <th scope="col" class="text-center align-middle bg-light">پاداش / جریمه</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ قابل پرداخت (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">وضعیت</th>
            </tr>
            </thead>
            <tbody v-for="(loan,index) in data" :key="index">
            <tr v-for="(item,key) in paginatedInstallments" :key="key">
              <td class="text-center align-middle">{{ loan.loan.name }}</td>
              <td class="text-center align-middle number-format">{{currentIndex(key) + 1 }}</td>
              <td class="text-center align-middle">{{ $helper.getCurrency(item.amount) }}</td>
              <td class="text-center align-middle number-format">{{ convertToJalali(item.due_date) }}</td>
              <td class="text-center align-middle" :class="[{'text-success': item.overdue === false},{'text-danger':  item.overdue === true}]">{{ !item.overdue ? '-'  : 'عدد جریمه' }}</td>
              <td class="d-flex align-items-center justify-content-center flex-column py-3">
                <span class="font-size-22 fw-bold">{{ $helper.getCurrency(item.amount) }} </span>
                <span class="font-size-12 fw-bold">{{ $helper.numberToWords(item.amount / 10) }} تومان</span>
              </td>
              <td class="text-center align-middle">
                <template v-if="item.status === 1">
                  <span class="text-success">پرداخت شده</span>
                </template>

                <template v-if="item.is_pending === true">
                  <button class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12">
                    پرداخت کنید
                    <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#0287C3" size="18"/>
                  </button>
                </template>
                <template v-if="item.status === 0 && !item.is_pending">
                  <button class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12">
                    پرداخت کنید
                    <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#A92626" size="18"/>
                  </button>
                </template>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12">
          <div class="row">
            <div class="col-sm-2 d-flex align-items-center justify-content-between">
              <label for="number" class="font-size-12 w-200-px">تعداد در صفحه</label>
              <select class="form-select" id="number" v-model="itemsPerPage" >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
            <div class="col-sm-1 d-flex align-items-center justify-content-start">
              <font-icon @click="prevPage" v-if="currentPage > 1" class="mx-1" name="angle-left-circle" type="regular" size="25" color="#837AD6" style="transform: rotate(180deg);"></font-icon>
              <font-icon @click="prevPage" v-else class="mx-1" name="angle-left-circle" type="regular" size="25" color="gray" style="transform: rotate(180deg);"></font-icon>
              <font-icon @click="nextPage" v-if="hasNextPage" class="mx-1" name="angle-right-circle" type="regular" size="25" color="#837AD6" style="transform: rotate(180deg);"></font-icon>
              <font-icon @click="nextPage" v-else class="mx-1" name="angle-right-circle" type="regular" size="25" color="gray" style="transform: rotate(180deg);"></font-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-12 d-flex align-items-center justify-content-center h-100" v-else>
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
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <button class="btn btn-primary btn-lg font-size-14">مشاهده طرح های اعتباری</button>
          </div>
        </div>
    </div>
  </div>
</template>

<script setup>

import moment from "moment-jalaali";

const {$helper} = useNuxtApp();
const router = useRouter();

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const itemsPerPage = ref(10);
const currentPage = ref(1);
const { data } = await useFetch('/loan/userInstallments', { baseURL: config.public.apiBaseUrl });

const paginatedInstallments = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return data.value.flatMap(loan => loan.installments).slice(start, start + itemsPerPage.value);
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
