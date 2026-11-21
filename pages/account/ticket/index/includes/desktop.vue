<template>
  <div class="row">
    <div class="col-sm-12 mb-4">
      <div class="row d-flex align-items-center justify-content-end">
        <div class="col-sm-2">
          <nuxt-link to="/account/ticket/create" class="btn btn-primary btn-lg d-block w-100 font-size-13">
            <span>ثبت تیکت جدید</span>
            <font-icon name="plus-circle" type="regular" color="#FFF" size="20" class="me-2" />
          </nuxt-link>
        </div>
      </div>
    </div>
    <div class="col-sm-12 my-2" v-if="data.length > 0">
      <div class="row">
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th scope="col" class="text-center align-middle bg-light rounded-end">شماره تیکت</th>
              <th scope="col" class="text-center align-middle bg-light">عنوان</th>
              <th scope="col" class="text-center align-middle bg-light">تاریخ آخرین پیام</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">وضعیت</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">جزئیات</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item,index) in data" :key="index">
              <td class="text-center align-middle py-3">{{ item.id }}</td>
              <td class="text-center align-middle py-3 number-format">{{ item.subject }}</td>
              <td class="text-center align-middle py-3 number-format">{{ convertToJalali(item.created_at) }}</td>
              <td class="text-center align-middle">
                <template v-if="item.status == '1'">
                  <span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار پاسخ</span>
                </template>
                <template v-if="item.status == '2'">
                  <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">پاسخ داده شده</span>
                </template>
                <template v-if="item.status == '3'">
                  <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">بسته شده</span>
                </template>
              </td>
              <td class="text-center align-middle py-3">
                <nuxt-link :to="{path : '/account/ticket/chat' , query : {id : item.id}}">
                  <font-icon name="eye" type="regular" color="#837AD6" size="25" />
                </nuxt-link>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12">
          <div class="row">
            <div class="col-sm-2 d-flex align-items-center justify-content-between">
              <label for="number" class="font-size-12 w-200-px">تعداد در صفحه</label>
              <select class="form-select" id="number">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
            <div class="col-sm-1 d-flex align-items-center justify-content-start">
              <button class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px  d-flex align-items-center justify-content-center mx-1">
                <i class="fa fa-chevron-right" style="font-size: 12px;"></i>
              </button>
              <button class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px  d-flex align-items-center justify-content-center mx-1">
                <i class="fa fa-chevron-left" style="font-size: 12px;"></i>
              </button>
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
            <h4>شما هنوز تیکت ثبت شده ای ندارید.</h4>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <p>از دکمه بالای صفحه جهت افزودن تیکت استفاده کنید.</p>
          </div>

        </div>
    </div>
  </div>
</template>

<script setup>

import moment from "moment-jalaali";
defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const auth = useAuthStore();
const { data } = await useFetch('/support/tickets', {
  baseURL: config.public.apiBaseUrl,
  headers: { 'Authorization': `Bearer ${auth.getToken()}` }
});
const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};

</script>
