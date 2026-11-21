<template>
  <div class="row">
    <div class="col-sm-12">
      <div class="row">
        <div class="col-sm-5 my-2">
          <div class="row">
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" >
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                1- درخواست
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" >
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
                2 - اعتبارسنجی
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" >
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                3 - مدارک
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 5},{'btn-outline-light bg-white': meta.step != 5}]" >
                <font-icon v-if="meta.step == 5" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت
              </button>
            </div>
          </div>
        </div>
<!--        <div class="col-sm-12 my-2">-->
<!--          <div-->
<!--              class="alert alert-success border-0 p-3"-->
<!--              role="alert"-->
<!--          >-->
<!--            <font-icon color="#00C853" name="info-circle" size="25" type="regular"/>-->
<!--            <span class="px-3 font-size-13"-->
<!--            >اطلاعات ارسالی شما با موفقیت دریافت شد. بین یک تا حداکثر 7 روز آینده مستندات شما بررسی و نتیجه اعلام خواهد شد.</span-->
<!--            >-->
<!--          </div>-->
<!--        </div>-->
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-warning border-0 p-3"
              role="alert"
          >
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="info-circle" size="25" type="regular"/>
            <span class="px-3 font-size-13"
            >متقاضی محترم پس از امضای قرارداد و ثبت درخواست نسبت به ارسال اصل چک تایید شده و قرارداد اقدام نمایید</span
            >
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">تایید اطلاعات</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div
                      class="alert alert-info border-0 p-3"
                      role="alert"
                  >
                    <font-icon color="#03A9F4" name="info-circle" size="25" type="regular"/>
                    <span class="px-3 font-size-13"
                    >
                      لطفا پس از بررسی موارد ذیل نسبت به دریافت و امضای قرارداد اقدام نمایید.
            </span
            >
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" v-model="confirmData1" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">اطلاعات وارد شده را تایید می‌کنم.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" v-model="confirmData2" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">قرارداد را دریافت کرده و تایید می‌کنم.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" v-model="confirmData3" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره {{checkSerial}} خود را ثبت کرده‌ام.</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">ارسال مدارک</h5>
            </div>
            <div class="card-body">
              <div class="row">

                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="radio" v-model="sendType" value="vendor" name="sendType" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره {{checkSerial}} و قرارداد امضا شده خود را حضورا تحویل فروشگاه فلان داده و رسید دریافت کرده‌ام.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="radio" v-model="sendType" value="office" name="sendType" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره {{checkSerial}}  و قرارداد خود را حضورا تحویل دفتر مرکزی بایند داده و رسید دریافت کرده‌ام.</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="row w-100 align-items-center justify-content-end">
            <div class="col-sm-2">
              <button class="btn btn-outline-primary btn-lg py-2 mx-2 d-block w-100" @click="downloadContract()">دانلود قرارداد</button>
            </div>
            <div class="col-sm-2">
              <button :disabled="submitDisable" @click="submitVerify()" class="btn btn-primary btn-lg py-2 mx-2 d-block w-100">ثبت درخواست</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig();
const auth = useAuthStore();
defineProps({
  data: Object,
  meta: Object,
});
const emit = defineEmits(['changeStep']);

const changeStep = (step) => {
  emit('changeStep', step);
}

const check = ref(1);

const changeCheck = (number) => {
  check.value = number;
}
const confirmData1 = ref(false);
const confirmData2 = ref(false);
const confirmData3 = ref(false);
const sendType = ref(false);
const submitDisable = computed(() => !(confirmData1.value && confirmData2.value && confirmData3.value && sendType.value));
const checkSerial = ref('');
onMounted(async () => {
  //Get loan id from url
  const loanId = window.location.href.split('=').pop();
  try {
    const response = await useFetch("/loan/getCheckSerial", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}` // توکن کاربر را اینجا قرار دهید
      }
    });
    checkSerial.value = response.data.value.series;
  } catch (error) {
    console.error(error)
  }
});

const submitVerify = async () => {
  try {
    const response = await useFetch("/loan/storeVerify", {
      method: "POST",
      body: { 'sendType' : sendType.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}` // توکن کاربر را اینجا قرار دهید
      }
    });
    if (response){
      changeStep(6);
    }
  } catch (error) {
    console.error(error)
  }
}

const downloadContract = async () => {
  try {
    const filePath = await $fetch("/loan/generatePdf", {
      method: "GET",
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      },
    });

    // // ایجاد لینک و کلیک خودکار
    const link = document.createElement('a');
    link.href = filePath;
    link.download = 'contract.pdf'; // نام فایل
    document.body.appendChild(link);
    link.click();
    console.log(filePath);
  } catch (error) {
    console.error('Download error:', error);
  }
};

</script>

<style scoped>

</style>