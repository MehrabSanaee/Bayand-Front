<template>
  <div class="row">
    <div class="col-sm-12 d-flex align-items-center justify-content-center h-100">
      <div class="row w-100">
        <div class="col-sm-10 m-auto">
          <div class="row">
            <div class="col-sm-12 my-2 d-flex align-items-center justify-content-end">
              <nuxt-link class="text-primary fw-bold">
                <font-icon color="#3022BB" name="angle-right-circle" size="20" type="regular"></font-icon>
                ارسال
              </nuxt-link>
            </div>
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
                          <div class="alert alert-info border-0 shadow-sm"
                               role="alert">
                            <p>
                              <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
                              <span class="px-3 font-size-14">احراز هویت سطح یک نیازمند ارسال تصویر پشت و روی کارت ملی و افزودن آدرس محل سکونت است.</span>
                            </p>
                            <p>
                              <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
                              <span class="px-3 font-size-14">احراز هویت سطح دو نیازمند ارسال فرم تکمیل ثبت نام سامانه ثنا است.</span>
                            </p>
                          </div>
                          <div>
                            <span class="badge d-block my-2 bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">احراز سطح یک</span>
                            <span class="badge d-block my-2 bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار احراز سطح دو</span>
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
                              <span class="fw-bold">امید هاشمی نژاد</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>نام پدر</span>
                              <span class="fw-bold">هاشم</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>کدملی</span>
                              <span class="fw-bold number-format">0014497229</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>تاریخ تولد</span>
                              <span class="fw-bold number-format">1369/01/01</span>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0" data-bs-target="#mobileModal"
                               data-bs-toggle="modal">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>شماره موبایل</span>
                              <div>
                                <span
                                    class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                <span class="fw-bold">
                                <span class="number-format">
                                  09121234567
                                </span>
                                <font-icon class="align-top me-1" color="#837AD6" name="edit" size="20" type="regular"/>
                              </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0" data-bs-target="#addressModal"
                               data-bs-toggle="modal">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>آدرس محل سکونت</span>
                              <div>

                                <span
                                    class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار تایید کارشناس</span>
                                <span
                                    class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                <span>
                                <span class="font-size-12">
                                  افزودن آدرس
                                </span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="row">
                            <div class="col-sm-12">
                              <div class="card bg-light shadow-sm border-0" data-bs-target="#imageModal"
                                   data-bs-toggle="modal">
                                <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                                  <span>تصویر رو و پشت کارت ملی</span>
                                  <div>
                                <span
                                    class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار تایید کارشناس</span>
                                    <span
                                        class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                    <span>
                                <span class="font-size-12">
                                  ارسال تصویر
                                </span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="col-sm-12">
                              <div class="row">
                                <div class="col-sm-3">
                                  <img src="/images/" class="img-fluid" alt="">
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-6 my-2">
                          <div class="card bg-light shadow-sm border-0">
                            <div class="card-body d-flex align-items-center justify-content-between rounded py-3">
                              <span>فرم تکمیل ثبت نام ثنا</span>
                              <div>
                                <span
                                    class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">در انتظار تایید کارشناس</span>
                                <span
                                    class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">تایید شده</span>
                                <span>
                                <span class="font-size-12">
                                  ارسال تصویر
                                </span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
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
        </div>
      </div>
    </div>
  </div>

  <mobile-modal/>
  <address-modal/>
  <image-modal/>
</template>

<script setup>
import MobileModal from "~/pages/account/edit/includes/modal/phone.vue";
import AddressModal from "~/pages/account/edit/includes/modal/address.vue";
import ImageModal from "~/pages/account/edit/includes/modal/image.vue";

defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();

const router = useRouter();

</script>
