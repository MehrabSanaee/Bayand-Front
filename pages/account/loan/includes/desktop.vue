<template>
  <div class="row">
    <div v-if="data.items.length > 0" class="col-sm-12">
      <div class="col-sm-10 m-auto">
        <div class="row">
          <div class="col-sm-6">
            <div class="row">
              <div class="col-sm-12 my-3">
                <dash-box :show="false" color="#D6D3F1" image="/images/shapes/money-briefcase.svg" text="وام های فعال">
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
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">مبلغ اعتبار:</span>
                            <span class="fw-bold mx-2 font-size-13">1.000.000.000 ريال
                            (معادل {{ $helper.numberToWords(100000000) }} تومان)
                          </span>
                          </div>
                          <div>
                            <span class="font-size-13">تاریخ اعطای اعتبار:</span>
                            <span class="fw-bold mx-2 font-size-13">1403/01/01</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">مبلغ هر قسط:</span>
                            <span class="fw-bold mx-2 font-size-13">100.000.000 ريال</span>
                          </div>
                          <div>
                            <span class="font-size-13">دوره بازپرداخت:</span>
                            <span class="fw-bold mx-2 font-size-13">24 ماهه</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">اقساط پرداخت شده:</span>
                            <span class="fw-bold mx-2 font-size-13">960.000.000 ريال</span>
                          </div>
                          <div>
                            <span class="font-size-13">تعداد اقساط پرداخت شده:</span>
                            <span class="fw-bold mx-2 font-size-13 text-success">16</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">دوره بازپرداخت:</span>
                            <span class="fw-bold mx-2 font-size-13">24 ماهه</span>
                          </div>
                          <div>
                            <span class="font-size-13">اقساط باقیمانده:</span>
                            <span class="fw-bold mx-2 font-size-13">560.000.000 ريال</span>
                          </div>
                        </div>
                        <div class="col-sm-12 my-2">
                          <div class="alert alert-info border-0 m-0"
                               role="alert">
                            <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
                            <span class="px-3 font-size-13">در صورت تسویه یکجا جایزه تعلق گرفته از مبلغ باقیمانده وام کسر می‌شود.</span>
                          </div>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">تسویه آنی:</span>
                          <span class="fw-bold mx-2 font-size-13">480.000.000 ريال</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <div class="alert alert-success border-0 m-0"
                               role="alert">
                            <font-icon class="mt-1" color="#00C853" name="info-circle" size="25" type="regular"/>
                            <span class="px-3 font-size-13">در انتظار پرداخت قسط 17 ام و دریافت جایزه خوش حسابی</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-12 my-2">
                      <button class="btn btn-primary btn-lg d-block w-100 font-size-13">پرداخت</button>
                    </div>
                  </div>
                </dash-box>
              </div>
              <div class="col-sm-12 my-3">
                <dash-box :show="false" image="/images/shapes/money-fly.svg" text="وام های تسویه شده">
                  <div class="row text-muted">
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
                      <span class="font-size-13">تاریخ اعطای اعتبار:</span>
                      <span class="fw-bold mx-2 font-size-13">1403/01/01</span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">میزان وام تخصیص داده شده:</span>
                      <span class="fw-bold mx-2 font-size-13">1.000.000.000 ريال
                            (معادل {{ $helper.numberToWords(100000000) }} تومان)
                          </span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">دوره بازپرداخت:</span>
                      <span class="fw-bold mx-2 font-size-13">24 ماهه</span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">تاریخ تسویه:</span>
                      <span class="fw-bold mx-2 font-size-13">1403/01/01</span>
                    </div>
                  </div>
                </dash-box>
              </div>
            </div>
          </div>
          <div class="col-sm-6">
            <div class="row">
              <div class="col-sm-12 my-3">
                <dash-box :show="false" color="#E6F6FE" image="/images/shapes/hand-paying.svg"
                          text="وام‌های در دست اقدام">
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
                          <span class="font-size-13">تاریخ اعطای اعتبار:</span>
                          <span class="fw-bold mx-2 font-size-13">1403/01/01</span>
                        </div>
                        <div class="col-sm-12 my-2">
                    <span class="font-size-13">
                      وضعیت:
                    </span>
                          <h6 class="m-0 mx-2 d-inline-block">
                            <span
                                class="badge bg-info-subtle border-info text-info fw-light rounded-pill border-1 border">در دست اقدام</span>
                          </h6>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">وضعیت اعتبارسنجی: </span>
                          <span class="fw-bold mx-2 font-size-13 text-success">احراز شده</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">تاریخ انقضا اعتبارسنجی:</span>
                          <span class="fw-bold mx-2 font-size-13">1403/01/01</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">میزان وام درخواستی:</span>
                          <span class="fw-bold mx-2 font-size-13">1.000.000.000 ريال
                            (معادل {{ $helper.numberToWords(100000000) }} تومان)
                          </span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">میزان اعتبار تایید شده:</span>
                          <span class="fw-bold mx-2 font-size-13">500.000.000 ريال
                            (معادل {{ $helper.numberToWords(50000000) }} تومان)
                          </span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">دوره بازپرداخت:</span>
                          <span class="fw-bold mx-2 font-size-13">24 ماهه</span>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-12 my-2">
                      <div class="row">
                        <div class="col-sm-6">
                          <button class="btn btn-outline-danger btn-lg d-block w-100 font-size-13">
                            <font-icon class="mb-3" color="#D32F2F" name="trash" size="15" type="regular"/>
                            حذف درخواست
                          </button>
                        </div>
                        <div class="col-sm-6">
                          <button class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </dash-box>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="col-sm-12 d-flex align-items-center justify-content-center h-100">
      <div class="row w-100">
        <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
          <img alt="" src="/images/shapes/empty.svg">
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <button class="btn btn-primary btn-lg font-size-13">مشاهده طرح های اعتباری</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {Swiper, SwiperSlide} from 'swiper/vue';
import ProgressBar from "~/components/progressBar.vue";

defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();

const router = useRouter();

</script>
