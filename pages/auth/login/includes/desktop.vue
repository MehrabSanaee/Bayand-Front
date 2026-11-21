<template>
  <div class="position-absolute" style="right: 20px; top: 20px;">
    <nuxt-link to="/" >
      <img alt="Logo" src="/images/logo-text.jpg" style="height: 40px;">
    </nuxt-link>
  </div>
  <div class="position-absolute" style="left: calc(30% + 20px); top: 20px;">
    <nuxt-link to="https://bayand.ir" >
      <span style="margin-left: 20px"> صفحه اصلی  </span>
    </nuxt-link>
    <nuxt-link to="https://bayand.ir/about.html" >
      <span style="margin-left: 20px"> درباره ما </span>
    </nuxt-link>
    <nuxt-link to="https://bayand.ir/contact.html" >
      <span>تماس با ما</span>
    </nuxt-link>
  </div>
  <div class="w-100 vh-100 d-flex align-items-center justify-content-center">
    <div class="card border-0 w-600-px">
      <div class="card-body">

        <div class="row">
          <div class="col-sm-12">
            <div class="row">
              <div class="col-sm-12 mt-4 mb-5">
                <h5 class="m-0 text-center fw-bold">ورود / ثبت نام</h5>
              </div>
              <template v-if="data.step === 1">
                <div class="col-sm-12 my-2">
                  <label class="my-2 text-dark fw-bold" for="phone">شماره موبایل خود را وارد کنید</label>
                  <div class="input-group mb-3 border rounded border-1" :class="[{'border-success': data.phoneCheck === true},{'border-danger': data.phoneCheck === false}]">
                    <span class="input-group-text rounded-right bg-transparent border-0" >
                      <i class="fas fa-times text-secondary" v-if="data.phone !== ''" style="cursor: pointer;" @click="clearPhone"></i>
                    </span>
                    <input type="text" @input="changeData" class="form-control text-center py-3 border-0" v-model="data.phone" id="phone" maxlength="11">
                    <span class="input-group-text rounded-left bg-transparent border-0" >
                      <i class="fas fa-check text-success" v-if="data.phoneCheck"></i>
                    </span>
                  </div>
                  <span class="invalid-feedback text-justify d-block" v-if="data.errorsVal.phone !== ''">
                      <i class="fas fa-info-circle"></i>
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
                      <button class="btn btn-light bg-light border-0 shadow-sm" @click="back">
                        <i class="fas fa-edit align-top font-size-20 text-dark" style="cursor: pointer;"></i>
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
                          <input id="number4" v-model="data.codeArray[4]" autocomplete="off"
                                   @keydown="handleKeyDown($event, 4)"
                                 class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                                 @input="codeChange($event,4)">
                        </div>
                        <div class="col px-2 d-flex align-items-center justify-content-center">
                          <input id="number3" v-model="data.codeArray[3]" autocomplete="off"
                                   @keydown="handleKeyDown($event, 3)"
                                 class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                                 @input="codeChange($event,3)">
                        </div>
                        <div class="col px-2 d-flex align-items-center justify-content-center">
                          <input id="number2" v-model="data.codeArray[2]" autocomplete="off"
                                   @keydown="handleKeyDown($event, 2)"
                                 class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                                 @input="codeChange($event,2)">
                        </div>
                        <div class="col px-2 d-flex align-items-center justify-content-center">
                          <input id="number1" v-model="data.codeArray[1]" autocomplete="off"
                                   @keydown="handleKeyDown($event, 1)"
                                 class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                                 @input="codeChange($event,1)">
                        </div>
                        <div class="col px-2 d-flex align-items-center justify-content-center">
                          <input id="number0" v-model="data.codeArray[0]" autocomplete="off"
                                   @keydown="handleKeyDown($event, 0)"
                                 class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                                 @input="codeChange($event,0)">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="data.errorsVal.code !== ''" class="col-sm-12">
                    <span class="invalid-feedback text-justify d-block">
                      <i class="fas fa-info-circle"></i>
                      {{ data.errorsVal.code }}
                    </span>
                </div>
                <div class="col-sm-12 mt-3">
                  <button v-if="data.timer === 0" class="btn btn-link font-size-15 btn-lg text-dark fw-bold d-block w-100 rounded"
                          @click="resendCode">
                    <i class="fas fa-redo"></i>
                    ارسال مجدد کد
                  </button>
                  <button v-else class="btn btn-link font-size-15 btn-lg text-dark fw-bold d-block w-100 rounded disabled"
                          disabled>
                    {{ timeShow }}
                    تا ارسال مجدد کد
                  </button>
                </div>
                <div class="col-sm-12 mt-3">
                  <button
                    class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"
                    @click="checkCode"
                    :disabled="data.verifying || data.code.length !== 5"
                    :class="{'disabled': data.verifying || data.code.length !== 5}"
                  >
                    <template v-if="!data.verifying">
                      تایید کد فعالسازی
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {useAuthStore} from "~/stores/auth";

const router = useRouter();
const route = useRoute();
const redirect = route.query.redirect;


const auth = useAuthStore();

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
  verifying: false,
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
      // تبدیل اعداد به فارسی
    }
  }else {
    data.phoneCheck = false;
    data.errorsVal.phone = 'شماره موبایل نمی تواند خالی باشد';
  }
}

const convertToPersianNumbers = (input) => {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return input.toString().replace(/\d/g, (digit) => persianNumbers[digit]);
}
const convertToEnglishNumbers = (input) => {
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  return input.toString().replace(/[۰-۹]/g, (digit) => englishNumbers[digit.charCodeAt(0) - 1776]);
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
    try {
      // API Send
      const response = await $api.create('/auth/sendCode', {phone: convertToEnglishNumbers(data.phone)});
      if (!response.data.status) {
        data.errorsVal.phone = response.data.error;
        data.phoneCheck = false;
        data.loaded = true;
      } else {
        data.loaded = true;
        data.step = 2;
        focusElement('number0');
      }

      if (data.errorsVal.phone === "") {
        clearTimer();
        setTimer();
      }
    } catch (error) {
      console.error('Error sending code:', error);
      data.loaded = true;
      data.errorsVal.phone = 'خطا در ارتباط با سرور. لطفا دوباره تلاش کنید.';
    }
  } else {
    if (data.errorsVal.phone === "") {
      setTimeout(() => {
        data.loaded = true;
        data.step = 2;
        focusElement('number0');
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
  focusElement('number0');
}

const codeChange = (e, index) => {
  const value = e.target.value;

  if (value.length > 1) {
    e.target.value = value.slice(0, 1);
  }
  data.codeArray[index] = e.target.value;

  if (e.target.value && index < 4) {
    focusElement(`number${index + 1}`);
  }

  data.code = data.codeArray.join('');
  if (data.code.length === 5) {
    data.errorsVal.code = "";
    if (!data.verifying) {
      data.verifying = true;
      checkCode();
    }
  }
}

const handleKeyDown = (e, index) => {
  if (e.key === 'Backspace' && !data.codeArray[index] && index > 0) {
    focusElement(`number${index - 1}`);
  }
}

const checkCode = async () => {
  // در شروع اعتبارسنجی، دکمه را غیرفعال کنیم
  data.errorsVal.code = "";
  data.verifying = true;
  try {
    const value = await $api.create('/auth/verifyCode', {
      phone: convertToEnglishNumbers(data.phone),
      code: data.code
    });
    if (value.data.status) {
      if (value.data.status === 'register') {
        // قبل از redirect، وضعیت verifying را reset کنیم
        return router.push({ path: '/auth/register', query: { phone: convertToEnglishNumbers(data.phone) } });
      } else {
        // قبل از redirect، وضعیت verifying را reset کنیم
        auth.setToken(value.data.token);
        auth.setUser(value.data.user);
        if (redirect) {
          return router.push(`/account/${redirect}`);
        } else {
          return router.push('/account');
        }
      }
    } else {
      data.errorsVal.code = value.data.error;
      // در صورت خطا، مجدد دکمه فعال شود
      data.verifying = false;
    }
  } catch (error) {
    // خطای ارتباطی نیز دکمه را فعال کند
    data.verifying = false;
    console.error('Error verifying code:', error);
  }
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

// Add Font Awesome CDN link at the top of the script
const head = useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'
    }
  ]
})

</script>
