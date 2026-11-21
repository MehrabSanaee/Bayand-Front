<template>
  <div class="row">
    <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
      <span class="loader"></span>
    </div>
    <div v-else class="col-sm-5">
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
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" @click="changeStep(2)">
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
               پرونده
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]" @click="changeStep(3)">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
               اعتبارسنجی
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" @click="changeStep(6)">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
               ثبت
              </button>
            </div>
          </div>
        </div>
<!-- کارت اطلاعات اقساط وام -->
        <div class="col-sm-12 my-2" >
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">اطلاعات اقساط وام</h5>
            </div>
            <div class="card-body">
              <div class="row">
                
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="font-size-12"><b>اعتبار دریافتی خرید کالا یا خدمات:</b></span>
                        <span class="font-size-12 fw-bold">{{ installmentDetails?.loan_amount ? $helper.getCurrency(installmentDetails.loan_amount) : '-' }} ریال</span>
                      </div>
                    </div>
                    
                    <div class="col-sm-12">
                      <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="font-size-12"><b>مبلغ وام ساخته شده در شبکه بانکی(مبلغ اعتبار + زیرساخت تامین مالی):</b></span>
                        <span class="font-size-12 fw-bold" v-if="installmentDetails.payback_period === 18">
                          {{ installmentDetails?.bank_generated_amount ? $helper.getCurrency(installmentDetails.bank_generated_amount) : '-' }} ریال
                        </span>
                        <span class="font-size-12 fw-bold" v-else>
                          {{ installmentDetails?.bank_generated_amount ? $helper.getCurrency(installmentDetails.bank_generated_amount) : '-' }} ریال
                        </span>
                      </div>
                    </div>
                    <div class="col-sm-12">
                      <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="font-size-12"><b> اقساط پرداختی ماهانه شما:</b></span>
                        <span class="font-size-12 fw-bold">{{ installmentDetails?.balon_installment ? $helper.getCurrency(installmentDetails.balon_installment * 10) : '-' }} ریال</span>
                      </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="font-size-12"><b>هزینه عضویت در بایند:</b></span>
                    <span class="font-size-12 fw-bold">{{ installmentDetails?.club_fee ? $helper.getCurrency(installmentDetails.club_fee) : '-' }} ریال</span>
                  </div>
                  </div>
                </div>
                <div class="col-sm-12">
                  <div
                      class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert"
                  >
                    <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
                    <span class="px-3 font-size-14" style="text-align: justify;">تبریک! اطلاعات شما با موفقیت تایید شد و بعد از پرداخت هزینه عضویت در باشگاه، اقدام به ثبت چک ضمانت خود در مرحله بعد نمایید.
                    <br>
                    هزینه عضویت در باشگاه 5 درصد معادل: {{ $helper.getCurrency(amount) }} ریال</span>
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input v-model="isAgreed" type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-12 mx-1">تمامی
                    <a href="https://bayand.ir/terms" target="_blank" class="text-info">شرایط و ضوابط</a>
                     و هزینه اقساط ماهانه و زیرساخت را مطالعه نموده و با آنها موافقم.</label>
                </div>
                
                <div class="col-sm-12 my-2">
                  <div v-if="!hasCards" class="alert alert-warning mb-3" style="font-size: 12px;">
                    شما کارت ثبت شده‌ای ندارید. ابتدا کارت خود را ثبت کنید سپس اقدام به پرداخت نمایید.
                  </div>
                  <div v-else class="mb-3 d-flex" style="font-size: 14px; align-items: center;">
                    <select v-model="selectedCardId" class="form-select">
                      <option value="0" disabled >لطفا کارت خود را انتخاب کنید</option>
                      <option v-for="card in userCards" :key="card.id" :value="card.id">
                        {{ card.bank_name }} - {{ card.card_num }}
                      </option>
                    </select>
                    <a href="#" style="width: 130px; text-align: left;" @click="showModal()">+ افزودن کارت</a>
                  </div>
                  <button 
                    @click="handlePayment" 
                    class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14" 
                    :disabled="!isAgreed || (hasCards && !selectedCardId) || isPaymentLoading"
                  >
                    <span v-if="isPaymentLoading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    {{ hasCards ? (isPaymentLoading ? 'در حال انتقال به درگاه...' : 'پرداخت') : 'افزودن شماره کارت' }}
                  </button>
                  <div v-if="paymentError" class="alert alert-danger mt-3 text-center">
                    {{ paymentError }}
                  </div>
                </div>
              </div>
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

import {useAuthStore} from "~/stores/auth";
import addCardModal from '../modal/addCard.vue';
import Description from "~/components/form/description.vue";
import { useRoute, useRouter } from 'vue-router';

defineProps({
  data: Object,
  meta: Object,
});
const emit = defineEmits(['changeStep']);
const isAgreed = ref(false);
const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const auth = useAuthStore();
const selectedCardId = ref(0);
const userCards = ref([]);
const hasCards = ref(false);
const showAddCardModal = ref(false);
const isLoading = ref(true);
const paymentError = ref('');
const isPaymentLoading = ref(false);
const amount = ref(0);
const installmentDetails = ref({});

// Fetch validation cost
// Instead of fetching from API, use a fixed value of 45000 tomans
const data = ref({
  status: 'success',
  data: 59
});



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

onMounted(async() => {
  isLoading.value = false;
      // Fetch loan request details first
      const { data: loanRequest } = await useFetch('/balon/requestList', {
      baseURL: config.public.apiBaseUrl,
      headers: {
        'Authorization': `Bearer ${auth.getToken()}`,
      }
    });

    if (!loanRequest.value || !loanRequest.value.requested_credit) {
      paymentError.value = 'اطلاعات وام یافت نشد. لطفا دوباره تلاش کنید.';
      return;
    }

    // Calculate 5% of requested credit
    amount.value = Math.floor(loanRequest.value.requested_credit * 0.05);
    
    const requestStatus = await $fetch('/balon/getRequestStatus', {
    method: 'get',
    baseURL: config.public.apiBaseUrl,
    headers: {
      authorization: `Bearer ${auth.getToken()}`,
    }
  });

  // Fetch installment details
  try {
    const response = await useFetch("/balon/installmentDetails", {
      method: "GET",
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    
    if (response.data.value && response.data.value.status === 'success') {
      installmentDetails.value = response.data.value;
      installmentDetails.value.total_installments = response.data.value.balon_installment + response.data.value.payment_installment;
      installmentDetails.value.club_fee = response.data.value.loan_amount * 0.05;
    }
  } catch (error) {
    console.error('Error fetching installment details:', error);
  }

});

const handlePayment = async () => {
  if (!hasCards.value) {
    showAddCardModal.value = true;
    return;
  }

  try {
    isPaymentLoading.value = true;
    paymentError.value = '';
    const response = await useFetch('/payment/create', {
      method: 'POST',
      baseURL: config.public.apiBaseUrl,
      headers: {
        'Authorization': `Bearer ${auth.getToken()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cardId: selectedCardId.value,
        amount: amount.value,
        type: 'Infrastructure Cost',
        description: 'Infrastructure cost pay for baloan. user id:' + auth.getUser().id,
      })
    });

    if (response.data.value && response.data.value.success === true) {
      window.location.href = response.data.value.redirect_url;
    } else {
      paymentError.value = 'مشکلی در اتصال به درگاه پیش امده. اندکی دیگر تلاش فرمایید.';
    }
  } catch (error) {
    console.error('Payment error:', error);
    paymentError.value = 'مشکلی در اتصال به درگاه پیش امده. اندکی دیگر تلاش فرمایید.';
  } finally {
    isPaymentLoading.value = false;
  }
}

const changeStep = (step) => {
  if (!hasCards.value) {
    showAddCardModal.value = true;
    return;
  }
  emit('changeStep', step);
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
    // Set the selected card to the last added card (most recent)
    selectedCardId.value = newCardsData.value[newCardsData.value.length - 1].id;
  }
}

const showModal = () => {
  showAddCardModal.value = true;
}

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