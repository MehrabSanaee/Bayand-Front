<template>
  <div class="row">
    <div v-if="data.active.length !== 0 || data.end.length !== 0 || data.requests.length !== 0" class="col-sm-12">
      <div class="col-sm-12 m-auto">
        <div class="row">
          <div class="col-sm-6">
            <div class="row">
              <div class="col-sm-12 my-3">
                <dash-box :show="false" color="#D6D3F1" image="/images/shapes/money-briefcase.svg" text="وام های فعال">
                  <div class="row text-center" v-if="data.active.length === 0">
                    <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                    <span class="px-3 font-size-15 text-danger">
                      وام فعالی برای شما وجود ندارد.
                    </span>
                  </div>
                  <div class="row" v-else>
                    <div class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-12 my-2">
                          <span class="mb-2 d-block ">نام وام:</span>
                          <swiper
                              slides-per-view="4"
                              scrollbar
                              space-between="10"
                          >
                            <swiper-slide v-for="(loanData, index) in data.active" :key="index">
                              <button
                                  :class="['btn', index === activeLoanIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2']"
                                  @click="setActiveButton(index)">
                                <font-icon
                                    v-if="index === activeLoanIndex"
                                    color="#3022BB"
                                    name="check-circle"
                                    size="20"
                                ></font-icon>
                                {{ loanData.loan.name }}
                              </button>
                            </swiper-slide>
                          </swiper>
                          <!--                          <button-->
                          <!--                              v-for="(loanData, index) in data.active"-->
                          <!--                              :key="index"-->
                          <!--                              :class="['btn', index === activeLoanIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2']"-->
                          <!--                              @click="setActiveButton(index)"-->
                          <!--                          >-->
                          <!--                            <font-icon-->
                          <!--                                v-if="index === activeLoanIndex"-->
                          <!--                                color="#3022BB"-->
                          <!--                                name="check-circle"-->
                          <!--                                size="20"-->
                          <!--                            ></font-icon>-->
                          <!--                            {{loanData.loan.name}}-->
                          <!--                          </button>-->

                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">مبلغ اعتبار:</span>
                            <span class="fw-bold mx-2 font-size-13">{{
                                $helper.getCurrency(data.active[activeLoanIndex]['received_amount'])
                              }} ریال
                            (معادل {{ $helper.numberToWords(data.active[activeLoanIndex]['received_amount'] / 10) }} تومان)
                          </span>
                          </div>
                          <div>
                            <span class="font-size-13">تاریخ اعطای اعتبار:</span>
                            <span
                                class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.active[activeLoanIndex]['received_date']) }}</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">مبلغ هر قسط:</span>
                            <span
                                class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.active[activeLoanIndex]['installments']['amount']) }} ریال</span>
                          </div>
                          <div>
                            <span class="font-size-13">دوره بازپرداخت:</span>
                            <span class="fw-bold mx-2 font-size-13">{{
                                data.active[activeLoanIndex]['loan_request']['payback_time']
                              }} ماهه</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">اقساط پرداخت شده:</span>
                            <span
                                class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.active[activeLoanIndex]['installments']['paid_amount']) }} ريال</span>
                          </div>
                          <div>
                            <span class="font-size-13">تعداد اقساط پرداخت شده:</span>
                            <span
                                class="fw-bold mx-2 font-size-13 text-success">{{ data.active[activeLoanIndex]['installments']['statusCounts'][1] }}</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">اقساط باقیمانده:</span>
                            <span
                                class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.active[activeLoanIndex]['installments']['due_amount']) }} ريال</span>
                          </div>
                          <div>
                            <span class="font-size-13">تعداد اقساط باقیمانده:</span>
                            <span
                                class="fw-bold mx-2 font-size-13 text-danger">{{ data.active[activeLoanIndex]['installments']['statusCounts'][0] }}</span>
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
                          <div v-if="data.active[activeLoanIndex]['installments']['overdue_installment'] === true"
                               class="alert alert-danger border-0 shadow-sm m-0"
                               role="alert">
                            <font-icon class="mt-1" color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25"
                                       type="regular"/>
                            <span
                                class="px-3 font-size-13">سررسید قسط {{ data.active[activeLoanIndex]['installments']['statusCounts'][1] + 1 }} ام گذشته است. جهت جلوگیری از جریمه دیرکرد همین امروز پرداخت کنید.</span>
                          </div>
                          <div v-else class="alert alert-success border-0 shadow-sm m-0"
                               role="alert">
                            <font-icon class="mt-1" color="#00C853" name="info-circle" size="25" type="regular"/>
                            <span
                                class="px-3 font-size-13">در انتظار پرداخت قسط {{ data.active[activeLoanIndex]['installments']['statusCounts'][1] + 1 }} ام و دریافت جایزه خوش حسابی</span>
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
                  <div class="row text-center" v-if="data.end.length === 0">
                    <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                    <span class="px-3 font-size-15 text-danger">
                    شما وام تسویه شده ای ندارید
                    </span>
                  </div>
                  <div class="row text-muted" v-else>
                    <div class="col-sm-12 my-2">
                      <span class="mb-2 d-block ">نام وام:</span>
                      <swiper
                          slides-per-view="4"
                          scrollbar
                          space-between="10"
                      >
                        <swiper-slide v-for="(loanData, index) in data.end" :key="index">
                          <button
                              :class="['btn', index === endLoanIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2']"
                              @click="setEndButton(index)">
                            <font-icon
                                v-if="index === endLoanIndex"
                                color="#3022BB"
                                name="check-circle"
                                size="20"
                            ></font-icon>
                            {{ loanData.loan.name }}
                          </button>
                        </swiper-slide>
                      </swiper>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">تاریخ اعطای اعتبار:</span>
                      <span
                          class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.end[endLoanIndex]['received_date']) }}</span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">میزان وام تخصیص داده شده:</span>
                      <span
                          class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.end[endLoanIndex]['received_amount']) }} ريال
                            (معادل {{ $helper.numberToWords(data.end[endLoanIndex]['received_amount'] / 10) }} تومان)
                          </span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">دوره بازپرداخت:</span>
                      <span
                          class="fw-bold mx-2 font-size-13">{{ data.end[endLoanIndex]['loan_request']['payback_time'] }} ماهه</span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">تاریخ تسویه:</span>
                      <span
                          class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.end[endLoanIndex]['finish_date']) }}</span>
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

                  <div class="row text-center" v-if="data.requests.length === 0">
                    <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                    <span class="px-3 font-size-15 text-danger">
                    در خواست در دست اقدامی برای شما وجود ندارد
                    </span>
                  </div>
                  <div class="row" v-else>
                    <div class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-12 my-2">
                          <span class="mb-2 d-block ">نام وام:</span>
                          <swiper
                              slides-per-view="4"
                              scrollbar
                              space-between="10"
                          >
                            <swiper-slide v-for="(loanData, index) in data.requests" :key="index">
                              <button
                                  :class="['btn', index === requestedIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2']"
                                  @click="setRequestedButton(index)">
                                <font-icon
                                    v-if="index === requestedIndex"
                                    color="#3022BB"
                                    name="check-circle"
                                    size="20"
                                ></font-icon>
                                {{ loanData.loan.name }}
                              </button>
                            </swiper-slide>
                          </swiper>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">تاریخ ایجاد درخواست:</span>
                          <span
                              class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.requests[requestedIndex]['created_at']) }}</span>
                        </div>
                        <div class="col-sm-12 my-2">
                    <span class="font-size-13">
                      وضعیت:
                    </span>
                          <!--                          steps:                                                                                                               -->
                          <!--                          1: wait for pay infrastructure cost                                                   -->
                          <!--                          2: wait for validation                                                                                -->
                          <!--                          3: wait for send doc                                                                                  -->
                          <!--                          4: wait for verify docs                                                                             -->
                          <!--                          5: after validation (confirmed or not confirmed)                    -->

                          <h6 class="m-0 mx-2 d-inline-block">
                            <span v-if="data.requests[requestedIndex]['current_step'] === 1"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار پرداخت هزینه زیرساخت</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 2"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار دریافت اعتبارسنجی</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 3"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ثبت چک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 4"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار تایید مقدار درخواستی</span>
                          </h6>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2">
                          <span class="font-size-13">وضعیت اعتبارسنجی: </span>
                          <span class="fw-bold mx-2 font-size-13 text-success">اعتبار سنجی شده</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2">
                          <span class="font-size-13">رتبه اعتبارسنجی: </span>
                          <span
                              class="fw-bold mx-2 font-size-13 text-info">{{ data.requests[requestedIndex]['user_validation']['rank'] }}</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2">
                          <span class="font-size-13">تاریخ دریافت اعتبارسنجی: </span>
                          <span
                              class="fw-bold mx-2 font-size-13 ">{{ convertToJalali(data.requests[requestedIndex]['user_validation']['created_at']) }}</span>
                        </div>
                        <div v-if="data.requests[requestedIndex]['current_step'] > 2" class="col-sm-12 my-2">
                          <span class="font-size-13">تاریخ انقضا اعتبارسنجی:</span>
                          <span class="fw-bold mx-2 font-size-13">24 ساعت بعد از دریافت</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">میزان وام درخواستی:</span>
                          <span
                              class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.requests[requestedIndex]['request_amount']) }} ريال
                            (معادل {{ $helper.numberToWords(data.requests[requestedIndex]['request_amount'] / 10) }} تومان)
                          </span>
                        </div>
                        <div
                            v-if="data.requests[requestedIndex]['current_step'] === 5 && data.requests[requestedIndex]['user_validation']['confirm'] === 1"
                            class="col-sm-12 my-2">
                          <span class="font-size-13">میزان اعتبار تایید شده:</span>
                          <span
                              class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.requests[requestedIndex]['confirmed_amount']) }} ريال
                            (معادل {{ $helper.numberToWords(data.requests[requestedIndex]['confirmed_amount']) }} تومان)
                          </span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">دوره بازپرداخت:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ data.requests[requestedIndex]['payback_time'] }} ماهه</span>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-12 my-2">
                      <div class="row" v-if="data.requests[requestedIndex]['current_step'] < 4">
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
                      <div class="row"
                           v-if="data.requests[requestedIndex]['current_step'] === 5 &&  data.requests[requestedIndex]['user_validation']['confirm'] === 1">
                        <div class="col-sm-6">
                          <button class="btn btn-primary btn-lg d-block w-100 font-size-13">مشاهده اعتبار</button>
                        </div>
                        <div class="col-sm-6">
                          <button class="btn btn-primary btn-lg d-block w-100 font-size-13">فروشگاه های پذیرنده</button>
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
import moment from 'moment-jalaali';
import ProgressBar from "~/components/progressBar.vue";
import {Swiper, SwiperSlide} from "swiper/vue";


defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const activeLoanIndex = ref(0);
const endLoanIndex = ref(0);
const requestedIndex = ref(0);

const setActiveButton = (index) => {
  activeLoanIndex.value = index;
};

const setEndButton = (index) => {
  endLoanIndex.value = index;
}

const setRequestedButton = (index) => {
  requestedIndex.value = index;
}

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};
</script>
