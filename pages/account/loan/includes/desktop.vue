<template>
  <div class="row">
    <div v-if="data.active.length !== 0 || data.end.length !== 0 || data.requests.length !== 0" class="col-sm-12">
      <div class="col-sm-10 m-auto">
        <dash-box class="row">
          <div class="col-sm-6">
            <div class="row">
              <div class="col-sm-12 my-3">
                <dash-box-item :index="0" color="#D6D3F1" image="/images/shapes/money-briefcase.webp" text="وام های فعال">
                  <div class="row text-center" v-if="data.active.length === 0">
                    <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                    <span class="px-3 font-size-15 text-danger">
                      وام فعالی برای شما وجود ندارد.
                    </span>
                  </div>
                  <div v-else class="row">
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
                                  :class="['btn', index === activeLoanIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2' , 'badge' , 'd-block' , 'w-100' , 'font-size-10']"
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
                            <span class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.active[activeLoanIndex]['received_date']) }}</span>
                          </div>
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">مبلغ هر قسط:</span>
                            <span class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.active[activeLoanIndex]['installments']['amount']) }} ریال</span>
                          </div>
                          <!--                          <div>-->
                          <!--                            <span class="font-size-13">دوره بازپرداخت:</span>-->
                          <!--                            <span class="fw-bold mx-2 font-size-13">24 ماهه</span>-->
                          <!--                          </div>-->
                        </div>
                        <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                          <div>
                            <span class="font-size-13">اقساط پرداخت شده:</span>
                            <span class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.active[activeLoanIndex]['installments']['paid_amount']) }} ريال</span>
                          </div>
                          <div>
                            <span class="font-size-13">تعداد اقساط پرداخت شده:</span>
                            <span v-if="data.active[activeLoanIndex]['installments']['statusCounts'][1] > 0 " class="fw-bold mx-2 font-size-13">{{ data.active[activeLoanIndex]['installments']['statusCounts'][1] }}</span>
                            <span v-else class="fw-bold mx-2 font-size-13">0</span>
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
                                class="fw-bold mx-2 font-size-13">{{ data.active[activeLoanIndex]['installments']['statusCounts'][0] }}</span>
                          </div>
                        </div>



                      </div>
                    </div>
                    <div class="col-sm-12 my-2">
                      <button class="btn btn-primary btn-lg d-block w-100 font-size-13" @click="$router.push('/account/install')">پرداخت</button>
                    </div>
                  </div>
                </dash-box-item>
              </div>
              <div class="col-sm-12 my-3">
                <dash-box-item :index="1" image="/images/shapes/money-fly.webp" text="وام های تسویه شده">
                  <div class="row text-center" v-if="data.end.length === 0">
                    <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                    <span class="px-3 font-size-15 text-danger">
                    شما وام تسویه شده ای ندارید
                    </span>
                  </div>
                  <div v-else class="row text-muted">
                    <div class="col-sm-12 my-2">
                      <span class="mb-2 d-block ">نام وام:</span>
                      <swiper
                          slides-per-view="4"
                          scrollbar
                          space-between="10"
                      >
                        <swiper-slide v-for="(loanData, index) in data.end" :key="index">
                          <button
                              :class="['btn', index === endLoanIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2' , 'badge' , 'd-block' , 'w-100' , 'font-size-10']"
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
                      <span class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.end[endLoanIndex]['received_date']) }}</span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">میزان وام تخصیص داده شده:</span>
                      <span class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.end[endLoanIndex]['received_amount']) }} ريال
                            (معادل {{ $helper.numberToWords(data.end[endLoanIndex]['received_amount'] / 10) }} تومان)

                          </span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">دوره بازپرداخت:</span>
                      <span class="fw-bold mx-2 font-size-13">{{ data.end[endLoanIndex]['loan_request']['payback_time'] }} ماهه</span>
                    </div>
                    <div class="col-sm-12 my-2">
                      <span class="font-size-13">تاریخ تسویه:</span>
                      <span class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.end[endLoanIndex]['finish_date']) }}</span>
                    </div>
                  </div>
                </dash-box-item>
              </div>
            </div>
          </div>
          <div class="col-sm-6">
            <div class="row">
              <div class="col-sm-12 my-3">
                <dash-box-item :index="2" color="#E6F6FE" image="/images/shapes/hand-paying.webp"
                               text="وام‌های در دست اقدام">
                  <div class="row text-center" v-if="data.requests.length === 0">
                    <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                    <span class="px-3 font-size-15 text-danger">
                    شما وام در دست اقدامی ای ندارید
                    </span>
                  </div>
                  <div v-else class="row">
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
                                  :class="['btn', index === requestedIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2' , 'badge' , 'd-block' , 'w-100' , 'font-size-10']"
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
                          <span class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.requests[requestedIndex]['created_at']) }}</span>
                        </div>
                        <div class="col-sm-12 my-2">
                    <span class="font-size-13">
                      وضعیت:
                    </span>
                          <h6 class="m-0 mx-2 d-inline-block">
                             <span v-if="data.requests[requestedIndex]['current_step'] === 1"
                                   class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار اعتبارسنجی</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 2"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار پرداخت هزینه زیرساخت</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 3"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ثبت مدارک و چک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 4"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ارسال مدارک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 5"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ارسال چک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 6"
                                  class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار بررسی مدارک توسط بایند</span>

                          </h6>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2 && data.requests[requestedIndex]['user_validation']">
                          <span class="font-size-13">وضعیت اعتبارسنجی: </span>
                          <span class="fw-bold mx-2 font-size-13 text-success">اعتبار سنجی شده</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2 && data.requests[requestedIndex]['user_validation']">
                          <span class="font-size-13">رتبه اعتبارسنجی: </span>
                          <span
                              class="fw-bold mx-2 font-size-13 text-info">{{ data.requests[requestedIndex]['user_validation']['rank'] }}</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2 && data.requests[requestedIndex]['user_validation']">
                          <span class="font-size-13">تاریخ دریافت اعتبارسنجی: </span>
                          <span
                              class="fw-bold mx-2 font-size-13 ">{{ convertToJalali(data.requests[requestedIndex]['user_validation']['created_at']) }}</span>
                        </div>
                        <div v-if="data.requests[requestedIndex]['current_step'] > 2" class="col-sm-12 my-2">
                          <span class="font-size-13">تاریخ انقضا اعتبارسنجی:</span>
                          <span class="fw-bold mx-2 font-size-13">30 روز بعد از دریافت</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">میزان وام درخواستی:</span>
                          <span
                              class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.requests[requestedIndex]['request_amount']) }} ريال
                            (معادل {{ $helper.numberToWords(data.requests[requestedIndex]['request_amount'] / 10) }} تومان)
                          </span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">دوره بازپرداخت:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ data.requests[requestedIndex]['payback_time'] }} ماهه</span>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-12 my-2">
                      <div class="row" v-if="data.requests[requestedIndex]['current_step'] < 6">
                        <div class="col-sm-12">
                          <button @click="completeRequest(data.requests[requestedIndex]['loan_id'])" class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</button>
                        </div>
                      </div>

                    </div>
                  </div>
                </dash-box-item>
              </div>
            </div>
          </div>
        </dash-box>
      </div>
    </div>
    <div v-else class="col-sm-12 d-flex align-items-center justify-content-center h-100">
      <div class="row w-100">
        <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
          <img alt="" src="/images/shapes/empty.webp" style="width: 400px;" >
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
            مشاهده طرح های اعتباری
          </nuxt-link>        </div>
      </div>
    </div>
  </div>
  <modal-confirm />
</template>

<script setup>
import {Swiper, SwiperSlide} from 'swiper/vue';
import ProgressBar from "~/components/progressBar.vue";
import modalConfirm from '~/pages/account/loan/includes/modal/confirm.vue'
import moment from 'moment-jalaali';


const {$helper} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const activeLoanIndex = ref(0);
const endLoanIndex = ref(0);
const requestedIndex = ref(0);
const auth = useAuthStore();
const { data } = await useFetch('/loan/userLoans', {
  baseURL: config.public.apiBaseUrl,
  headers: { 'Authorization': `Bearer ${auth.getToken()}` }
});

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
}
const completeRequest = (id) =>{
  //router push /account/request/create?id={loan_id},current_step
  router.push(`/account/request/create?id=${id}&complete=true`);
}
</script>
