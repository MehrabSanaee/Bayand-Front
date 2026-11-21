<template>
  <div class="row">
    <div class="col-sm-10 m-auto">
      <dash-box class="row">
        <div class="col-xl-6">
          <div class="row">
            <div class="col-sm-12 my-3">
              <dash-box-item :index="0" image="/images/shapes/money-bag.webp" text="درخواست وام جدید">
                <div class="row">
                  <div class="col-sm-12">
                    <div class="alert alert-info border-0 d-flex align-items-end"
                         role="alert">
                      <font-icon color="#03A9F4" class="mt-1" name="info-circle" size="25" type="regular"/>
                      <span class="px-3 font-size-16">نکات مهم قبل از درخواست وام</span>
                    </div>
                  </div>
                  <div class="col-sm-12 my-2">
                    <ul style="text-align: justify;">
                      <li>
                        <span class="font-size-14">متقاضی دریافت وام باید سن بین 18 تا 68 سال و رتبه اعتبارسنجی B و A داشته باشد.</span>

                      </li>
                      <li>
                        <span class="font-size-14">اخذ اعتبار منوط به ارائه چک صیادی بنفش رنگ صرفا متعلق به شخص متقاضی دریافت اعتبار خواهد بود.</span>

                      </li>
                      <li>
                        <span class="font-size-14">بعد از اتمام فرآیند اعتبارسنجی، مسئولیت ارسال چک به دفتر مرکزی بایند به آدرس «تهران، خیابان شریعتی، خیابان مطهری، پلاک 15، طبقه 4، واحد 8» برعهده مشتری خواهد بود. (از طریق مراجعه حضوری یا ارسال سرویس های پستی)</span>

                      </li>
                    </ul>
                  </div>
                  <div class="col-sm-12">
                    <button class="btn btn-primary btn-lg d-block w-100 font-size-14" @click="$router.push('/account/request')">درخواست وام جدید</button>
                  </div>
                </div>
              </dash-box-item>
            </div>
            <div class="col-sm-12 my-3">
              <dash-box-item :index="1" image="/images/shapes/currency-briefcase.webp" text="وضعیت اعتبار">
                <div class="row" v-if="creditData.length > 0">
                  <div class="col-sm-6">
                    <div class="row h-100 align-items-start">
                      <div class="col-sm-12">
                        <span class="mb-2 d-block ">نام وام:</span>
                        <swiper
                            slides-per-view="2"
                            scrollbar
                            space-between="10"
                        >
                          <swiper-slide v-for="(credit, index) in creditData" :key="index">
                            <button
                                :class="['btn', index === creditIndex ? 'btn-outline-primary bg-primary-subtle' : 'btn-outline-light', 'btn-sm', 'py-2', 'text-black', 'mx-2' , 'badge' , 'd-block' , 'w-100' , 'font-size-10']"
                                @click="setCreditButton(index)">
                              <font-icon
                                  v-if="index === creditIndex"
                                  color="#3022BB"
                                  name="check-circle"
                                  size="20"
                              ></font-icon>
                              بالون
                            </button>
                          </swiper-slide>
                        </swiper>
                      </div>
                      <div class="col-sm-12 mt-auto">
                        <p class="fw-bold font-size-13 number-format">اعتبار تخصیص داده شده: {{ $helper.getCurrency(creditData[creditIndex]['credit_amount']) }} ريال</p>
                      </div>
                    </div>

                  </div>
                  <div class="col-sm-6">
                    <div class="mb-2">

                      <progress-bar
                          :key="creditIndex" :value="creditData[creditIndex]?.percentage" style="width: 120px;height: 120px;"
                      />
                    </div>
                    <div class="d-flex align-items-center justify-content-around">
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
                          <span class="font-size-14 number-format">{{ $helper.getCurrency(creditData[creditIndex]['use_amount']) }} ريال</span>
                        </button>
                      </div>
                      <div class="col-sm-6">
                        <button
                            class="btn btn-primary btn-lg py-2 border-0 d-flex align-items-center text-white justify-content-between w-100">
                          <span class="font-size-16">اعتبار باقیمانده: </span>
                          <span class="font-size-14 number-format">{{ $helper.getCurrency(creditData[creditIndex]['credit_amount'] - creditData[creditIndex]['use_amount']) }} ريال</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="row text-center" v-else>
                  <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
                  <span class="px-3 font-size-15 text-danger">
                    اعتباری هنوز به شما تخصیص داده نشده است
                    </span>
                </div>
              </dash-box-item>
            </div>
          </div>
        </div>
        <div class="col-xl-6">
          <div class="row">
            <div class="col-sm-12 my-3">
              <dash-box-item :index="2" :image_top="true" image="/images/shapes/dollar-suitcase.webp" text="وام‌های در دست اقدام">
                <div class="row text-center" v-if="(!balonData || Object.keys(balonData).length === 0) && (!data.requests || data.requests.length === 0)">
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
                          <swiper-slide v-if="balonData">
                            <button
                                :class="['btn', 'btn-outline-primary', 'btn-sm', 'py-2', 'text-black', 'mx-2' , 'badge' , 'd-block' , 'w-100' , 'font-size-10']">
                              <font-icon
                                  color="#3022BB"
                                  name="check-circle"
                                  size="20"
                              ></font-icon>
                              وام بالون
                            </button>
                          </swiper-slide>
                        </swiper>
                      </div>
                      <template v-if="balonData">
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">وضعیت:</span>
                          <h6 class="m-0 mx-2 d-inline-block">
                            <span v-if="balonData.step === 2" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار اعتبارسنجی</span>
                            <span v-if="balonData.step === 3" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ثبت اطلاعات درآمدی</span>
                            <span v-if="balonData.step === 4" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار بارگذاری مدارک</span>
                            <span v-if="balonData.step === 5" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار اعتبارسنجی بانکی</span>
                            <span v-if="balonData.step === 6" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار پرداخت هزینه زیرساخت</span>
                            <span v-if="balonData.step === 7" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ثبت چک</span>
                            <span v-if="balonData.step === 8" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار تایید قرارداد</span>

                          </h6>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">میزان وام درخواستی:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ balonData?.requested_credit ? $helper.getCurrency(balonData.requested_credit) : '0' }} ريال</span>
                        </div>
                        <div class="col-sm-12 my-2" >
                          <span class="font-size-13">دوره بازپرداخت:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ balonData.payback_period }} ماهه</span>
                        </div>
                        <div class="col-sm-6 my-2" v-if="balonData.step <= 4">
                          <button
                              class="btn btn-outline-danger btn-lg d-block w-100 font-size-13"
                              data-bs-toggle="modal"
                              data-bs-target="#confirmModal">
                            <font-icon class="mb-3" color="#D32F2F" name="trash" size="15" type="regular"/>
                            حذف وام
                          </button>
                        </div>
                        <div class="col-sm-6 my-2" v-if="balonData.step <= 4">
                          <nuxt-link :to="{path : '/account/request/balon'}" class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</nuxt-link>
                        </div>
                        <div class="col-sm-12 my-2" v-else>
                          <nuxt-link :to="{path : '/account/request/balon'}" class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</nuxt-link>
                        </div>
                      </template>
                      <template v-else>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">تاریخ ایجاد درخواست:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ convertToJalali(data.requests[requestedIndex]['created_at']) }}</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">وضعیت: </span>
                          <h6 class="m-0 mx-2 d-inline-block">
                            <span v-if="data.requests[requestedIndex]['current_step'] === 1" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار اعتبارسنجی</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 2" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار پرداخت هزینه زیرساخت</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 3" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ثبت مدارک و چک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 4" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار بارگذاری مدارک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 5" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار ارسال چک</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 6 && data.requests[requestedIndex]['data_confirm'] === false" class="badge bg-warning-subtle border-warning text-warning-emphasis fw-light rounded-pill border-1 border">در انتظار بررسی مدارک توسط بایند</span>
                            <span v-if="data.requests[requestedIndex]['current_step'] === 6 && data.requests[requestedIndex]['data_confirm'] === true" class="badge bg-success-subtle border-success text-success-emphasis fw-light rounded-pill border-1 border">اطلاعات تایید شده و در انتظار تخصیص اعتبار</span>
                          </h6>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2">
                          <span class="font-size-13">وضعیت اعتبارسنجی: </span>
                          <span class="fw-bold mx-2 font-size-13 text-success">اعتبار سنجی شده</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2 && data.requests[requestedIndex]['user_validation']">
                          <span class="font-size-13">رتبه اعتبارسنجی: </span>
                          <span class="fw-bold mx-2 font-size-13 text-info">{{ data.requests[requestedIndex]['user_validation']['rank'] }}</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] > 2 && data.requests[requestedIndex]['user_validation']">
                          <span class="font-size-13">تاریخ دریافت اعتبارسنجی: </span>
                          <span class="fw-bold mx-2 font-size-13 ">{{ convertToJalali(data.requests[requestedIndex]['user_validation']['created_at']) }}</span>
                        </div>
                        <div v-if="data.requests[requestedIndex]['current_step'] > 2" class="col-sm-12 my-2">
                          <span class="font-size-13">تاریخ انقضا اعتبارسنجی:</span>
                          <span class="fw-bold mx-2 font-size-13">30 روز بعد از دریافت</span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">میزان وام درخواستی:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ $helper.getCurrency(data.requests[requestedIndex]['request_amount']) }} ريال
                            (معادل {{ $helper.numberToWords(data.requests[requestedIndex]['request_amount'] / 10) }} تومان)
                          </span>
                        </div>
                        <div class="col-sm-12 my-2">
                          <span class="font-size-13">دوره بازپرداخت:</span>
                          <span class="fw-bold mx-2 font-size-13">{{ data.requests[requestedIndex]['payback_time'] }} ماهه</span>
                        </div>
                        <div class="col-sm-12 my-2" v-if="data.requests[requestedIndex]['current_step'] <= 4">
                          <button
                              class="btn btn-outline-danger btn-lg d-block w-100 font-size-13"
                              data-bs-toggle="modal"
                              data-bs-target="#confirmModal">
                            <font-icon class="mb-3" color="#D32F2F" name="trash" size="15" type="regular"/>
                            حذف وام
                          </button>
                        </div>
                      </template>
                    </div>
                  </div>
                  <!-- <div class="col-sm-12 my-2">
                    <div class="row" v-if="data.requests[requestedIndex]['step'] < 6">
                      <div class="col-sm-6" v-if="data.requests[requestedIndex]['step'] < 1">
                        <button class="btn btn-outline-danger btn-lg d-block w-100 font-size-13">
                          <font-icon class="mb-3" color="#D32F2F" name="trash" size="15" type="regular"/>
                          حذف درخواست
                        </button>
                      </div>
                      <div class="col-sm-6" v-if="data.requests[requestedIndex]['step'] < 1">
                        <button @click="completeRequest(data.requests[requestedIndex]['loan_id'])" class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</button>
                      </div>
                      <div class="col-sm-12" v-else>
                        <button @click="completeRequest(data.requests[requestedIndex]['loan_id'])" class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</button>
                      </div>
                    </div>

                  </div> -->
                </div>
              </dash-box-item>
            </div>
            <div class="col-sm-12 my-3">
              <dash-box-item :index="3" image="/images/shapes/money-withdrawal.webp" text="وام های فعال">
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
          </div>
        </div>
      </dash-box>
    </div>
  </div>
  <modal-confirm @deleted="handleDeleted" />
</template>

<script setup>
import {Swiper, SwiperSlide} from "swiper/vue";
import ProgressBar from "~/components/progressBar.vue";
import modalConfirm from '~/pages/account/loan/includes/modal/confirm.vue'
import moment from 'moment-jalaali';
useHead({
  title: 'خانه'
});

const {$helper} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const activeLoanIndex = ref(0);
const endLoanIndex = ref(0);
const requestedIndex = ref(0);
const creditIndex = ref(0);
const creditData = ref(null);
const auth = useAuthStore();

const { data, refresh: refreshLoans } = await useFetch('/loan/userLoans', {
  baseURL: config.public.apiBaseUrl,
  headers: { 'Authorization': `Bearer ${auth.getToken()}` }
});

const { data: balonData, refresh: refreshBalon } = await useFetch('/balon/requestList', {
  baseURL: config.public.apiBaseUrl,
  headers: { 'Authorization': `Bearer ${auth.getToken()}` }
});


const credit = await useFetch('/loan/userCredit', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    Authorization: `Bearer ${auth.getToken()}`
  }
});
if (credit.data.value){
  creditData.value = credit.data.value.credit;
} else {
  creditData.value = null;
}

const setActiveButton = (index) => {
  activeLoanIndex.value = index;
};

const setEndButton = (index) => {
  endLoanIndex.value = index;
}

const setRequestedButton = (index) => {
  requestedIndex.value = index;
}

const setCreditButton = (index) => {
  creditIndex.value = index;
}

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY/jMM/jDD'); //convert date to jalali format
};

const completeRequest = (id) =>{
  //router push /account/request/create?id={loan_id},current_step
  router.push(`/account/request/create?id=${id}&complete=true`);
}

// Refresh only pending loans section after deletion
const handleDeleted = async () => {
  try {
    await Promise.all([
      refreshLoans?.(),
      refreshBalon?.()
    ]);
    // Reset indices if lists are empty or shorter now
    if (data.value?.requests && requestedIndex.value >= data.value.requests.length) {
      requestedIndex.value = 0;
    }
  } catch (e) {
    // noop
  }
}
</script>
