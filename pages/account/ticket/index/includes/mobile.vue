<template>
  <div class="row">
    <div class="col-sm-12 mb-4">
      <div class="row d-flex align-items-center justify-content-end">
        <div class="col-sm-2">
          <nuxt-link to="/account/ticket/create" class="btn btn-primary btn-lg py-3 d-block w-100 font-size-13" style="line-height: 20px;">
            <span>ثبت تیکت جدید</span>
            <font-icon name="plus-circle" type="regular" color="#FFF" size="20" class="me-2" />
          </nuxt-link>
        </div>
      </div>
    </div>
    <div class="col-sm-12 my-2" v-if="data.length > 0">
      <div class="row">
        <div v-for="(item,index) in data" :key="index" class="col-12 my-2">
          <div class="card border border-light border-dashed border-1">
            <div class="card-body">
              <div class="row">
                <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                      <span>
                        <span class="mx-1">تاریخ:</span>
                        <span class="number-format mx-1 fw-bold">{{ convertToJalali(item.created_at) }}</span>
                      </span>
                  <nuxt-link :to="{path : '/account/ticket/chat' , query : {id : item.id}}">
                    <span class="font-size-10 text-primary">
                      جزئیات
                      <i class="fa fa-chevron-left align-middle font-size-8"></i>
                    </span>
                  </nuxt-link>
                </div>
                <div class="col-12 my-2">
                  <span class="mx-1">عنوان:</span>
                  <span class="number-format mx-1 fw-bold">{{ item.subject }}</span>
                </div>
                <div class="col-12 my-2">
                  <span class="mx-1">شناسه تیکت: </span>
                  <span class="number-format mx-1 fw-bold">{{ item.id }}</span>
                </div>
                <div class="col-12 my-2">
                  <span class="mx-1">وضعیت تیکت: </span>
                  <template v-if="item.status == '1'">
                    <span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار پاسخ</span>
                  </template>
                  <template v-if="item.status == '2'">
                    <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">پاسخ داده شده</span>
                  </template>
                  <template v-if="item.status == '3'">
                    <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">بسته شده</span>
                  </template>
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
          <h4>شما هنوز تیکتی ثبت نکرده‌اید.</h4>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <p>با استفاده از دکمه ثبت تیکت جدید می توانید اقدام به ثبت تیکت نمایید.</p>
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
