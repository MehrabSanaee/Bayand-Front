<template>
  <div class="w-100 vh-100 d-flex align-items-start justify-content-center">
    <div class="card border-0 w-600-px">
      <div class="card-body">
        <div class="row">
          <div class="col-sm-12">
            <div class="row">
              <div class="col-sm-12 d-flex align-items-center justify-content-between my-2">
                <h5 class="m-0 text-center fw-bold">ثبت نام</h5>
                <img src="/images/shapes/hand-mobile.png" alt="">
              </div>
              <div class="col-sm-6 my-2">
                <label class="my-2 text-dark fw-bold" for="fname">نام</label>
                <div :class="[{'border-success': data.form.fname !== '' && data.errorsVal.fname === ''},{'border-danger': data.form.fname !== '' && data.errorsVal.fname !== ''}]"
                     class="input-group mb-3 border rounded border-1">
                    <span class="input-group-text rounded-right bg-transparent border-0">
                      <i v-if="data.form.fname !== ''" class="material-symbols-outlined text-secondary" :class="[{'text-success': data.form.fname !== '' && data.errorsVal.fname === ''},{'text-danger': data.form.fname !== '' && data.errorsVal.fname !== ''}]"
                         style="cursor: pointer;" @click="clearInput('fname')">cancel</i>
                    </span>
                  <input id="fname" v-model="data.form.fname" class="form-control py-3 border-0"
                         placeholder="نام" type="text" @keyup="changeData('fname')">
                  <span class="input-group-text rounded-left bg-transparent border-0">
                      <i v-if="data.phoneCheck" class="material-icons text-success">check_circle</i>
                    </span>
                </div>
                <span v-if="data.errorsVal.fname !== ''" class="invalid-feedback text-justify d-block">
                      <i class="fa fa-info-circle"></i>
                      {{ data.errorsVal.fname }}
                    </span>
              </div>
              <div class="col-sm-6 my-2">
                <label class="my-2 text-dark fw-bold" for="lname">نام خانوادگی</label>
                <div class="input-group mb-3 border rounded border-1" :class="[{'border-success': data.form.lname !== '' && data.errorsVal.lname === ''},{'border-danger': data.form.lname !== '' && data.errorsVal.lname !== ''}]">
                    <span class="input-group-text rounded-right bg-transparent border-0">
                      <i v-if="data.form.lname !== ''" class="material-symbols-outlined text-secondary" :class="[{'text-success': data.form.lname !== '' && data.errorsVal.lname === ''},{'text-danger': data.form.lname !== '' && data.errorsVal.lname !== ''}]"
                         style="cursor: pointer;" @click="clearInput('lname')">cancel</i>
                    </span>
                  <input id="lname" v-model="data.form.lname" class="form-control py-3 border-0"
                         placeholder="نام خانوادگی" type="text" @keyup="changeData('lname')">
                  <span class="input-group-text rounded-left bg-transparent border-0">
                      <i v-if="data.phoneCheck" class="material-icons text-success">check_circle</i>
                    </span>
                </div>
                <span v-if="data.errorsVal.lname !== ''" class="invalid-feedback text-justify d-block">
                      <i class="fa fa-info-circle"></i>
                      {{ data.errorsVal.lname }}
                    </span>
              </div>

              <div class="col-sm-12 my-2">
                <label class="my-2 text-dark fw-bold" for="melicode">کدملی</label>
                <div class="input-group mb-3 border rounded border-1" :class="[{'border-success': data.form.melicode !== '' && data.errorsVal.melicode === ''},{'border-danger': data.form.melicode !== '' && data.errorsVal.melicode !== ''}]">
                    <span class="input-group-text rounded-right bg-transparent border-0">
                      <i v-if="data.form.melicode !== '' && data.errorsVal.melicode == ''" class="material-symbols-outlined text-secondary" :class="[{'text-success': data.form.melicode !== '' && data.errorsVal.melicode === ''},{'text-danger': data.form.melicode !== '' && data.errorsVal.melicode !== ''}]"
                         style="cursor: pointer;" @click="clearInput('melicode')">check</i>
                      <i v-else class="material-symbols-outlined text-secondary" :class="[{'text-success': data.form.melicode !== '' && data.errorsVal.melicode === ''},{'text-danger': data.form.melicode !== '' && data.errorsVal.melicode !== ''}]"
                         style="cursor: pointer;" @click="clearInput('melicode')">cancel</i>
                    </span>
                  <input id="melicode" v-model="data.form.melicode" class="form-control py-3 border-0"
                         maxlength="10" placeholder=" کد ملی خود را وارد نمایید." type="text" @keyup="changeData('melicode')">
                  <span class="input-group-text rounded-left bg-transparent border-0">
                      <i v-if="data.phoneCheck" class="material-icons text-success">check_circle</i>
                    </span>
                </div>
                <span v-if="data.errorsVal.melicode !== ''" class="invalid-feedback text-justify d-block">
                      <i class="fa fa-info-circle"></i>
                      {{ data.errorsVal.melicode }}
                    </span>
              </div>

              <div class="col-sm-12 my-2">
                <label class="my-2 text-dark fw-bold" for="year">تاریخ تولد</label>
                <div class="row">
                  <div class="col">
                    <select v-model="data.birth.day" class="form-select mb-3 py-3 border rounded border-1" :class="[{'border-success': data.form.birth !== '' && data.errorsVal.birth === ''},{'border-danger': data.form.birth !== '' && data.errorsVal.birth !== ''}]"
                            @change="selectDate">
                      <option value="">روز</option>
                      <option v-for="i in 31" :value="i.toString().length === 1 ? '0' + i : i">{{ i.toString().length === 1 ? '0' + i : i }}</option>
                    </select>
                  </div>
                  <div class="col">
                    <select v-model="data.birth.month" class="form-select mb-3 py-3 border rounded border-1" :class="[{'border-success': data.form.birth !== '' && data.errorsVal.birth === ''},{'border-danger': data.form.birth !== '' && data.errorsVal.birth !== ''}]"
                            @change="selectDate">
                      <option value="">ماه</option>
                      <option v-for="(month) in data.months" :value="month.value">{{ month.title }}</option>
                    </select>
                  </div>
                  <div class="col">
                    <select v-model="data.birth.year" class="form-select mb-3 py-3 border rounded border-1" :class="[{'border-success': data.form.birth !== '' && data.errorsVal.birth === ''},{'border-danger': data.form.birth !== '' && data.errorsVal.birth !== ''}]"
                            @change="selectDate">
                      <option value="">سال</option>
                      <option v-for="i in 101" :value="1300 + (i - 1)">{{ 1300 + (i - 1) }}</option>
                    </select>
                  </div>
                </div>
                <span v-if="data.errorsVal.birth !== ''" class="invalid-feedback text-justify d-block">
                  <i class="fa fa-info-circle"></i>
                  {{ data.errorsVal.birth }}
                </span>
              </div>

              <div class="col-sm-12 my-3">
                <div class="form-check d-flex align-items-center">
                  <input id="flexCheckChecked" class="form-check-input" @change="changeData('check')" v-model="data.form.check" type="checkbox">
                  <label class="form-check-label mx-3" for="flexCheckChecked">
                    تمامی                    <a href="https://bayand.ir/terms" target="_blank" class="text-info">شرایط و ضوابط</a>
                    را مطالعه و قبول دارم
                  </label>
                </div>
              </div>

              <div class="col-sm-12">
                <button :class="{'disabled': !data.check}" :disabled="!data.check"
                        class="btn btn-lg fw-bold btn-primary d-block w-100 rounded" @click="submitForm">
                  <template v-if="data.loaded">
                    ارسال
                  </template>
                  <template v-else>
                    <div class="spinner-border text-light ms-2 align-middle" role="status">
                      <span class="sr-only">Loading...</span>
                    </div>
                    <span class="font-size-14">لطفا صبر کنید... (در حال دریافت اطلاعات از ثبت احوال)</span>

                  </template>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {reactive} from "vue";

import {useAuthStore} from "~/stores/auth";

const router = useRouter();

const auth = useAuthStore();
useHead({
  title: 'ثبت نام'
});
// Data Block
const data = reactive({
  loaded: true,
  step: 1,
  check: false,
  errorsVal: {
    fname: "",
    lname: "",
    melicode: "",
    birth: "",
  },
  form: {
    fname: "",
    lname: "",
    melicode: "",
    birth: "",
    check: ""
  },
  birth: {
    day: "",
    month: "",
    year: "",
  },
  months: [
    {
      title: 'فروردین',
      value: '01'
    },
    {
      title: 'اردیبهشت',
      value: '02'
    },
    {
      title: 'خرداد',
      value: '03'
    },
    {
      title: 'تیر',
      value: '04'
    },
    {
      title: 'مرداد',
      value: '05'
    },
    {
      title: 'شهریور',
      value: '06'
    },
    {
      title: 'مهر',
      value: '07'
    },
    {
      title: 'آبان',
      value: '08'
    },
    {
      title: 'آذر',
      value: '09'
    },
    {
      title: 'دی',
      value: '10'
    },
    {
      title: 'بهمن',
      value: '11'
    },
    {
      title: 'اسفند',
      value: '12'
    },
  ]
});

const {$api} = useNuxtApp();

const validationCheck = (label, type, value) => {
  let error = "";
  if (type === 'fname') {
    if (value === "") {
      error = label + ' خالی می باشد.';
    }
  }

  if (type === 'lname') {
    if (value === "") {
      error = label + ' خالی می باشد.';
    }
  }

  if (type === 'melicode') {
    if (value !== "") {
      if(!checkCodeMeli(value)) {
        error = 'فرمت ' + label + ' اشتباه است.';
      }
    }else {
      error = label + ' خالی می باشد.';
    }
  }

  if (type === 'birth') {
    if (value !== "") {
      let validFormat = new RegExp('^(1[3-4]\\d{2})\\/(0[1-9]|1[0-2])\\/(0[1-9]|[12]\\d|3[01])$');
      if (!validFormat.test(value)) {
        error = 'فرمت ' + label + ' اشتباه است.';
      }
    }else {
      error = label + ' خالی می باشد.';
    }
  }

  return error;
}

const clearInput = (input) => {
  eval("data.form." + input + " = '' ")
  updateSubmitButtonState();
}

const changeData = (type) => {
  data.errorsVal = {
    fname: "",
    lname: "",
    melicode: "",
    birth: "",
  };
  if (type === 'birth') {
    data.errorsVal.birth = validationCheck('تاریخ تولد', 'birth', data.form.birth);
  }

  if (type === 'fname') {
    data.errorsVal.fname = validationCheck('نام', 'fname', data.form.fname);
  }

  if (type === 'lname') {
    data.errorsVal.lname = validationCheck('نام خانوادگی', 'lname', data.form.lname);
  }

  if (type === 'melicode') {
    data.errorsVal.melicode = validationCheck('کد ملی', 'melicode', data.form.melicode);
  }

  Object.keys(data.errorsVal).forEach((item) => {
    if(eval("data.form." + item +  " !== '' && data.errorsVal." + item +  "  !== ''") ) {
      data.check = false;
    }
  });

  updateSubmitButtonState();
}

const selectDate = () => {
  data.form.birth = data.birth.year + '/' + data.birth.month + '/' + data.birth.day;
  changeData('birth');
  updateSubmitButtonState();
}

const checkCodeMeli = (code) => {
  const L = code.toString().length;

  if (L !== 10) return false;

  const invalidCodes = [
    '0000000000', '1111111111', '2222222222', '3333333333',
    '4444444444', '5555555555', '6666666666', '7777777777',
    '8888888888', '9999999999'
  ];

  if (invalidCodes.includes(code)) {
    return true;
  }

  if (L < 8 || parseInt(code) === 0) return false;
  code = ('0000' + code).substr(-10);
  if (parseInt(code.substr(3, 6)) === 0) return false;
  const c = parseInt(code.substr(9, 1));
  let sum = 0;

  for (let i = 0; i < 9; i++) {
    sum += parseInt(code.substr(i, 1)) * (10 - i);
  }

  sum = sum % 11;
  return (sum < 2 && c === sum) || (sum >= 2 && c === (11 - sum));
};
const isFormValid = () => {
  if (data.form.fname !== '' &&
      data.form.lname !== '' &&
      data.form.melicode !== '' &&
      data.form.birth !== '' &&
      data.form.check){

    return true;
  }
  return false;
}

const updateSubmitButtonState = () => {
  data.check = isFormValid();
}
const route = useRoute();
const submitForm = async () =>{
  data.loaded = false;
  await $api.create('/auth/registerForm', {
    fname: data.form.fname,
    lname: data.form.lname,
    melicode: data.form.melicode,
    brith: data.form.birth,
    phone: route.query.phone,
  }).then((value) => {
    if (value.data.status){
      data.loaded = true;
      auth.setToken(value.data.token);
      auth.setUser(value.data.user);
      router.push('/');
    } else {
      if (value.data.error){
        data.errorsVal.melicode = value.data.error;
      } else if(value.data.errorBrith){
        data.errorsVal.birth = value.data.errorBrith;
      }
      data.loaded = true;
    }

  }).catch((value) => {
    data.errorsVal.melicode = value.data.error;
  });
}

</script>
