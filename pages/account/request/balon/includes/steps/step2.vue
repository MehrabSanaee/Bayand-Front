<template>
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
          <div class="row">
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
               درخواست
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]" >
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
               پرونده
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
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
          <span class="font-size-20 validationStatusText">در حال آماده‌سازی فرآیند اعتبارسنجی...</span>
        </div>

        <div v-if="isCreatingValidation" class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">
          <div class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
            <span class="loader"></span>
          </div>
          <span class="font-size-20 validationStatusText">در حال ایجاد درخواست اعتبار سنجی</span>
        </div>

        <div v-if="validationError" class="col-sm-12 my-2">
          <div class="alert alert-warning border-0 d-flex align-items-center justify-content-between p-4" role="alert">
            <div>
              <font-icon color="#FFA000" name="info-circle" size="25" type="regular" />
              <span class="px-3 font-size-12">{{ validationError }}</span>
            </div>
            <div>
              <button class="btn btn-primary btn-sm py-2 font-size-12" @click="changeStep(3)">ادامه فرآیند</button>
            </div>
          </div>
        </div>

        <div v-if="resultError" class="col-sm-12 my-2">
          <div class="alert alert-warning border-0 d-flex align-items-center justify-content-between p-4" role="alert">
            <div>
              <font-icon color="#FFA000" name="info-circle" size="25" type="regular" />
              <span class="px-3 font-size-12">{{ resultError }}</span>
            </div>

          </div>
        </div>

        <div v-if="!reportDetails && !isLoading && !isCreatingValidation && !validationError && !resultError && !initialLoading" class="col-sm-12 my-2 otpInput">
          <div class="row">
            <div class="col-sm-12 d-flex align-items-center justify-content-center">
              <label class="my-2 my-3" for="number1">
                <span>کد ارسال شده به شماره موبایل خود را جهت اعتبار سنجی وارد نمایید</span>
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
          <div class="col-sm-12 mt-3">
            <div class="d-flex align-items-center gap-2">
              <button class="btn btn-primary btn-lg fw-bold flex-grow-1 rounded" :disabled="otp.code.length !== 5" @click="checkCode">
                تایید کد
              </button>
              <div class="d-flex align-items-center gap-2">
                <template v-if="!canResend">
                  <button class="btn btn-outline-primary btn-lg fw-bold rounded" style="padding-left: 50px; padding-right: 50px;" disabled>
                    {{ Math.floor(countdown / 60) }}:{{ (countdown % 60).toString().padStart(2, '0') }}
                  </button>
                </template>
                <button v-else class="btn btn-outline-primary btn-lg fw-bold rounded" @click="resendCode">
                  ارسال مجدد کد
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div v-if="isLoading && !reportDetails && !initialLoading && !resultError" class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">
          <div class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
            <span class="loader"></span>
          </div>
          <span class="font-size-20 validationStatusText">{{ validationStatusText }}</span>
          <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" @click="checkStatus()">
              {{ updateButtonText }}
            </button>
        </div>

        <div v-if="!isLoading && reportDetails && reportDetails.response.confirm === 1 && !initialLoading" class="col-sm-12 my-2 trueStatus">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">نتیجه اعتبارسنجی</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div
                      class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert"
                  >
                    <font-icon color="#00C853" name="info-circle" size="25" type="regular" />
                    <span class=" font-size-12" style="padding-right: 1rem;"
                    >اعتبار سنجی شما با موفقیت انجام شد و شما رتبه اعتباری اولیه لازم جهت دریافت تسهیلات را دارا هستید.بعد از بارگذاری مدارک، درخواست شما توسط بانک بررسی خواهد شد و مورد اعتبارسنجی بانک قرار خواهید گرفت.</span>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" @click="changeStep(3)">
                    بارگذاری مدارک
                  </button>
                </div>


              </div>
            </div>
          </div>
        </div>
        <div v-if="!isLoading && reportDetails && reportDetails.response.confirm === 0 && !initialLoading" class="col-sm-12 my-2">
          <div
              class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-4"
              role="alert">
            <div>
              <font-icon color="red" name="info-circle" size="25" type="regular" />
              <span class="px-3 font-size-12">رتبه اعتباری شما فاقد شرایط دریافت این وام است. در صورتی که 30 روز از آخرین اعتبارسنجی شما گذشته است و رتبه اعتباری خود را بهبود داده اید ؛ با پشتیبانی تماس حاصل فرمایید.</span>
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
                <button
                      v-if="reportDetails && reportDetails.response && reportDetails.response.file"
                      class="btn btn-outline-primary btn-sm mx-2" style="height: auto !important;"
                      @click="downloadReportFile"
                    >
                      دانلود گزارش
                    </button>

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
import { ref, reactive, watch, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useRuntimeConfig } from '#app';
import { useAuthStore } from '~/stores/auth';
import addCardModal from '../modal/addCard.vue';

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
const initialLoading = ref(true); // New loading state for initial page load
const showOTP = ref(true);
const reportDetails = ref(null);
const isCreatingValidation = ref(false);
const validationError = ref('');
const resultError = ref('');
const pendingValidationMessage = ref('');
const changeStep = (step) => {
  emit('changeStep', step);
};
const emit = defineEmits(['changeStep']);
const data = ref({
  status: 'success',
  data: 45000
});
const validationStatusText = ref('درخواست شما در صف پردازش قرار گرفت.');
const updateButtonText = ref('به روزرسانی'); // New reactive variable for button text

const agree = ref(false);

const otp = reactive({
  codeArray: ["", "", "", "", ""],
  code: "",
  errorsVal: {
    code: "",
  },
});

const countdown = ref(120); // 2 minutes in seconds
const canResend = ref(false);
let countdownInterval = null;

const startCountdown = () => {
  countdown.value = 120;
  canResend.value = false;
  if (countdownInterval) clearInterval(countdownInterval);

  countdownInterval = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      canResend.value = true;
      clearInterval(countdownInterval);
    }
  }, 1000);
};

const resendCode = async () => {
  try {
    const response = await $fetch('/balon/resendOTP', {
      method: 'POST',
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    if (response.hasError !== true) {
      startCountdown();
    } else {
      otp.errorsVal.code = response.message || 'خطا در ارسال مجدد کد';
    }
  } catch (error) {
    otp.errorsVal.code = 'مشکلی در ارتباط با سرور پیش آماده با پشتیبانی تماس حاصل فرمایید';
  }
};



// Clean up interval when component unmounts
onUnmounted(() => {
  if (countdownInterval) clearInterval(countdownInterval);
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
    const response = await $fetch('/balon/validationOtp', {
      method: 'POST',
      body: { code: otp.code },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    if (response.hasError !== true) {
      //Show in proccess insted of otp input
      isLoading.value = true;
    } else {
      otp.errorsVal.code = response.message || 'کد وارد شده صحیح نمی‌باشد';
    }
    // if (response.status === 'success') {
    //   validationData.value = response;
    //   if(response.infrastructure_cost_pay === 1){
    //     changeStep(4);
    //   }
    // } else if (response.status === 'error') {
    //   validationData.value = response;
    // } else {
    //   otp.errorsVal.code = response.message;
    // }
  } catch (error) {
    otp.errorsVal.code = 'مشکلی در ارتباط با سرور پیش آماده با پشتیبانی تماس حاصل فرمایید';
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
let retryCount = 1;
const MAX_RETRIES = 25;
const checkStatus = async () => {
  // Change button text to "درحال به روز رسانی"
  updateButtonText.value = 'درحال به روز رسانی';

  retryCount++;
  if (retryCount > MAX_RETRIES){
    resultError.value = 'نتیجه اعتبارسنجی شما به دلیل وجود اختلال از سمت بانک مرکزی دریافت نشد. لطفا ساعاتی دیگر تلاش فرمایید.';
    return;
  }
  try {
    isLoading.value = true;
    const reportStatus = await $fetch('/balon/validationStatus', {
      method: 'GET',
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });

    if(reportStatus.status === 'report_generated'){
      validationStatusText.value = 'اعتبار سنجی شما دریافت شد. در حال بررسی اطلاعات هستیم.';

      const reportDetailsResponse = await $fetch('/balon/validationReportDetails', {
        method: 'GET',
        baseURL: config.public.apiBaseUrl,
        headers: {
          authorization: `Bearer ${auth.getToken()}`,
        }
      });
      reportDetails.value = reportDetailsResponse;
      isLoading.value = false;

      // Change button text to "بروزرسانی انجام شد"
      updateButtonText.value = 'بروزرسانی انجام شد';

      // Reset button text to "به روزرسانی" after 3 seconds
      setTimeout(() => {
        updateButtonText.value = 'به روزرسانی';
      }, 3000);
    } else {
      // If no report generated, still show completion message
      updateButtonText.value = 'بروزرسانی انجام شد';

      // Reset button text to "به روزرسانی" after 3 seconds
      setTimeout(() => {
        updateButtonText.value = 'به روزرسانی';
      }, 3000);
    }
  } catch (error) {
    // Handle API errors
    console.error('Error checking status:', error);
    isLoading.value = false;

    // Change button text to "بروزرسانی انجام شد" even on error
    updateButtonText.value = 'بروزرسانی انجام شد';

    // Reset button text to "به روزرسانی" after 3 seconds
    setTimeout(() => {
      updateButtonText.value = 'به روزرسانی';
    }, 3000);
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
    // Fetch validation data
    const userValidationData = await $fetch('/balon/createValidationRequest', {
      method: 'GET',
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    }).catch(error => {
      validationError.value = "ارتباط با زیرساخت اعتبارسنجی برقرار نشد. شما می توانید ادامه فرآیند دریافت وام را طی کنید.";
      return { status: 'error' };
    });

    // Check if validation data exists and status equals 1
    if (userValidationData && userValidationData.status === 1) {
      // User already has completed validation, proceed to step 3
      initialLoading.value = false;
      isLoading.value = true;
      return;
    }

    // Check if validation data exists and status equals 0 (pending)
    if (userValidationData && userValidationData.status === 0) {
      initialLoading.value = false;
      isLoading.value = true;
      checkStatus();
      return;
    }

    // Hide initial loading and show OTP input or loading state
    initialLoading.value = false;
    if (userValidationData && userValidationData.status === 'success') {
      // Start countdown for OTP
      startCountdown();
    } else {
      // Show loading state
      isLoading.value = true;
    }
  } catch (error) {
    initialLoading.value = false;
    validationError.value = "خطا در بارگذاری صفحه. لطفاً صفحه را مجدداً بارگذاری کنید.";
  }
});

const BAYAND_BASE_URL = 'https://api.bayand.ir';
const buildAbsoluteUrl = (url) => {
  if (!url) return null;
  try {
    // Build with BAYAND origin regardless of incoming origin
    const incoming = new URL(url, BAYAND_BASE_URL);
    const normalized = new URL(incoming.pathname + incoming.search + incoming.hash, BAYAND_BASE_URL);
    return normalized.toString();
  } catch (e) {
    const path = ('' + url).startsWith('/') ? url : '/' + url;
    return BAYAND_BASE_URL + path;
  }
};

const downloadReportFile = async () => {
  try {
    const rawUrl = reportDetails.value && reportDetails.value.response ? reportDetails.value.response.file : null;
    const fileUrl = buildAbsoluteUrl(rawUrl);


    if (!fileUrl) {
      return;
    }

    let response = await fetch(fileUrl, {
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      },
    });

    // Retry without auth in case file is public or header breaks caching layer
    if (!response.ok && response.status === 404) {
      response = await fetch(fileUrl);
    }

    if (!response.ok) {
      // Fallback: open in new tab if direct fetch fails
      window.open(fileUrl, '_blank');
      return;
    }

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;

    // Try to infer a filename
    const contentDisposition = response.headers.get('content-disposition') || '';
    const fileNameMatch = contentDisposition.match(/filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i);
    const inferredName = fileNameMatch ? decodeURIComponent(fileNameMatch[1] || fileNameMatch[2]) : 'report';
    const contentType = response.headers.get('content-type') || '';
    const defaultExtension = contentType.includes('pdf') ? '.pdf' : '';
    link.download = inferredName.endsWith('.pdf') || inferredName.includes('.') ? inferredName : inferredName + defaultExtension;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    // Final fallback
    try {
      const rawUrl = reportDetails.value && reportDetails.value.response ? reportDetails.value.response.file : null;
      const normalizedUrl = buildAbsoluteUrl(rawUrl);
      if (normalizedUrl) {
        window.open(normalizedUrl, '_blank');
      }
    } catch (e) {}
  }
};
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
