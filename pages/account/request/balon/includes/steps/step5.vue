<template>
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
          <div class="row">
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
               درخواست
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" >
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
               پرونده
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 5},{'btn-outline-light bg-white': meta.step != 5}]">
                <font-icon v-if="meta.step == 5" color="#3022BB" name="check-circle" size="20"/>
              اعتبارسنجی
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" >
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
              ثبت
              </button>
            </div>
          </div>
        </div>
        
        <!-- Initial Loading State -->
        <div v-if="initialLoading" class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">
          <div class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
            <span class="loader"></span>
          </div>
          <span class="font-size-20 validationStatusText">در حال آماده‌سازی فرآیند اعتبارسنجی بانک...</span>
        </div>

        <div v-if="isCreatingValidation" class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">
          <div class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
            <span class="loader"></span>
          </div>
          <span class="font-size-20 validationStatusText">در حال ایجاد درخواست اعتبار سنجی</span>
        </div>

      

        <div v-if="!reportDetails && !isLoading && !isCreatingValidation && !showTrueStatus && !loanUpdated && !showFalseStatus && !initialLoading" class="col-sm-12 my-2 otpInput">
          <div class="row">
            <div class="col-sm-12 d-flex align-items-center justify-content-center">
              <label class="my-2 my-3" for="number1" style="text-align: center;">
                <span>کد ارسال شده به شماره موبایل خود را جهت اعتبار سنجی بانک وارد نمایید.</span>
              </label>
            </div>
            
            <div class="col-sm-12 m-auto">
              <div class="row" style="direction: ltr;">
                <div class="col p-0 d-flex align-items-center justify-content-center">
                  <input id="number1" v-model="otp.codeArray[0]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="margin-left: 10px;" maxlength="1" type="number"
                         @input="codeChange($event, 0)">
<input id="number2" v-model="otp.codeArray[1]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="margin-left: 10px;" maxlength="1" type="number"
                         @input="codeChange($event, 1)">
<input id="number3" v-model="otp.codeArray[2]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="margin-left: 10px;" maxlength="1" type="number"
                         @input="codeChange($event, 2)">
 <input id="number4" v-model="otp.codeArray[3]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="margin-left: 10px;" maxlength="1" type="number"
                         @input="codeChange($event, 3)">
 <input id="number5" v-model="otp.codeArray[4]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="margin-left: 10px;" maxlength="1" type="number"
                         @input="codeChange($event, 4)">   
                </div>
               
              </div>
            </div>
          </div>
          <div v-if="otp.errorsVal.code !== ''" class="col-sm-12">
            <span class="invalid-feedback text-justify d-block">
              <i class="fa fa-info-circle"></i>
              {{ otp.errorsVal.code }}
            </span>
          </div>
          <div v-if="duplicateRequestError" class="col-sm-12">
            <span class="invalid-feedback text-justify d-block">
              <i class="fa fa-info-circle"></i>
              {{ duplicateRequestError }} . با پشتیانی تماس بگیرید
            </span>
          </div>
      
          <div class="col-sm-12 mt-3">
            <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" :disabled="otp.code.length !== 5" @click="checkCode">
              تایید کد
            </button>
          </div>
        </div>
        
        <div v-if="isLoading && !reportDetails && !initialLoading" class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">
          <div class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
            <span class="loader"></span>
          </div>
          <span class="font-size-20 validationStatusText">{{ validationStatusText }}</span>
          <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" @click="checkStatus()">
              به روزرسانی
            </button>
        </div>

        <div v-if="!isLoading && (showTrueStatus || userVerifiedStatus || loanUpdated || showFalseStatus) && !initialLoading" class="col-sm-12 my-2 trueStatus">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">نتیجه اعتبارسنجی بانک</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2" v-if="showTrueStatus">
                  <div
                      class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert">
                    <font-icon color="#00C853" name="info-circle" size="25" type="regular" />
                    <span class=" font-size-12" style="padding-right: 1rem;"
                    >اعتبار سنجی شما با موفقیت انجام شد و مدارک ارسالی به بانک ارجاع داده شد. پس از بررسی مدارک شما توسط کارشناسان بانک به طور خودکار به مرحله بعد هدایت خواهید شد که می بایست تصویر چک خود را بارگذاری نمایید. لطفا ساعاتی دیگر به قسمت وام های در دست اقدام مراجعه و فرآیند را ادامه دهید. </span>
                  </div>
                </div>

                <div class="col-sm-12 my-2" v-if="showFalseStatus">
                  <div
                      class="alert alert-danger border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert">
                    <font-icon color="rgb(84.4, 18.8, 18.8)" name="info-circle" size="25" type="regular" />
                    <span class=" font-size-12" style="padding-right: 1rem;">
                      درخواست شما به دلیل زیر رد شد. پس از رفع می توانید دوباره اقدام نمایید: <br><br>{{ reason }}
                    </span>
                   
                  
                  </div>
                </div>

                <div class="col-sm-12 my-2" v-if="userVerifiedStatus">
                  <div
                      class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert">
                    <font-icon color="#00C853" name="info-circle" size="25" type="regular" />
                    <span class=" font-size-12" style="padding-right: 1rem;"
                    >مدارک شما بررسی و تایید گردید. بعد از تایید سطح احراز هویت شما به طور خودکار به مرحله بارگذاری چک هدایت خواهید شد.</span>
                  </div>
                </div>


                
                <div v-if="loanUpdated">
                  <div class="alert alert-success border-0 d-flex align-items-center justify-content-between p-4" role="alert">
                    <div class="col-sm-07">
                      <font-icon color="#00C853" name="info-circle" size="25" type="regular" />
                      <span class="px-3 font-size-12">درخواست اصلاح با موفقیت ارسال شد. پس از بررسی کارشناسان به طور خودکار به مرحله بارگذاری چک هدایت خواهید شد.</span>
                    </div>
                  </div>
                </div>
             
               
              </div>
            </div>
          </div>
        </div>

        <div v-if="!isLoading && reportDetails && reportDetails.response.confirm === 0 && !initialLoading" class="col-sm-12 my-2">
          <div
              class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-4"
              role="alert"
          >
            <div>
              <font-icon color="red" name="info-circle" size="25" type="regular" />
              <span class="px-3 font-size-12">رتبه اعتباری شما فاقد شرایط دریافت این وام است.</span>
            </div>
            <div>
              <!-- redirect to loan list page -->
              <button class="btn btn-primary btn-sm py-2 font-size-12" @click="router.push('/account/request')">مشاهده وام ها</button> 
            </div>
          </div>
        </div>
        <div v-if="!isLoading && reportDetails && reportDetails.response.confirm === 0 && !initialLoading"  class="col-sm-12 my-2">
          <div class="card border-1">
            <div class="card-body">
              <ul class="list-group p-0">
                <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                  <span>حداقل رتبه اعتباری مورد نیاز</span>
                  <span class="fw-bold">C</span>
                </li>
                <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-0 rounded-0">
                  <span>رتبه اعتباری شما</span>
                  <div>
                    <span class="fw-bold mx-1">{{ reportDetails.response.rank }}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <add-card-modal 
    :show-modal="showAddCardModal" 
    @close-modal="showAddCardModal = false"
    @card-added="handleCardAdded"
  />
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useRuntimeConfig } from '#app';
import { useAuthStore } from '~/stores/auth';
import addCardModal from '../modal/addCard.vue';
import { DotLottieVue } from '@lottiefiles/dotlottie-vue'

defineProps({
  data: Object,
  meta: Object,
});

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const auth = useAuthStore();
const loanId = ref(route.query.id);
const validationData = ref();
const isLoading = ref(false);
const showOTP = ref(true);
const reportDetails = ref(null);
const showTrueStatus = ref(false);
const showFalseStatus = ref(false);
const isCreatingValidation = ref(false);
const duplicateRequestError = ref('');
const userVerifiedStatus = ref(false);
const loanUpdated = ref(false);
const initialLoading = ref(true); // Added initialLoading state
const reason = ref('');
const changeStep = (step) => {
  emit('changeStep', step);
};
const emit = defineEmits(['changeStep']);
const data = ref({
  status: 'success',
  data: 45000
});
const validationStatusText = ref('در حال دریافت اطلاعات اعتبارسنجی شما هستیم.');

// Function to fetch request status
const fetchRequestStatus = async () => {
  try {
    const requestStatus = await $fetch('/balon/getRequestStatus', {
      method: 'get',
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    
    if (requestStatus.data.status === 'loan_filled') {
      showTrueStatus.value = true; 
    } else if(requestStatus.data.status === 'blocked'){
      showFalseStatus.value = true;
      reason.value = requestStatus.data.reason;
    } else if(requestStatus.data.status === 'user_verified'){
      userVerifiedStatus.value = true;
      changeStep(6);
    } else if(requestStatus.data.status === 'loan_updated'){
      loanUpdated.value = true;
    } else if(requestStatus.data.status === 'need_to_correct_fields'){
        changeStep(Number(requestStatus.data.step));
    } else {
      const userValidationData = await $fetch('/balon/balonValidationRequest', {
        method: 'post',
        baseURL: config.public.apiBaseUrl,
        headers: {
          authorization: `Bearer ${auth.getToken()}`,
        }
      }).catch(error => {
        return { status: 'error' };
      });
      
      if (userValidationData?.status === 'error' && userValidationData?.message_code === 'duplicate_request') {
        duplicateRequestError.value = userValidationData.message;
      }
    }
  } catch (error) {
    console.error('Error fetching request status:', error);
  }
};



const agree = ref(false);

const otp = reactive({
  codeArray: ["", "", "", "", ""],
  code: "",
  errorsVal: {
    code: "",
  },
});

const codeChange = (e, num) => {
  e = e || window.event;
  if (e.target.value.length > 1) {
    e.target.value = e.target.value.slice(0, 1);
  }
  otp.codeArray[num] = e.target.value;
  otp.code = otp.codeArray.join('');

  if (e.inputType === 'deleteContentBackward') {
    if (num !== 0) {
      focusElement('number' + (num)); // تغییر یافته به (num)
    }
  } else {
    if (num !== 4 && e.target.value) {
      focusElement('number' + (num + 2)); // تغییر یافته به (num + 2)
    }
  }

  if (otp.code.length === 5) {
    checkCode();
  }
};

const checkCode = async () => {
  
  try {
    const response = await $fetch('/balon/balonValidationOTP', {
      method: 'POST',
      body: { otp: otp.code },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    console.log(response);
    
    if (response.status === 'success') {
      showTrueStatus.value = true;
      isLoading.value = false;
    } else {      
      otp.errorsVal.code = response.message || 'کد وارد شده صحیح نمی‌باشد';
    }
  } catch (error) {
    console.error('خطا در بررسی کد OTP:', error);
    if (error.statusCode === 500) {
      otp.errorsVal.code = 'خطا در ارتباط با سرور. لطفاً چند دقیقه دیگر مجدداً تلاش کنید.';
    } else {
      otp.errorsVal.code = 'مشکلی در ارتباط با سرور پیش آمده است. لطفاً با پشتیبانی تماس حاصل فرمایید.';
    }
  }
};

const focusElement = (id) => {
  setTimeout(() => {
    const element = document.getElementById(id);
    if (element) {
      element.focus();
      element.select();
    }
  }, 100);
};


const selectedCardId = ref(0);
const userCards = ref([]);
const hasCards = ref(false);
const showAddCardModal = ref(false);

// Fetch user cards
const { data: cardsData } = await useFetch('/user/cards', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    authorization: `Bearer ${auth.getToken()}`,
  }
});

if (cardsData.value && cardsData.value.length > 0) {
  userCards.value = cardsData.value;
  hasCards.value = true;
}

const handleCardAdded = async () => {
  // Refresh cards list
  const { data: newCardsData } = await useFetch('/user/cards', {
    baseURL: config.public.apiBaseUrl,
    headers: {
      authorization: `Bearer ${auth.getToken()}`,
    }
  });

  if (newCardsData.value && newCardsData.value.length > 0) {
    userCards.value = newCardsData.value;
    hasCards.value = true;
  }
}

const showModal = () => {
  showAddCardModal.value = true;
}

const checkStatus = async () => {
  isLoading.value = true;
  const reportStatus = await $fetch('/balon/validationStatus', {
    method: 'GET',
    baseURL: config.public.apiBaseUrl,
    headers: {
      authorization: `Bearer ${auth.getToken()}`,
    }
  });

  if(reportStatus.status === 'report_generated'){
    validationStatusText.value = 'در حال بررسی اطلاعات اعتبارسنجی شما هستیم.';
    
    const reportDetailsResponse = await $fetch('/balon/validationReportDetails', {
      method: 'GET',
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    
    reportDetails.value = reportDetailsResponse;
    isLoading.value = false;
  }
}

// Add auto refresh functionality
watch([isLoading, reportDetails], ([newIsLoading, newReportDetails]) => {
  if (newIsLoading && !newReportDetails) {
    setTimeout(() => {
      checkStatus();
    }, 5000); // 5 seconds
  }
});

// Initialize the page
onMounted(async () => {
  try {
    // Simulate initial loading time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Fetch request status
    await fetchRequestStatus();
    
    // Hide initial loading
    initialLoading.value = false;
    
  } catch (error) {
    initialLoading.value = false;
    console.error('خطا در بارگذاری صفحه:', error);
  }
});
</script>

<style scoped>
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










