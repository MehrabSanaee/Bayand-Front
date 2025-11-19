<template>
  <div class="row">
    <div class="col-sm-12 d-flex align-items-center justify-content-center h-100">
      <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
        <span class="loader"></span>
      </div>
      <div v-else class="row w-100">
        <div class="col-sm-10 m-auto">
          <div class="row">

            <div class="col-sm-12 my-2">
              <div class="card shadow-sm">
                <div class="card-body">
                  <div class="row">
                    <div class="col-sm-12 my-2">
                      <div class="row">
                        <div class="col-sm-2">
                          <img alt="" src="/images/user.svg">
                        </div>
                        <div class="col-sm-10 d-flex align-items-start justify-content-between">
                          <div class="alert alert-info border-0"
                               role="alert">
                            <p>
                              <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
                              <span class="px-3 font-size-14">احراز هویت سطح یک نیازمند ارسال تصویر پشت و روی کارت ملی و افزودن آدرس محل سکونت است.</span>
                            </p>
                            <!-- <p>
                              <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
                              <span class="px-3 font-size-14">احراز هویت سطح دو نیازمند ارسال فرم تکمیل ثبت نام سامانه ثنا است.</span>
                            </p> -->
                          </div>
                          <div>
                            <span class="badge d-block my-2 bg-success-subtle border-success text-success fw-light rounded-pill border-1 border" v-if="data.data.user.auth_level == 1">احراز سطح یک</span>
                            <span class="badge d-block my-2 bg-success-subtle border-success text-success fw-light rounded-pill border-1 border" v-if="data.data.user.auth_level == 2">احراز سطح دو</span>
                            <!-- <span class="badge d-block my-2 bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border" v-if="data.data.user.auth_level == 0 && data.data.address.status && data.data.address.status !== 0 && data.data.card_status !== 0">در انتظار ارسال مدارک توسط کاربر</span>
                            <span class="badge d-block my-2 bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border" v-if="data.data.user.auth_level == 0 && data.data.address.status && data.data.address.status === 0 && data.data.card_status === 0">در انتظار تایید کارشناس</span> -->

                            <span class="badge d-block my-2 bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border" v-if="data.data.user.auth_level == 1 && data.data.sana_status == 0">در انتظار احراز سطح دو</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-12 my-2">
                      <div class="row">
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>نام و نام خانوادگی</span>
                              <span class="fw-bold">{{data.data.user.fname}} {{data.data.user.lname}}</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>نام پدر</span>
                              <span v-if="data.data.user.dad_name" class="fw-bold">{{data.data.user.dad_name}}</span>
                              <span v-else class="fw-bold">--</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>کدملی</span>
                              <span class="fw-bold number-format">{{data.data.user.national_id}}</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>تاریخ تولد</span>
                              <span class="fw-bold number-format">{{data.data.user.brith_date}}</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>شماره موبایل</span>
                              <div>
                                <span class="fw-bold">
                                <span class="number-format">
                                  {{data.data.user.phone}}
                                </span>
                              
                                <font-icon  
                                data-bs-target="#mobileModal" 
                                data-bs-toggle="modal" class="align-top me-1" color="#837AD6" name="edit" size="20"
                                style="cursor: pointer;"
                                type="regular"/>
                              </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0" >
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>آدرس محل سکونت<span style="color: red; font-size: 12px;" v-if="!data.data.address"> (سطح 1) </span></span>
                              <div>

                                <span  v-if="data.data.address && data.data.address.status === 0"
                                    class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار تایید کارشناس</span>
                                <span  v-if="data.data.address && data.data.address.status === 1"
                                    class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                <span>
                                <span data-bs-target="#addressModal"
                                      data-bs-toggle="modal" class="font-size-12" v-if="!data.data.address">
                                  افزودن آدرس
                                </span>
                                <font-icon v-if="!data.data.address" class="align-top me-1" color="#837AD6" name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="row">
                            <div class="col-sm-12">

                              <div class="card bg-light shadow-sm border-0" >
                                <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                                  <span>تصویر رو و پشت کارت ملی<span style="color: red; font-size: 12px;" v-if="data.data.card_status == null"> (سطح 1) </span></span>
                                  <div>
                                <span v-if="data.data.card_status === 0"
                                      class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار تایید کارشناس</span>
                                    <span v-if="data.data.card_status === 1"
                                          class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                    <span>
                                <span data-bs-target="#imageModal"
                                      data-bs-toggle="modal" v-if="data.data.card_status == null" class="font-size-12">
                                  ارسال تصویر
                                </span>
                                <font-icon v-if="data.data.card_status == null" class="align-top me-1" color="#837AD6"
                                           name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>

                        <!-- <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0" >
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>فرم تکمیل ثبت نام ثنا<span style="color: red; font-size: 12px;" v-if="data.data.sana_status == null"> (سطح 2) </span></span>
                              <div>
                                 <span v-if="data.data.sana_status === 0"
                                       class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار تایید کارشناس</span>
                                <span v-if="data.data.sana_status === 1"
                                      class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                <span>
                                <span data-bs-target="#sanaModal"
                                      data-bs-toggle="modal" v-if="data.data.sana_status == null" class="font-size-12">
                                  ارسال تصویر
                                </span>
                                <font-icon v-if="data.data.sana_status == null" class="align-top me-1" color="#837AD6"
                                           name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
                              </div>
                            </div>
                          </div>
                        </div> -->
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <address-modal @send="reload"/>
  <image-modal @done="reload"/>
  <sana-modal @done="reload"/>
  <mobile-modal @done="reload"/>
</template>

<script setup>
import MobileModal from "~/pages/account/edit/includes/modal/phone.vue";
import AddressModal from "~/pages/account/edit/includes/modal/address.vue";
import ImageModal from "~/pages/account/edit/includes/modal/image.vue";
import SanaModal from "~/pages/account/edit/includes/modal/sana.vue";

const props = defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();

const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const auth = useAuthStore();
const isLoading = ref(true);

const reload = async () => {
  isLoading.value = true;
  try {
    const response = await useFetch('/profile/userData', {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    props.data.data = response.data;
    
    // حذف المان modal-backdrop
    const modalBackdrops = document.getElementsByClassName('modal-backdrop');
    while (modalBackdrops.length > 0) {
      modalBackdrops[0].remove();
    }
    // حذف کلاس modal-open از body
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  isLoading.value = false;
});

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
