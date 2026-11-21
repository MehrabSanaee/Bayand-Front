<template>
  <div class="row">
    <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
      <span class="loader"></span>
    </div>
    <div v-else-if="data.length > 0" class="col-sm-12">
      <div class="row">
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th scope="col" class="text-center align-middle bg-light rounded-end">نام وام</th>
              <th scope="col" class="text-center align-middle bg-light">شماره قسط</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ قسط (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light">موعد قسط</th>
              <th scope="col" class="text-center align-middle bg-light">پاداش / جریمه (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ قابل پرداخت (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">وضعیت</th>
            </tr>
            </thead>
            <tbody >
            <tr v-for="(item,key) in paginatedInstallments" :key="key">
              <td class="text-center align-middle">{{ item.loan_name }}</td>
              <td class="text-center align-middle number-format">{{item.installment_number }}</td>
              <td class="text-center align-middle">{{ $helper.getCurrency(item.amount) }}</td>
              <td class="text-center align-middle number-format">{{ item.due_date }}</td>
              <td class="text-center align-middle" :class="[{'text-success': !item.overdue},{'text-danger':  item.overdue === true}]">{{ item.RW_PL < 0 ? $helper.getCurrency((item.RW_PL * -1)) : $helper.getCurrency((item.RW_PL * 1)) }}</td>
              <td class="py-3">
                <span v-if="item.overdue === true" class="font-size-22 fw-bold d-block text-center">{{ $helper.getCurrency((item.amount + item.RW_PL)) }} </span>
                <span v-else class="font-size-22 fw-bold d-block text-center">{{ $helper.getCurrency((item.amount + item.RW_PL)) }} </span>
                <!--                                <span v-if="item.overdue === true" class="font-size-12 fw-bold d-block text-center">{{ $helper.numberToWords((item.amount + item.RW_PL)) }} ریال</span>-->
                <!--                                <span v-else class="font-size-12 fw-bold d-block text-center">{{ $helper.numberToWords((item.amount + item.RW_PL)) }} ریال</span>-->
              </td>
              <td class="text-center align-middle">
                <template v-if="item.status === 1">
                  <span class="text-success">پرداخت شده</span>
                </template>


                <template v-if="item.status === 0 && item.overdue">
                  <button style="height: 45px !important; line-height: 1;" class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12">
                    پرداخت کنید
                    <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#A92626" size="18"/>
                  </button>
                </template>
                <template v-else-if="item.status === 0 && !item.overdue">
                  <button v-if="item.is_pending && item.is_pending === true" style="height: 45px !important; line-height: 1;" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12">
                    پرداخت کنید
                    <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#0287C3" size="18"/>
                  </button>
                  <button v-else style="height: 45px !important; line-height: 1;" class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12" disabled>
                    در انتظار پرداخت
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
    <div v-else class="col-sm-12 d-flex align-items-center justify-content-center h-100">
      <div class="row w-100">
        <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
          <img src="/images/shapes/empty.webp" style="width: 400px;"  alt="">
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
const auth = useAuthStore();
const isLoading = ref(true);

const {data} = await useFetch('/loan/userInstallments', {
  baseURL: config.public.apiBaseUrl,
  headers: {'Authorization': 'Bearer ' + auth.getToken()}
});

isLoading.value = false;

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

<style>
.loader {
  width: 16px;
  height: 16px;
  box-shadow: 0 30px, 0 -30px;
  border-radius: 4px;
  background: currentColor;
  display: block;
  margin: -50px auto 0;
  position: relative;
  color: #FFF;
  transform: translateY(30px);
  box-sizing: border-box;
  animation: animloader 2s ease infinite;
}
.loader::after,
.loader::before {
  content: '';  
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  box-shadow: 0 30px, 0 -30px;
  border-radius: 4px;
  background: currentColor;
  color: #FFF;
  position: absolute;
  left: 30px;
  top: 0;
  animation: animloader 2s 0.2s ease infinite;
}
.loader::before {
  animation-delay: 0.4s;
  left: 60px;
}

@keyframes animloader {
  0% {
    top: 0;
    color: #3022BB;
  }
  50% {
    top: 30px;
    color: rgba(255, 255, 255, 0.2);
  }
  100% {
    top: 0;
    color: #3022BB;
  }
}
</style>