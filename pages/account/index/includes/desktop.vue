<template>
  <div class="row">
    <div class="col-sm-10 m-auto">
      <div class="row">
        <div class="col-sm-6 my-3">
          <dash-box :show="false" image="/images/shapes/money-bag.svg" text="درخواست وام جدید">
            <div class="row">
              <div class="col-sm-12">
                <div class="alert alert-info border-0 d-flex align-items-start justify-content-between"
                     role="alert">
                  <font-icon color="#03A9F4" class="mt-1" name="info-circle" size="25" type="regular"/>
                  <span class="px-3 font-size-14">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span>
                </div>
              </div>
              <div class="col-sm-12 my-2">
                <p class="text-center">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ</p>
              </div>
              <div class="col-sm-12">
                <button class="btn btn-primary btn-lg d-block w-100 font-size-14">درخواست وام جدید</button>
              </div>
            </div>
          </dash-box>
        </div>
        <div class="col-sm-6 my-3">
          <dash-box :show="false" image="/images/shapes/currency-briefcase.svg" text="وضعیت اعتبار">
            <div class="row">
              <div class="col-sm-8">
                <div class="row h-100 align-items-start">
                  <div class="col-sm-12">
                    <span class="mb-2 d-block ">نام وام:</span>
                    <swiper
                        slides-per-view="3"
                        scrollbar
                        space-between="10"
                    >
                      <swiper-slide>
                        <button class="btn btn-outline-primary btn-sm bg-primary-subtle py-2 text-black mx-2 d-block w-100 font-size-10">
                          <font-icon color="#3022BB" name="check-circle" size="15"></font-icon>
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                    </swiper>
                  </div>
                  <div class="col-sm-12 mt-auto">
                    <p class="fw-bold font-size-13 number-format">اعتبار تخصیص داده شده: 10.000.000.000 ريال</p>
                  </div>
                </div>

              </div>
              <div class="col-sm-4">
                <div class="mb-2">
                  <progress-bar value="40" style="width: 120px;height: 120px;"/>
                </div>
                <div class="d-flex align-items-center justify-content-between">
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
              <div class="col-sm-12 my-2">
                <div class="row">
                  <div class="col-sm-6">
                    <button
                        class="btn btn-primary btn-lg py-2 bg-primary-subtle border-0 d-flex align-items-center text-dark justify-content-between w-100">
                      <span class="font-size-16">اعتبار خرج شده: </span>
                      <span class="font-size-14 number-format">200.000.000 ريال</span>
                    </button>
                  </div>
                  <div class="col-sm-6">
                    <button
                        class="btn btn-primary btn-lg py-2 border-0 d-flex align-items-center text-white justify-content-between w-100">
                      <span class="font-size-16">اعتبار باقیمانده: </span>
                      <span class="font-size-14 number-format">800.000.000 ريال</span>
                    </button>
                  </div>
                </div>
              </div>
              <div class="col-sm-12 my-2">
                <button class="btn btn-primary btn-lg d-block w-100 font-size-14">درخواست وام جدید</button>
              </div>
            </div>
          </dash-box>
        </div>
        <div class="col-sm-6 my-3">
          <dash-box :show="false" image="/images/shapes/dollar-suitcase.svg" text="وام‌های در دست اقدام">
            <div class="row">
              <div class="col-sm-12">
                <div class="row">
                  <div class="col-sm-12 my-2">
                    <span class="mb-2 d-block ">نام وام:</span>
                    <swiper
                        slides-per-view="4"
                        scrollbar
                        space-between="10"
                    >
                      <swiper-slide>
                        <button class="btn btn-outline-primary btn-sm bg-primary-subtle py-2 text-black mx-2 d-block w-100 font-size-10">
                          <font-icon color="#3022BB" name="check-circle" size="15"></font-icon>
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                    </swiper>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">تاریخ اعطای اعتبار:</span>
                    <span class="fw-bold mx-2 font-size-14 number-format">1403/01/01</span>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">
                      وضعیت:
                    </span>
                    <h6 class="m-0 mx-2 d-inline-block">
                      <span class="badge bg-info-subtle border-info text-info fw-light rounded-pill border-1 border">در دست اقدام</span>
                    </h6>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">میزان وام درخواستی:</span>
                    <span class="fw-bold mx-2 font-size-14 number-format">1.000.000.000 ريال</span>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">مبلغ هر قسط:</span>
                    <span class="fw-bold mx-2 font-size-14 number-format">10.000.000 ريال</span>
                  </div>
                </div>
              </div>
              <div class="col-sm-12 my-2">
                <div class="row">
                  <div class="col-sm-6">
                    <button class="btn btn-outline-danger btn-lg d-block w-100 font-size-14">
                      <font-icon name="trash" size="15" type="regular" color="#D32F2F" class="mb-3" />
                      حذف درخواست
                    </button>
                  </div>
                  <div class="col-sm-6">
                    <button class="btn btn-primary btn-lg d-block w-100 font-size-14">پرداخت</button>
                  </div>
                </div>
              </div>
            </div>
          </dash-box>
        </div>
        <div class="col-sm-6 my-3">
          <dash-box :show="false"  image="/images/shapes/money-withdrawal.svg" text="وام های فعال">
            <div class="row">
              <div class="col-sm-12">
                <div class="row">
                  <div class="col-sm-12 my-2">
                    <span class="mb-2 d-block ">نام وام:</span>
                    <swiper
                        slides-per-view="4"
                        scrollbar
                        space-between="10"
                    >
                      <swiper-slide>
                        <button class="btn btn-outline-primary btn-sm bg-primary-subtle py-2 text-black mx-2 d-block w-100 font-size-10">
                          <font-icon color="#3022BB" name="check-circle" size="15"></font-icon>
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                      <swiper-slide>
                        <button class="btn btn-outline-light disabled btn-sm text-black py-2 mx-2 d-block w-100 font-size-10">
                          وام مهربانی ملت
                        </button>
                      </swiper-slide>
                    </swiper>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">تاریخ اعطای اعتبار:</span>
                    <span class="fw-bold mx-2 font-size-14 number-format">1403/01/01</span>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">
                      وضعیت:
                    </span>
                    <h6 class="m-0 mx-2 d-inline-block">
                      <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">فعال</span>
                    </h6>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">میزان وام تخصیص داده شده:</span>
                    <span class="fw-bold mx-2 font-size-14 number-format">1.000.000.000 ريال</span>
                  </div>
                  <div class="col-sm-12 my-2">
                    <span class="font-size-14">مبلغ هر قسط:</span>
                    <span class="fw-bold mx-2 font-size-14 number-format">10.000.000 ريال</span>
                  </div>
                </div>

              </div>
              <div class="col-sm-12 my-2">
                <button class="btn btn-primary btn-lg d-block w-100 font-size-14">پرداخت</button>
              </div>
            </div>
          </dash-box>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

import ProgressBar from "~/components/progressBar.vue";
import {Swiper, SwiperSlide} from "swiper/vue";

defineProps({
  data: Object,
});

const { $helper } = useNuxtApp();

const router = useRouter();

</script>
