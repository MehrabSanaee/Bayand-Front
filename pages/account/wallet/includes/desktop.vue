<template>
  <accordion name="accordion">
    <accordion-item accordion="accordion" title="اعتبار دریافت شده" :visible="true">
      <div class="row">
        <div class="col-sm-6">
          <div class="card border border-dashed border-1 rounded border-light">
            <div class="card-body">
              <div class="row">
                <div class="col-sm-8">
                  <div class="row h-100 align-items-start">
                    <div class="col-sm-12 mb-3">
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
                <div class="col-sm-12 mt-2">
                  <button class="btn btn-warning text-dark d-block w-100 font-size-14">
                    فروشگاه های پذیرنده
                  </button>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-6">
                      <button class="btn btn-primary btn-lg py-2 bg-primary-subtle text-dark fw-bold border-0 w-100">
                        <div class="d-flex align-items-center justify-content-between">
                          <span class="font-size-16">اعتبار خرج شده: </span>
                          <span class="font-size-16 number-format">200.000.000 ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end">{{ $helper.numberToWords(20000000) }} تومان</div>
                      </button>
                    </div>
                    <div class="col-sm-6">
                      <button
                          class="btn btn-primary btn-lg py-2 border-0 text-white w-100">
                        <div class="d-flex align-items-center justify-content-between">
                          <span class="font-size-16">اعتبار خرج شده: </span>
                          <span class="font-size-16 number-format">800.000.000 ريال</span>
                        </div>
                        <div class="font-size-10 d-flex align-items-center justify-content-end">{{ $helper.numberToWords(80000000) }} تومان</div>
                      </button>
                    </div>
                  </div>
                </div>

<!--                <div class="col-sm-12 my-2">-->
<!--                  <button class="btn btn-primary btn-lg d-block w-100 font-size-14">درخواست وام جدید</button>-->
<!--                </div>-->
              </div>
            </div>
          </div>
        </div>
      </div>
    </accordion-item>
    <accordion-item accordion="accordion" title="تراکنش" :visible="false">
      <div class="row">
        <div class="col-sm-12 mb-5">
          <div class="row">
            <div class="col-sm-2 offset-1 d-flex align-items-center justify-content-end">
              <label for="number" class="font-size-14 fw-bold w-100-px">فیلتر وام:</label>
              <select class="form-select px-2" id="number">
                <option value="all">همه</option>
                <option value="">اعتبار ها</option>
                <option value="">مهربانی ملت 2</option>
                <option value="">مهربانی ملت 3</option>
              </select>
            </div>
            <div class="col-sm-4 d-flex align-items-center justify-content-start">
              <label for="number" class="font-size-14 fw-bold w-100-px">نوع تراکنش:</label>
              <div class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">
                <font-icon class="mx-1" name="check-circle" type="filled" size="25" color="#3022BB"/>
                <span class="mx-1">واریز</span>
                <font-icon class="mx-1" name="times-circle" type="regular" size="25" color="#837AD6"/>
              </div>
              <div class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">
                <font-icon class="mx-1" name="check-circle" type="filled" size="25" color="#3022BB"/>
                <span class="mx-1">واریز</span>
                <font-icon class="mx-1" name="times-circle" type="regular" size="25" color="#837AD6"/>
              </div>
            </div>
            <div class="col-sm-5 d-flex align-items-center justify-content-end">
              <span class="font-size-14">انتخاب تاریخ از:</span>
              <div class="input-group border border-1 rounded mx-2 w-150-px">
                      <span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">
                        <font-icon name="calendar" size="25" type="regular" color="#DDD"></font-icon>
                      </span>
                <input type="text" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" aria-label="Username" aria-describedby="basic-addon1">
              </div>
              <span>تا</span>
              <div class="input-group border border-1 rounded mx-2 w-150-px">
                      <span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">
                        <font-icon name="calendar" size="25" type="regular" color="#DDD"></font-icon>
                      </span>
                <input type="text" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" aria-label="Username" aria-describedby="basic-addon1">
              </div>
            </div>

          </div>
        </div>
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th scope="col" class="text-center align-middle bg-light rounded-end">شماره تراکنش</th>
              <th scope="col" class="text-center align-middle bg-light">نام وام</th>
              <th scope="col" class="text-center align-middle bg-light">تاریخ</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light">نوع تراکنش</th>
              <th scope="col" class="text-center align-middle bg-light">وضعیت</th>
              <th scope="col" class="text-center align-middle bg-light">شناسه پرداخت بانکی</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">شرح</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item,index) in data.items" :key="index">
              <td class="text-center align-middle py-3">{{ item.code }}</td>
              <td class="text-center align-middle py-3">{{ item.name }}</td>
              <td class="text-center align-middle py-3 number-format">{{ item.date }}</td>
              <td class="text-center align-middle py-3">{{ $helper.getCurrency(item.price) }}</td>
              <td class="text-center align-middle py-3">
                <span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">{{ item.type.title }}</span>
              </td>
              <td class="text-center align-middle py-3">
                <template v-if="item.status.slug == 'success'">
                  <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                </template>
                <template v-if="item.status.slug == 'error'">
                  <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                </template>
              </td>
              <td class="text-center align-middle py-3">{{ item.ref }}</td>
              <td class="text-center align-middle py-3">{{ item.description }}</td>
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
              <font-icon class="mx-1" name="angle-right-circle" type="regular" size="25" color="#837AD6"/>
              <font-icon class="mx-1" name="angle-left-circle" type="regular" size="25" color="#837AD6"/>
            </div>
          </div>
        </div>
      </div>
    </accordion-item>
  </accordion>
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
