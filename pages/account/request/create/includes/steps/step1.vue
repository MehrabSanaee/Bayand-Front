<template>
  <div class="row">
    <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
      <span class="loader"></span>
    </div>
    <div class="row" v-else>
      <div  class="col-sm-4">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
          <div class="row">
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                1- درخواست
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" >
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
                2 - اعتبارسنجی
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
                3 - مدارک
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" >
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"
              role="alert"
          >
            <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
            <span class="px-3 font-size-12"
            >  با انتخاب این طرح می‌توانید از فروشگاه‌های طرف قرارداد بایند به‌صورت اقساطی خرید کنید.</span>
          </div>
        </div>

        <div v-if="submitError.status === true" class="col-sm-12 my-2">
          <div
              class="alert alert-danger border-0 shadow-sm d-flex align-items-start justify-content-center p-4"
              role="alert"
          >
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            <span class="px-3 font-size-12">{{submitError.message}}</span
            >
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">مدارک مورد نیاز</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12">
                  <ul class="list-group p-0">
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>احراز هویت</span>
                      <span class="fw-bold">سطح {{data.required_auth_level}}</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>حداقل رتبه اعتباری مورد نیاز</span>
                      <span v-if="data.without_validation === 1" class="fw-bold">{{data.min_credit_rating}} + بدون رتبه</span>
                      <span v-else class="fw-bold">{{data.min_credit_rating}}</span>

                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>چک صیادی</span>
                      <span class="fw-bold text-start">به نام خود شخص باشد</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>ضامن</span>
                      <span class="fw-bold">نیاز ندارد</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-0 rounded-0">
                      <span>مستندات درآمدی</span>
                      <span v-if="data.required_income_docs === 0" class="fw-bold">نیاز ندارد</span>
                      <span v-else class="fw-bold text-start">فیش حقوقی و گواهی اشتغال به کار / گواهی کسر از حقوق</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-8" style="position: relative;">


      <div class="row">
        <div class="col-sm-12 my-2" v-if="showAlert === true">
          <div class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-2" role="alert">
            <div class="col-sm-01" style="padding-left: 10px;">
              <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            </div>
            <div class="col-sm-06" style="padding-left: 10px;">
              <span class="font-size-12">برای دریافت این وام ، ارتقا به <b> احراز هویت سطح  {{data.required_auth_level}} </b> لازم است.</span>
            </div>
            <div class="col-sm-05">
              <div :class="[{'w-100': $windowSize?.widthCheck(['xs'])}]">
                <button @click="router.push('/account/edit')" class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">احراز هویت</button>
              </div>
            </div>

          </div>
        </div>

        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">محاسبه گر وام</h5>
            </div>
            <div class="card-body">

              <div class="row" v-if="data.required_income_data === 0" disabled>
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="income" class="mb-1 fw-bold font-size-15">
                      <span>مجموع خالص درامد ماهیانه</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="number"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="income"
                          maxlength="12"
                          placeholder="مجموع خالص درآمد ماهیانه خود را وارد کنید."
                          v-model="formattedIncome"
                          @input="formatIncome($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="warranty" class="mb-1 fw-bold font-size-15">
                      <span>مجموع اقساط ماهیانه و ضمانت در حال حاضر</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="text"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="warranty"
                          placeholder="مجموع اقساط ماهیانه و ضمانت خود را وارد کنید."
                          v-model="formattedDebt"
                          @input="formatDebt($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="alert alert-info border-0 d-flex align-items-start justify-content-between"
                       role="alert">
                    <span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>
                    <span  v-if="result < 0" class="text-danger fw-bold font-size-15">
                    توان بازپرداختی شما کمتر از درآمد ماهیانه تان است.
                  </span>
                    <span v-else class="text-info fw-bold font-size-18">
                    {{ formattedResult }}
                    ریال
                  </span>

                  </div>
                </div>
              </div>
              <div class="row" v-else>
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="income" class="mb-1 fw-bold font-size-15">
                      <span>مجموع خالص درامد ماهیانه</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="text"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="income"
                          maxlength="14"
                          placeholder="مجموع خالص درآمد ماهیانه خود را وارد کنید."
                          v-model="formattedIncome"
                          @input="formatIncome($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="warranty" class="mb-1 fw-bold font-size-15">
                      <span>مجموع اقساط ماهیانه و ضمانت در حال حاضر</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="text"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="warranty"
                          maxlength="14"
                          placeholder="مجموع اقساط ماهیانه و ضمانت خود را وارد کنید."
                          v-model="formattedDebt"
                          @input="formatDebt($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="alert alert-info border-0 d-flex align-items-start justify-content-between"
                       role="alert">
                    <span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>
                    <span  v-if="result < 0" class="text-danger fw-bold font-size-15">
                    توان بازپرداختی شما کمتر از درآمد ماهیانه تان است.
                  </span>
                    <span v-else class="text-info fw-bold font-size-18">
                    {{ formattedResult }}
                    ریال
                  </span>

                  </div>
                </div>
              </div>
              <div class="row">
                <div class="col-sm-11 mx-auto my-2 border border-top border-1"></div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-6">
                      <div class="form-group d-flex align-items-center justify-content-between">
                        <label for="income" style="width: 45%;" class="mb-1 fw-bold font-size-15">
                          <span>مبلغ درخواستی</span>
                          <span class="text-danger mx-1">*</span>
                        </label>
                        <div class="input-group border border-1 border-light rounded mb-3">
                          <input

                              type="search"
                              class="form-control bg-white w-50 border-0"
                              style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                              v-model="formData.range"
                              @input="formatRange"
                          />
                          <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                             ریال
                            </span>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6">
                      <div class="row">
                        <div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">
                          <form-range v-model="formData.range" :step="100000" :min="data.credit_minimum" :max="data.credit_limit" />
                        </div>
                        <div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">
                            <span class="font-size-18 fw-bold">
                              {{ $helper.getCurrency(formData.range) }}
                              ریال
                            </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2 d-flex align-items-center justify-content-start">
                  <label for="income" class="fw-bold font-size-15">
                    <span>مدت بازپرداخت</span>
                    <span class="text-danger mx-1">*</span>
                  </label>
                  <div class="paybackRow" style="overflow-x: auto; white-space: nowrap;">
                    <button v-for="period in paybackPeriods"
                            :key="period"
                            style="height: auto !important; line-height: 1;"
                            :class="{'btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle' : formData.payBack === period,
                              'btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14' : formData.payBack !== period
                              }" 
                            @click="formData.payBack = period">
                      <font-icon v-if="formData.payBack === period" color="#3022BB" name="check-circle" size="20"/>
                      {{ period }} ماهه
                    </button>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <button
                      style="line-height: 1;"
                      :disabled="!checkPayAbility()"
                      class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"
                      @click="submitForm"
                  >
                    رفتن به مرحله اعتبار سنجی
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header bg-info-subtle py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">بازپرداخت</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-6">
                  <div class="row">
                    <div class="col-sm-12 py-2 border-1 border-bottom d-flex align-items-center justify-content-between">
                      <span class="font-size-14 fw-bold">مبلغ اقساط ماهیانه</span>
                      <span class="font-size-14 fw-bold">{{$helper.getCurrency( installment.monthly) }} ریال</span>
                    </div>
                    <div class="col-sm-12 py-2 d-flex align-items-center justify-content-between">
                      <span class="font-size-14 fw-bold">هزینه زیرساخت</span>
                      <span class="font-size-14 fw-bold">{{ $helper.getCurrency( installment.infCost) }} ریال</span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6">
                  <div class="row">
                    <div class="col-sm-12 py-2 d-flex align-items-center justify-content-between">
                      <span class="font-size-14 fw-bold">مبلغ کل تعهدات</span>
                      <span class="font-size-14 fw-bold">{{$helper.getCurrency( installment.sum)}} ریال</span>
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
</template>

<script setup>
import {useAuthStore} from "~/stores/auth";

defineProps({
  meta: Object,
});
const emit = defineEmits(['changeStep']);

const changeStep = (step) => {
  emit('changeStep',step);
}

const router = useRouter();
const route = useRoute();
const config = useRuntimeConfig();
const auth = useAuthStore();
const isLoading = ref(true);

const loanId = ref(route.query.id);
const { data, status, error, refresh } = await useFetch('/loan/loanRequest', {
  query: { loanId: loanId.value },
  baseURL: config.public.apiBaseUrl,
  headers: {
    authorization: `Bearer ${auth.getToken()}`,
  },
}).finally(() => {
  isLoading.value = false;
});

// Parse payback_period string into array
const paybackPeriods = computed(() => {
  if (data.value?.payback_period) {
    try {
      return JSON.parse(data.value.payback_period).map(Number);
    } catch (e) {
      console.error('Error parsing payback_period:', e);
      return [];
    }
  }
  return [];
});


const installment = ref({ monthly: 0, infCost: 0, sum: 0 });
const formData = reactive({ range: data.value.credit_limit * 0.5, payBack: 3 });
const loanCal = ref({ income: 0, debt: 0 });
const formattedIncome = ref('');
const formattedDebt = ref('');
const submitError = ref({ message: '', status: false });

const numberFormat = (value) => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const formatFinancialData = (value, type) => {
  const cleanValue = parseInt(value.replace(/,/g, ''), 10) || 0;
  loanCal.value[type] = cleanValue;
  return numberFormat(cleanValue);
};

const formatIncome = (value) => {
  formattedIncome.value = formatFinancialData(value, 'income');
};

const formatDebt = (value) => {
  formattedDebt.value = formatFinancialData(value, 'debt');
};

const result = computed(() => {
  const difference = loanCal.value.income - loanCal.value.debt;
  return difference > 0 ? difference * 0.6 : difference;
});

const formattedResult = computed(() => {
  updateInstallment();
  checkPayAbility();
  return numberFormat(parseInt(result.value));
});

const updateInstallment = () => {
  const requestAmount = parseInt(formData.range);
  const interest_rate = parseInt(data.value.interest_rate);
  const payBack = parseInt(formData.payBack);
  const profit = requestAmount * (interest_rate / 100);

  const sum = requestAmount + (profit * payBack / 12);

  installment.value.sum = Math.ceil(sum);
  installment.value.monthly = Math.ceil(sum / formData.payBack);
  installment.value.infCost = (data.value.Infrastructure_cost * requestAmount) / 100;

  return installment;
};

const checkPayAbility = () => {
  return data.value.required_income_data === 0 || installment.value.monthly <= result.value;
};

watch(() => formData.range, updateInstallment);
watch(() => formData.payBack, updateInstallment);

const showAlert = ref(false);
const submitForm = async () => {
  if (data.value.authVerfiy === false){
    //Show alert
    showAlert.value = true;
    //scroll to top
    window.scrollTo({ top: 400, behavior: 'smooth' });
  } else {
    try {
      const { data, status, error } = await useFetch('/loan/loanRequestStore', {
        method: 'POST',
        query : {
          loan_id: route.query.id,
          requested_credit: formData.range,
          payback_period: formData.payBack,
        },
        baseURL: config.public.apiBaseUrl,
        headers: {
          authorization: `Bearer ${auth.getToken()}`,
        }
      });

      // Check for successful response
      if (data.value.status) {
        submitError.value.status = false;
        // Redirect to the next step
        changeStep(2);
      } else {
        submitError.value.status = true;
        submitError.value.message = data.value.error;
      }
    } catch (err) {
      console.log(err);
      // Handle any other errors (e.g., network issues)
    }
  }
};

const formatRange = (event) => {
  let value = parseInt(event.target.value.replace(/,/g, ''), 10) || 0;
  if (value > data.value.credit_limit) {
    value = data.value.credit_limit;
  } else if(value < data.value.credit_minimum){
    value = data.value.credit_minimum;
  }
  formData.range = value;
};
</script>

<style>
div[disabled]
{
  pointer-events: none;
  opacity: 0.5;
}

.paybackRow::-webkit-scrollbar {
  display: none !important; /* Hide scrollbar in Chrome, Safari, and Opera */
}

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