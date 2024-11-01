<template>
  <accordion name="accordion">
    <accordion-item :visible="true" accordion="accordion" title="اعتبار دریافت شده">
      <div class="row">
        <div class="col-sm-6">
          <div class="card border border-dashed border-1 rounded border-light">
            <div class="card-body">
              <div class="row">
                <div class="col-12 my-2">
                  <div class="row h-100 align-items-start">
                    <div class="col-sm-12">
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
                    <div class="col-sm-12 mt-auto">
                      <p class="fw-bold font-size-14 number-format">تاریخ تخصیص اعتبار: 1403/01/01</p>
                      <p class="fw-bold font-size-14 number-format">اعتبار تخصیص داده شده: 1.000.000.000 ريال</p>
                    </div>
                  </div>
                </div>
                <div class="col-12 my-2">
                  <div class="row">
                    <div class="col-12 my-2">
                      <button class="btn btn-primary btn-lg py-2 bg-primary-subtle text-dark fw-bold border-0 w-100">
                        <div class="d-flex align-items-center justify-content-between">
                          <span class="font-size-16">اعتبار خرج شده: </span>
                          <span class="font-size-16 number-format">200.000.000 ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end">
                          {{ $helper.numberToWords(20000000) }} تومان
                        </div>
                      </button>
                    </div>
                    <div class="col-12 my-2">
                      <button
                          class="btn btn-primary btn-lg py-2 border-0 text-white w-100">
                        <div class="d-flex align-items-center justify-content-between">
                          <span class="font-size-16">اعتبار خرج شده: </span>
                          <span class="font-size-16 number-format">800.000.000 ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end">
                          {{ $helper.numberToWords(80000000) }} تومان
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12">
                  <button class="btn btn-warning text-dark d-block w-100 font-size-14">
                    فروشگاه های پذیرنده
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </accordion-item>
    <accordion-item :visible="false" accordion="accordion" title="تراکنش">
      <div class="row">
        <div class="col-sm-12">
          <div class="row">
            <div v-for="(item,index) in data.items" :key="index" class="col-12 my-2">
              <div class="card border border-light border-dashed border-1">
                <div class="card-body">
                  <div class="row">
                    <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                      <span>
                        <span class="mx-1">تاریخ:</span>
                        <span class="number-format mx-1 fw-bold">{{ item.date }}</span>
                      </span>
                      <span class="font-size-10 text-primary">
                    استفاده کنید
                    <i class="fa fa-chevron-left align-middle font-size-8"></i>
                  </span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">نام وام:</span>
                      <span class="number-format mx-1 fw-bold">{{ item.name }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">مبلغ وام:</span>
                      <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency(item.price) }} ریال </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </accordion-item>
  </accordion>
</template>

<script setup>

import {Swiper, SwiperSlide} from "swiper/vue";

defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();

const router = useRouter();

</script>
