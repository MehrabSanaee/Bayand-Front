<template>
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
          <div class="row">
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                1- درخواست
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
                2 - اعتبارسنجی
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                3 - مدارک
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 5},{'btn-outline-light bg-white': meta.step != 5}]">
                <font-icon v-if="meta.step == 5" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت
              </button>
            </div>
          </div>
        </div>

        <div v-if="!validationData" class="col-sm-12 my-2">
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
                         class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                         @input="codeChange($event, 0)">
                </div>
                <div class="col p-0 d-flex align-items-center justify-content-center">
                  <input id="number2" v-model="otp.codeArray[1]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                         @input="codeChange($event, 1)">
                </div>
                <div class="col p-0 d-flex align-items-center justify-content-center">
                  <input id="number3" v-model="otp.codeArray[2]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                         @input="codeChange($event, 2)">
                </div>
                <div class="col p-0 d-flex align-items-center justify-content-center">
                  <input id="number4" v-model="otp.codeArray[3]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                         @input="codeChange($event, 3)">
                </div>
                <div class="col px-2 d-flex align-items-center justify-content-center">
                  <input id="number5" v-model="otp.codeArray[4]" autocomplete="off"
                         class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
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
            <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" :disabled="otp.code.length !== 5" @click="checkCode">
              تایید کد فعالسازی
            </button>
          </div>
        </div>

        <div v-if="validationData && validationData.status === 'success'" class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">پرداخت هزینه زیرساخت</h5>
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
                    >اعتبار سنجی شما با موفقیت انجام شد و شما رتبه اعتباری لازم جهت دریافت تسهیلات را دارا هستید. بعد از پرداخت هزینه زیر ساخت ({{$helper.getCurrency(data.data)}} ریال) و تکمیل مدارک، اعتبار به شما تعلق خواهد گرفت.</span>
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input v-model="agree" type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-12 mx-1">تمامی
                    <a href="https://bayand.ir/terms" target="_blank" class="text-info">شرایط و ضوابط</a>
                    سامانه را مطالعه نموده و با آنها موافقم.</label>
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
                  <button @click="infCostPay()" class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14" :disabled="!agree || (hasCards && !selectedCardId)">
                    {{ hasCards ? 'پرداخت' : 'افزودن شماره کارت' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="validationData && validationData.status === 'error'" class="col-sm-12 my-2">
          <div
              class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-4"
              role="alert"
          >
            <div>
              <font-icon color="red" name="info-circle" size="25" type="regular" />
              <span class="px-3 font-size-12">رتبه اعتباری شما فاقد شرایط دریافت این وام است.</span>
            </div>
            <div>
              <button class="btn btn-primary btn-sm py-2 font-size-12">مشاهده وام ها</button>
            </div>
          </div>
        </div>
        <div v-if="validationData && validationData.status === 'error'" class="col-sm-12 my-2">
          <div class="card border-1">
            <div class="card-body">
              <ul class="list-group p-0">
                <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                  <span>حداقل رتبه اعتباری مورد نیاز</span>
                  <span class="fw-bold">A</span>
                </li>
                <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-0 rounded-0">
                  <span>رتبه اعتباری شما</span>
                  <div>
                    <button class="btn btn-sm font-size-12 btn-outline-primary mx-1 py-0">دانلود فایل</button>
                    <span class="fw-bold mx-1">C</span>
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
import { ref, reactive } from 'vue';
import { useRoute } from 'vue-router';
import { useRuntimeConfig } from '#app';
import { useAuthStore } from '~/stores/auth';
import addCardModal from '../modal/addCard.vue';

defineProps({
  data: Object,
  meta: Object,
});

const route = useRoute();
const config = useRuntimeConfig();
const auth = useAuthStore();
const loanId = ref(route.query.id);
const validationData = ref();
const changeStep = (step) => {
  emit('changeStep', step);
};
const emit = defineEmits(['changeStep']);
const { data } = await useFetch('/loan/loanRequest/infCost', {
  method: 'POST',
  body: { loanId: loanId.value },
  baseURL: config.public.apiBaseUrl,
  headers: {
    authorization: `Bearer ${auth.getToken()}`,
  }
});


const  userValidationData  = await $fetch('/loan/loanRequest/userValidationData' , {
  method: 'GET',
  baseURL: config.public.apiBaseUrl,
  headers: {
    authorization: `Bearer ${auth.getToken()}`,
  }
});

if (userValidationData){
  if (userValidationData.status === 'success') {
    validationData.value = userValidationData;
    if(userValidationData.infrastructure_cost_pay === 1){
      changeStep(4);
    }
  } else if (userValidationData.status === 'error') {
    validationData.value = userValidationData;
  }
}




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
    const response = await $fetch('/loan/validationOtp', {
      method: 'POST',
      body: { code: otp.code },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });

    if (response.status === 'success') {
      validationData.value = response;
      if(response.infrastructure_cost_pay === 1){
        changeStep(4);
      }
    } else if (response.status === 'error') {
      validationData.value = response;
    } else {
      otp.errorsVal.code = response.message;
    }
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

const infCostPay = async () => {
  try {
    const response = await $fetch('/loan/loanRequest/infCostPay', {
      method: 'GET',
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });

    if (response.status === 'success') {
      changeStep(4);
    }
  } catch (error){
    console.log(error);
  }
}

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
</script>

<style scoped>
</style>
