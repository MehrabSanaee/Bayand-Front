<template>
  <div class="modal fade show" v-if="showModal" @close="showModal = false" id="validationOTP" tabindex="-1" aria-labelledby="validationOTPLabel"
       style="display: block;background: rgba(0, 0, 0, 0.1);backdrop-filter: blur(2px);"
       aria-modal="true" role="dialog">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6
            class="modal-title fw-bold" id="validationOTPLabel">کد اعتبار سنجی</h6></div>
        <div class="modal-body">
          <div class="col-sm-12 my-2">
            <div class="row">

              <div class="col-sm-12 d-flex align-items-center justify-content-center">
                <label class="my-2 my-3" for="number1"
                >
                  <span>کد ارسال شده به شماره موبایل خود را جهت اعتبار سنجی وارد نمایید</span>
                </label>
              </div>
              <div class="col-sm-12 m-auto">
                <div class="row">
                  <div class="col px-2 d-flex align-items-center justify-content-center">
                    <input id="number5" v-model="data.codeArray[5]" autocomplete="off"
                           class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                           @input="codeChange($event,5)">
                  </div>
                  <div class="col px-2 d-flex align-items-center justify-content-center">
                    <input id="number4" v-model="data.codeArray[4]" autocomplete="off"
                           class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                           @input="codeChange($event,4)">
                  </div>
                  <div class="col px-2 d-flex align-items-center justify-content-center">
                    <input id="number3" v-model="data.codeArray[3]" autocomplete="off"
                           class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                           @input="codeChange($event,3)">
                  </div>
                  <div class="col px-2 d-flex align-items-center justify-content-center">
                    <input id="number2" v-model="data.codeArray[2]" autocomplete="off"
                           class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
                           @input="codeChange($event,2)">
                  </div>
                  <div class="col px-2 d-flex align-items-center justify-content-center">
                    <input id="number1" v-model="data.codeArray[1]" autocomplete="off"
                           class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"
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
            <button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded" :disabled="data.code.length !== 5" @click="checkCode">
              تایید کد فعالسازی
            </button>
          </div>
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
const emit = defineEmits(['confirmed']);

// Data Block
const data = reactive({
  loaded: true,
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

const {$api} = useNuxtApp();

const codeChange = (e, num) => {
  e = e || window.event;
  if (e.target.value.length > 1) {
    e.target.value = e.target.value.slice(0, 1);
  }
  data.codeArray[num] = e.target.value;
  data.code = data.codeArray.join('');

  if (e.inputType === 'deleteContentBackward') {
    if (num !== 1) {
      focusElement('number' + (num - 1));
    }
  } else {
    if (num !== 5) {
      focusElement('number' + (num + 1));
    }
  }

  if (data.code.length === 5) {
    checkCode();
  }
}


//! Complete Code
//? Send request for get otp
//? Show loader
const checkCode = async () => {
  await $api.create('/loan/validationOtp', {
    code: data.code} ,{
    headers: {
      Authorization: `Bearer ${auth.getToken()}`
    }
  }).then((value) => {
    if (value.data.status === 'success'){             //if validation rank is OK
      showModal.value = false;
      emit('confirmed' , value.data);
    } else if (value.data.status === 'error') {       //if validation rank in not ok
      showModal.value = false;
      emit('confirmed' , value.data);
    } else {
        data.errorsVal.code = value.data.message;
    }
  }).catch((error) => {
    data.errorsVal.code = 'مشکلی در ارتباط با سرور پیش آماده با پشتیبانی تماس حاصل فرمایید';
  })
}

const focusElement = (id) => {
  setTimeout(() => {
    const element = document.getElementById(id);
    element.select();
    if (element) element.focus();
  }, 100);
}
</script>
