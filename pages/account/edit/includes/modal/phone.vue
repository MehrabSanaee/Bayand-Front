<template>
  <!-- Modal -->
  <div class="modal fade" id="mobileModal" tabindex="-1" aria-labelledby="mobileModalLabel" aria-hidden="true" v-if="showModal" @close="showModal = false">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 class="modal-title fw-bold" id="mobileModalLabel">ویرایش شماره موبایل</h6>
          <font-icon name="times-circle" color="#837AD6" size="30" type="regular" data-bs-dismiss="modal" aria-label="Close"></font-icon>
        </div>
        <div class="modal-body">
          <template v-if="data.step === 1">
            <div class="col-sm-12 my-2">
              <label class="my-2 text-dark fw-bold" for="phone">شماره تماس خود را وارد کنید.</label>
              <div class="input-group mb-3 border rounded border-1" :class="[{'border-success': data.phoneCheck === true},{'border-danger': data.phoneCheck === false}]">
                    <span class="input-group-text rounded-right bg-transparent border-0" >
                      <i class="material-symbols-outlined text-secondary" v-if="data.phone !== ''" style="cursor: pointer;" @click="clearPhone">cancel</i>
                    </span>
                <input type="text" @input="changeData" class="form-control text-center py-3 border-0" v-model="data.phone" id="phone" maxlength="11">
                <span class="input-group-text rounded-left bg-transparent border-0" >
                      <i class="material-icons text-success" v-if="data.phoneCheck">check_circle</i>
                    </span>
              </div>
              <span class="invalid-feedback text-justify d-block" v-if="data.errorsVal.phone !== ''">
                      <i class="fa fa-info-circle"></i>
                      {{ data.errorsVal.phone }}
                    </span>
            </div>
            <div class="col-sm-12 mt-3">
              <button class="btn btn-lg fw-bold btn-primary d-block w-100 rounded" :class="{'disabled': !data.phoneCheck}" :disabled="!data.phoneCheck" @click="sendCode">
                <template v-if="data.loaded">
                  ارسال
                </template>
                <template v-else>
                  <div class="spinner-border text-light ms-2 align-middle" role="status">
                    <span class="sr-only">Loading...</span>
                  </div>
                  لطفا صبر کنید...
                </template>
              </button>
            </div>
          </template>
          <template v-if="data.step === 2">
            <div class="col-sm-12 my-2">
              <div class="row">
                <div class="col-sm-12 d-flex align-items-center justify-content-center">
                  <button class="btn btn-light bg-light border-0 shadow-sm" @click="back" style="display: flex; align-items: center;">
                    <i class="material-symbols-outlined align-top font-size-20 text-dark" style="cursor: pointer;"
                    >edit_square</i>
                    {{ data.phone }}
                  </button>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-center">
                  <label class="my-2 my-3" for="number1"
                  >
                    <span>کد ارسال شده را وارد نمایید.</span>
                  </label>
                </div>
                <div class="col-sm-12 m-auto">
                  <div class="row">
                    <div class="col px-2 d-flex align-items-center justify-content-center">
                      <input id="number5" v-model="data.codeArray[5]" autocomplete="off"
                             class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                             @keydown.delete="handleDelete(5, $event)"
                             @input="codeChange($event,5)">
                    </div>
                    <div class="col px-2 d-flex align-items-center justify-content-center">
                      <input id="number4" v-model="data.codeArray[4]" autocomplete="off"
                             class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                             @keydown.delete="handleDelete(4, $event)"
                             @input="codeChange($event,4)">
                    </div>
                    <div class="col px-2 d-flex align-items-center justify-content-center">
                      <input id="number3" v-model="data.codeArray[3]" autocomplete="off"
                             class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                             @keydown.delete="handleDelete(3, $event)"
                             @input="codeChange($event,3)">
                    </div>
                    <div class="col px-2 d-flex align-items-center justify-content-center">
                      <input id="number2" v-model="data.codeArray[2]" autocomplete="off"
                             class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                             @keydown.delete="handleDelete(2, $event)"
                             @input="codeChange($event,2)">
                    </div>
                    <div class="col px-2 d-flex align-items-center justify-content-center">
                      <input id="number1" v-model="data.codeArray[1]" autocomplete="off"
                             class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                             @keydown.delete="handleDelete(1, $event)"
                             @input="codeChange($event,1)">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="data.errorsVal.code !== ''" class="col-sm-12">
                    <span class="invalid-feedback text-justify d-block">
                      <i class="fa fa-info-circle"></i>
                      {{ data.errorsVal.code }}
                    </span>
            </div>
            <div class="col-sm-12 mt-3">
              <button v-if="data.timer === 0" class="btn btn-link font-size-15 btn-lg text-dark fw-bold d-block w-100 rounded"
                      @click="resendCode">
                <font-icon name="rotate-right" type="regular"></font-icon>
                ارسال مجدد کد
              </button>
              <button v-else class="btn btn-link font-size-15 btn-lg text-dark fw-bold d-block w-100 rounded disabled"
                      disabled>
                {{ timeShow }}
                تا ارسال مجدد کد
              </button>
            </div>
            <div class="col-sm-12 mt-3">
              <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" @click="checkCode">
                تایید کد فعالسازی
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {useAuthStore} from "~/stores/auth";

const router = useRouter();

const auth = useAuthStore();
const showModal = ref(true);

// Data Block
const data = reactive({
  loaded: true,
  step: 1,
  phoneCheck: '',
  code: "",
  errorsVal: {
    phone: "",
    code: "",
  },
  timer: 120,
  codeArray: ["", "", "", "", ""],
  phone: "",
  phoneChanged: true,
  prev_phone: "",
});

const { $api } = useNuxtApp();

const timeShow = computed(() => {
  let minute = Math.floor(data.timer / 60);
  minute = minute.toString().length === 1 ? '0' + minute : minute;

  let second = data.timer - (minute * 60);
  second = second.toString().length === 1 ? '0' + second : second;

  return minute + ':' + second;
});

const validationCheck = (label, type, value) => {
  let error = "";
  if (type === 'phone') {
    if (value !== "") {
      let validFormat = new RegExp('^(09|۰۹)[0-9۰-۹]{9}$');
      if (!validFormat.test(value)) {
        error = 'فرمت ' + label + ' اشتباه است';
      }
    } else {
      error = label + ' خالی می باشد';
    }
  }
  return error;
}

const convertToPersianNumbers = (input) => {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return input.toString().replace(/\d/g, (digit) => persianNumbers[digit]);
}

const convertToEnglishNumbers = (input) => {
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  return input.toString().replace(/[۰-۹]/g, (digit) => englishNumbers[digit.charCodeAt(0) - 1776]);
}

const changeData = () => {
  data.errorsVal.phone = "";
  if(data.phone !== '') {
    let validation = validationCheck('شماره موبایل', 'phone', data.phone);
    data.phone = convertToPersianNumbers(data.phone);
    if (validation !== "") {
      data.phoneCheck = false;
      data.errorsVal.phone = validation;
      setTimeout(() => {
        data.loaded = true;
      }, 1000);
    }else {
      data.phoneCheck = true;
    }
  }else {
    data.phoneCheck = false;
    data.errorsVal.phone = 'شماره موبایل نمی تواند خالی باشد';
  }
}

const clearPhone = () => {
  data.phone = '';
  data.phoneCheck = '';
}

const sendCode = async () => {
  if(data.prev_phone != data.phone) {
    data.phoneChanged = true;
  }
  data.prev_phone = data.phone;

  data.loaded = false;
  if (data.phoneChanged) {
    // API Send
    await $api.create('/auth/changePhone/sendCode', {phone: convertToEnglishNumbers(data.phone) , prev_phone: convertToEnglishNumbers(auth.user.phone),}).then((value) => {
    
      if (!value.data.status) {        
        data.errorsVal.phone = value.data.error;
        data.phoneCheck = false;
        data.loaded = true;
      } else {
        data.loaded = true;
        data.step = 2;
        focusElement('number1');
      }
    }).catch((error) => {
      console.error(error);
    });

    if (data.errorsVal.phone === "") {
      clearTimer();
      setTimer();
    }
  } else {
    if (data.errorsVal.phone === "") {
      setTimeout(() => {
        data.loaded = true;
        data.step = 2;
        focusElement('number1');
      }, 1000);
    }
  }
}

const resendCode = async () => {
  await $api.create('/auth/sendCode',{phone: convertToEnglishNumbers(data.phone)}).then((value) => {
    if(value.data.status) {
      data.errorsVal.phone = value.data.data.error;
      setTimeout(() => {
        data.step = 1;
        data.loaded = true;
      }, 1000);
    }
  }).catch((error) => {
    console.log(error)
  });

  clearTimer();
  setTimer();
  focusElement('number1');
}

const codeChange = (e, num) => {
  e = e || window.event;

  // مقدار قبلی را ذخیره کنیم
  const previousValue = data.codeArray[num];

  // محدود کردن به یک کاراکتر
  if (e.target.value.length > 1) {
    e.target.value = e.target.value.slice(0, 1);
  }

  data.codeArray[num] = e.target.value;
  data.code = data.codeArray.join('');

  // مدیریت حذف کاراکتر
  if (e.inputType === 'deleteContentBackward') {
    if (previousValue === '' && num > 1) { // اگر فیلد خالی بود و داریم حذف میکنیم
      data.codeArray[num-1] = ''; // فیلد قبلی را خالی کنیم
      focusElement('number' + (num - 1));
    }
  } else {
    if (num < 5 && e.target.value !== '') {
      focusElement('number' + (num + 1));
    }
  }

  if (data.code.length === 5) {
    checkCode();
  }
}

const handleDelete = (num, e) => {
  if (e.key === 'Backspace' && data.codeArray[num] === '') {
    if (num > 1) {
      data.codeArray[num-1] = '';
      focusElement('number' + (num-1));
    }
  }
}

const checkCode = async () => {
  await $api.create('/auth/changePhone', {
    phone: convertToEnglishNumbers(data.phone),
    prev_phone: convertToEnglishNumbers(auth.user.phone),
    code: data.code
  }).then((value) => {
    if(value.data.status) {
      showModal.value = false;
      document.querySelector('.modal-backdrop').remove();
      document.body.style.overflow = 'auto';

      
      // Emit event to parent
      emit('done');
    }else {
      data.errorsVal.code = value.data.error;
    }
  }).catch((error) => {
    console.log(error)
  })
}

const setTimer = () => {
  let interval = setInterval(() => {
    data.timer--;
    if (data.timer === 0) {
      clearInterval(interval);
    }
  }, 1000);
}

const clearTimer = () => {
  data.timer = 120;
  const interval_id = window.setInterval(() => {
  }, Number.MAX_SAFE_INTEGER);
  for (let i = 1; i < interval_id; i++) {
    window.clearInterval(i);
  }
}

const back = () => {
  data.code = '';
  data.phoneChanged = false;
  data.codeArray = ["", "", "", "", ""];
  data.step = 1;
}

const focusElement = (id) => {
  setTimeout(() => {
    const element = document.getElementById(id);
    element.select();
    if (element) element.focus();
  }, 100);
}

const emit = defineEmits(['done']);
</script>
