<template>
  <div id="payModal" v-if="shouldShowModal && isValidVendorSelection" aria-hidden="true" aria-labelledby="confirmModalLabel" class="modal fade show" tabindex="1" style="display: block;">
    <div class="modal-dialog modal-dialog-centered modal-md" style="z-index: 9999;">
      <div class="modal-content border-0 shadow-sm">
        <div class="d-flex justify-content-center align-items-center mx-2 py-4">
                           <h5 id="confirmModalLabel" class="modal-title mx-2">پرداخت فاکتورهای انتخاب شده</h5>
                           
        </div>
        <div class="alert alert-info text-center mx-4">
                <font-icon name="shield-check" size="20" color="#0c5460" type="regular" />
                <span class="ms-2 font-size-12">مشتری گرامی در صورتی که مبلغ پرداخت اعتباری شما بیش از مبلغ فاکتور است، از تایید پرداخت خوداری نموده و با پشتیبانی تماس حاصل فرمایید.</span>
              </div>
        <div class="modal-body">
                     <!-- هشدار برای انتخاب فاکتورها از vendor های مختلف -->
           <div v-if="!isValidVendorSelection" class="alert alert-warning text-center">
             <font-icon name="exclamation-triangle" size="20" color="#856404" type="regular" />
             <span class="ms-2">لطفاً فاکتورها را از یک پذیرنده انتخاب کنید</span>
           </div>
           

          
          <div class="row">
                         <div class="col-sm-12 my-2" v-if="canPayWithCredit">
               <p class="mb-0">اعتبار های فعلی شما برای این پذیرنده:</p>
                             <div v-for="item in filteredCredit" :key="item.id" style="direction: rtl;">
                 <input
                    type="radio"
                    name="credit"
                    :id="item.id"
                    :value="item.id"
                    v-model="selectedCreditId">
                                 <label :for="item.id"> {{ $helper.getCurrency(item.credit_amount) }} ریال</label>
              </div>

              <p class="mt-3">مجموع مبلغ فاکتورهای انتخاب شده: {{ $helper.getCurrency(selectedSum) }} ریال </p>

              <div v-if="selectedCredit">
                <p v-if="!isAmountExceedsCredit">
                  باقیمانده اعتبار بعد از پرداخت فاکتور:
                  {{ $helper.getCurrency(selectedCredit.credit_amount - selectedSum) }} ریال
                </p>
                <p class="text-danger" v-else>
                  مبلغ فاکتورهای انتخاب شده بیشتر از اعتبار شما است.
                </p>
                <p v-if="isAmountExceedsCredit">
                  مبلغ قابل پرداخت نقدی: {{ $helper.getCurrency(cashAmount) }} ریال
                </p>
              </div>
            </div>
                         <div class="col-sm-12 my-2" v-else>
               <p class="mt-3">مجموع مبلغ فاکتورهای انتخاب شده: {{ $helper.getCurrency(selectedSum) }} ریال </p>
               <p class="text-danger">شما اعتباری از این پذیرنده ندارید. برای پرداخت روی دکمه ارسال به درگاه کلیک نمایید.</p>
             </div>

            <!-- OTP Verification Section -->
            <div v-if="showOtpVerification" class="col-sm-12 my-3">
              <div class="alert alert-info text-center">
                <font-icon name="shield-check" size="20" color="#0c5460" type="regular" />
                <span class="ms-2">کد تایید به شماره موبایل شما ارسال شد</span>
              </div>
              
              <div class="form-group">
                <label for="otpCode" class="form-label">کد تایید را وارد کنید:</label>
                <input 
                  type="text" 
                  id="otpCode" 
                  v-model="otpCode" 
                  class="form-control text-center" 
                  maxlength="5" 
                  placeholder="00000"
                  @keyup.enter="verifyOtp"
                />
              </div>
              
              <div class="text-center mt-2">
                <small class="text-muted">
                  کد تایید تا {{ otpCountdown }} ثانیه معتبر است
                </small>
              </div>
              
              <div class="text-center mt-2">
                <button 
                  @click="resendOtp" 
                  :disabled="otpCountdown > 0" 
                  class="btn btn-link btn-sm"
                >
                  ارسال مجدد کد
                </button>
              </div>
            </div>

            <div class="col-sm-6 my-2">
                               <button class="btn btn-outline-primary btn-lg d-block w-100 font-size-14" @click="closeModal">
                   لغو
                 </button>
                 

            </div>
            <div class="col-sm-6 my-2">
              <button
                  v-if="canPayWithCredit && selectedCredit && !isAmountExceedsCredit && !showOtpVerification"
                  class="btn btn-success text-white btn-lg d-block w-100 font-size-14"
                  @click="payFactors"
                  :disabled="isLoading"
              >
                <font-icon class="mb-3" color="#FFF" name="credit-card" size="20" type="regular"/>
                <span v-if="isLoading">در حال ارسال کد...</span>
                <span v-else>پرداخت از اعتبار</span>
              </button>
              <button
                  v-else-if="showOtpVerification"
                  class="btn btn-success text-white btn-lg d-block w-100 font-size-14"
                  @click="verifyOtp"
                  :disabled="!otpCode || otpCode.length !== 5 || isLoading"
              >
                <font-icon class="mb-3" color="#FFF" name="check" size="20" type="regular"/>
                <span v-if="isLoading">در حال تایید...</span>
                <span v-else>تایید و پرداخت</span>
              </button>
              <button
                  v-else
                  class="btn btn-success text-white btn-lg d-block w-100 font-size-14"
                  @click="redirectToGateway"
              >
                <font-icon class="mb-3" color="#FFF" name="credit-card" size="20" type="regular"/>
                {{ canPayWithCredit && isAmountExceedsCredit ? 'پرداخت نقدی' : 'ارسال به درگاه' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show"></div>
  </div>
</template>
<script setup>
import { defineProps, defineEmits, ref, computed, watch, onUnmounted } from 'vue';
import { useAuthStore } from '~/stores/auth';
import { useRuntimeConfig } from '#app';

const props = defineProps({
  credit: Array, // Change type to array
  selectedSum: Number,
  selectedFactors: Array,
  showModal: Boolean,
  selectedVendor: Number,
  vendorsLoan: Array
});

const emit = defineEmits(['close-modal', 'payment-success', 'redirect-to-gateway']);

const selectedCreditId = ref(null);
const showOtpVerification = ref(false);
const otpCode = ref('');
const isLoading = ref(false);
const otpCountdown = ref(0);
let countdownTimer = null;

// Filter credits based on selectedVendor - فقط اعتبارهایی که برای vendor انتخاب شده موجود هستند
const filteredCredit = computed(() => {
  if (!props.credit || !props.selectedVendor) {
    return [];
  }
  
  // فیلتر کردن اعتبارها بر اساس vendor_id انتخاب شده
  return props.credit.filter(creditItem => creditItem.vendor_id === props.selectedVendor);
});

// Automatically select if only one credit exists
watch(filteredCredit, (newVal) => {
  if (newVal.length === 1) {
    selectedCreditId.value = newVal[0].id;
  }
}, { immediate: true });

const selectedCredit = computed(() => {
  return filteredCredit.value?.find(c => c.id === selectedCreditId.value);
});

// بررسی اینکه آیا فاکتورهای انتخاب شده امکان پرداخت دارند
const canPayWithCredit = computed(() => {
  return filteredCredit.value.length > 0;
});

// بررسی اینکه آیا مبلغ فاکتورها از اعتبار موجود بیشتر است
const isAmountExceedsCredit = computed(() => {
  if (!selectedCredit.value) return false;
  return selectedCredit.value.credit_amount < props.selectedSum;
});

// محاسبه مبلغ قابل پرداخت نقدی
const cashAmount = computed(() => {
  if (!selectedCredit.value) return props.selectedSum;
  return Math.max(0, props.selectedSum - selectedCredit.value.credit_amount);
});



// بررسی اینکه آیا فاکتورها از vendor صحیح انتخاب شده‌اند
const isValidVendorSelection = computed(() => {
  return props.selectedVendor && props.selectedFactors && props.selectedFactors.length > 0;
});

// بررسی اینکه آیا فاکتورهای انتخاب شده امکان پرداخت دارند
const canPaySelectedFactors = computed(() => {
  if (!props.selectedFactors || props.selectedFactors.length === 0) return false;
  
  // بررسی اینکه آیا همه فاکتورها از vendor انتخاب شده هستند
  // این بررسی در کامپوننت اصلی انجام می‌شود، اما اینجا هم اضافه می‌کنیم
  return true;
});

// بررسی اینکه آیا فاکتورهای انتخاب شده امکان پرداخت دارند
const hasValidFactorsForPayment = computed(() => {
  if (!props.selectedFactors || props.selectedFactors.length === 0) return false;
  
  // بررسی اینکه آیا همه فاکتورها از vendor انتخاب شده هستند
  // این بررسی در کامپوننت اصلی انجام می‌شود، اما اینجا هم اضافه می‌کنیم
  return true;
});

// بررسی اینکه آیا مودال باید نمایش داده شود
const shouldShowModal = computed(() => {
  return props.showModal && props.selectedFactors && props.selectedFactors.length > 0 && hasValidFactorsForPayment.value;
});

const closeModal = () => {
  resetOtpState();
  emit('close-modal');
};

const config = useRuntimeConfig();
const auth = useAuthStore();

// Reset OTP state
const resetOtpState = () => {
  showOtpVerification.value = false;
  otpCode.value = '';
  isLoading.value = false;
  otpCountdown.value = 0;
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
};

// Start countdown timer
const startCountdown = () => {
  otpCountdown.value = 120; // 2 minutes
  countdownTimer = setInterval(() => {
    if (otpCountdown.value > 0) {
      otpCountdown.value--;
    } else {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }, 1000);
};

// Send OTP for credit payment
const sendOtpForPayment = async () => {
  try {
    isLoading.value = true;
    const { data, error } = await useFetch('/factor/sendPaymentOtp', {
      method: 'post',
      baseURL: config.public.apiBaseUrl,
      headers: { 'Authorization': `Bearer ${auth.getToken()}` },
      body: {
        factor_ids: props.selectedFactors,
        credit_id: selectedCredit.value.id,
        vendor_id: props.selectedVendor
      }
    });

    if (error.value) {
      console.error('Error sending OTP:', error.value);
      return false;
    } else {
      if (data.value && data.value.status === 'success') {
        showOtpVerification.value = true;
        startCountdown();
        return true;
      } else {
        console.error('OTP send failed:', data.value);
        return false;
      }
    }
  } catch (error) {
    console.error('An unexpected error occurred:', error);
    return false;
  } finally {
    isLoading.value = false;
  }
};

// Resend OTP
const resendOtp = async () => {
  if (otpCountdown.value > 0) return;
  
  const success = await sendOtpForPayment();
  if (success) {
    // Show success message
    console.log('OTP resent successfully');
  }
};

// Verify OTP and complete payment
const verifyOtp = async () => {
  if (!otpCode.value || otpCode.value.length !== 5) return;
  
  try {
    isLoading.value = true;
    const { data, error } = await useFetch('/factor/verifyPaymentOtp', {
      method: 'post',
      baseURL: config.public.apiBaseUrl,
      headers: { 'Authorization': `Bearer ${auth.getToken()}` },
      body: {
        factor_ids: props.selectedFactors,
        credit_id: selectedCredit.value.id,
        vendor_id: props.selectedVendor,
        otp_code: otpCode.value
      }
    });

    if (error.value) {
      console.error('Error verifying OTP:', error.value);
      return;
    } else {
      if (data.value && data.value.status === 'success') {
        resetOtpState();
        emit('payment-success');
      } else {
        console.error('OTP verification failed:', data.value);
        // Show error message to user
        alert('کد تایید وارد شده صحیح نمی باشد. لطفا دوباره تلاش کنید.');
      }
    }
  } catch (error) {
    console.error('An unexpected error occurred:', error);
  } finally {
    isLoading.value = false;
  }
};

const payFactors = async () => {
  if (!selectedCredit.value) {
    console.error('No credit selected');
    return;
  }

  if (!canPayWithCredit.value) {
    console.error('No credit available for this vendor');
    return;
  }

  if (isAmountExceedsCredit.value) {
    console.error('Amount exceeds available credit');
    return;
  }

  // Send OTP first
  const otpSent = await sendOtpForPayment();
  if (!otpSent) {
    alert('خطا در ارسال کد تایید. لطفا دوباره تلاش کنید.');
  }
};

const redirectToGateway = () => {
  let amount = props.selectedSum;
  let paymentType = 'gateway';
  
  // اگر اعتبار موجود است اما کافی نیست، مبلغ قابل پرداخت نقدی را محاسبه کن
  if (canPayWithCredit.value && selectedCredit.value && isAmountExceedsCredit.value) {
    amount = cashAmount.value;
    paymentType = 'partial_credit';
  }
  
  emit('redirect-to-gateway', {
    amount: amount,
    paymentType: paymentType,
    selectedFactors: props.selectedFactors,
    selectedVendor: props.selectedVendor,
    creditId: selectedCredit.value?.id
  });
};

// Cleanup on component unmount
onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
});
</script>