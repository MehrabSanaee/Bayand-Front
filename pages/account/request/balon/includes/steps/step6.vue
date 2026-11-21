<template>
  <div class="row">
    <div v-if="showSuccessAlert" class="alert alert-success border-0 d-flex justify-content-center" role="alert">
          <font-icon color="#28A745" name="check-circle" size="25" type="regular"/>
          <span class="px-3 font-size-14">مدارک با موفقیت ارسال شد. پس از تایید چک توسط تامین‌کننده، به مرحله بعد هدایت خواهید شد.</span>
        </div>
    
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="row">
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" >
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                درخواست
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" >
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
                پرونده
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]" >
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
               اعتبارسنجی
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 6},{'btn-outline-light bg-white': meta.step != 6}]" >
                <font-icon v-if="meta.step == 6" color="#3022BB" name="check-circle" size="20"/>
               ثبت
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card border-primary" :class="{ 'disabled-block': showSuccessAlert }">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">توضیحات</h5>
            </div>
            <div class="card-body">
              <div class="row">
                
                <div class="col-sm-12 my-2">
                  <div
                      class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert"
                  >
                    <font-icon color="#03A9F4" name="info-circle" size="25" type="regular"/>
                    <span class="px-3 font-size-12"
                    ><b>جهت وارد کردن اطلاعات چک، رعایت موارد زیر الزامی است. هر گونه تغییر، خط خوردگی، ظهرنویسی و یا متن اضافه منجر به عدم تایید خواهد شد و مورد تایید تامین کننده قرار نمی گیرد.</b></span
                    >
                  </div>
                </div>
                
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12" >
                      <img style="display: block; margin: auto;" :src="'/images/check/' + check  + '.svg'" class="img-fluid" alt="">
                    </div>
                    <!-- <div class="col-sm-12 my-2">
                      <ol class="font-size-10" style="padding-right: 20px;">
                        <li> شماره 16 رقمی چک صیادی را در این قسمت می‌توان مشاهده کرد.</li>
                        <li> در این قسمت، تاریخ چک به تاریخ {{ convertToJalali(collateralData?.cheque_date) }} به عدد نوشته شود.</li>
                        <li> در این قسمت، معادل حروفی تاریخ ثبت شود.</li>
                        <li> در این قسمت مبلغ چک معادل {{ $helper.numberToWords(collateralData?.cheque_amount) }} ريال درج گردد.</li>
                        <li> چک باید در وجه {{ collateralData?.pay_to?.name }} درج شود.</li>
                        <li> شناسه ملی باید {{ collateralData?.pay_to?.national_identifier }} درج شود.</li>
                        <li> در این قسمت مبلغ چک معادل {{ $helper.getCurrency(collateralData?.cheque_amount) }} ريال درج شود.</li>
                      </ol>
                    </div> -->

                    <div class="col-sm-12 my-4" >
                  <div class="alert alert-info border-0 d-flex align-items-start" role="alert">
                    <font-icon color="#03A9F4" name="info-circle" size="25" type="regular"/>
                    <ol class="font-size-12" style="padding-right: 20px;">
                        <li><b> شماره 16 رقمی چک صیادی را در این قسمت می‌توان مشاهده کرد.</b></li>
                        <li><b> در این قسمت، تاریخ چک به تاریخ {{ convertToJalali(collateralData?.cheque_date) }} به عدد نوشته شود.</b></li>
                        <li><b>در این قسمت، معادل حروفی تاریخ ثبت شود.</b></li>
                        <li><b> در این قسمت مبلغ چک معادل {{ $helper.numberToWords(collateralData?.cheque_amount) }} ريال درج گردد.</b></li>
                        <li><b> چک باید در وجه {{ collateralData?.pay_to?.name }} درج شود.</b></li>
                        <li><b> شناسه ملی باید {{ collateralData?.pay_to?.national_identifier }} درج شود.</b></li>
                        <li><b> در این قسمت مبلغ چک معادل {{ $helper.getCurrency(collateralData?.cheque_amount || 0) }} ريال درج شود.</b></li>
                        <li><b>ثبت صیادی با شرح و بابت "تودیع وثیقه" انجام شود.</b></li>

                      </ol>                  
                    </div>
                </div>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>

    <div class="col-sm-6">
      <div class="row">
        
        <div class="col-sm-12 my-2" v-if="showCollateralError">
          <div 
              class="alert alert-danger border-0 d-flex justify-content-center"
              role="alert">
            <font-icon color="#DC3545" name="exclamation-circle" size="25" type="regular"/>
            <span class="px-3 font-size-10">خطا در دریافت اطلاعات وثیقه. لطفا دوباره تلاش کنید.</span>
          </div>
        </div>
        
        <div v-if="showEditAlert && !showSuccessAlert" class="alert alert-warning border-0 d-flex justify-content-center" role="alert">
          <font-icon color="#FFC107" name="exclamation-circle" size="25" type="regular"/>
          <span class="px-3 font-size-10">
            لطفا
            <template v-if="needCorrection.includes('cheque_number')"> شماره چک </template>
            <template v-if="needCorrection.includes('cheque_image')">و تصویر چک </template>
            را مجدداً ارسال کنید.
          </span>
        </div>
        <div v-if="chequeReason" class="alert alert-warning border-0 d-flex justify-content-center" role="alert">
          <font-icon color="#FFC107" name="exclamation-circle" size="25" type="regular"/>
          <span class="px-3 font-size-10">{{ chequeReason }}</span>
        </div>

        <div class="col-sm-12 my-2" v-if="collateralSaveError">
          <div 
              class="alert alert-danger border-0 d-flex justify-content-center"
              role="alert">
            <font-icon color="#DC3545" name="exclamation-circle" size="25" type="regular"/>
            <span class="px-3 font-size-10">{{ collateralSaveMessage }}</span>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card border-primary" :class="{ 'disabled-block': showSuccessAlert }">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">نکات قابل توجه در تنظیم چک</h5>
            </div>
            <div class="card-body" style="padding-left: 0;">
              <div class="row">
                <div class="col-sm-12">
                  <ul style="padding-left: 0; padding-right: 10px;" class="font-size-11">
                    <li>
                      تنها چک صیادی بنفش رنگ به نام شخص متقاضی مجاز است و چک صادر شده نباید هیچ گونه خط خوردگی، متن اضافه و پشت نویسی داشته باشد.
                    </li>
                    <li>
                      چک صیادی همه بانک ها قابل قبول است.
                    </li>
                    <li>
                      از نوشتن خط ممتد (-) بجای رقم صفر (0) و معادل سازی ریال به تومان خودداری کنید.
                    </li>
                    <li>رقم درج شده در چک، نشان دهنده مبلغ ضمانت شماست و به معنی مبلغ نهایی بازپرداخت نیست.</li>
                    <li>از نوشتن کلمه <b>ضمانت</b> رو یا پشت چک خودداری کنید</li>
                    <li>توجه کنید شماره شعبه و شناسه ۱۶ رقمی چک مخدوش یا ناخوانا نشده باشد.</li>
                    <li>پیش از بارگزاری تصویر، چک باید در سامانه صیاد با شرح و بابت "تودیع وثیقه" ثبت شود.</li>

                  </ul>
                </div>
               

               
              </div>
            </div>
          </div>
        </div>

        
        <div class="col-sm-12 my-2">
          <div class="card border-primary" :class="{ 'disabled-block': showSuccessAlert }">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">مدارک مورد نیاز</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="enableCheckImage && openModal('checkFront')" :class="{'disabled-block': !enableCheckImage || showSuccessAlert || showCollateralError}">
                        <div class="card-body d-flex align-items-center justify-content-between rounded py-2">
                          <span>تصویر روی چک <span class="text-right" style="color: red;">*</span></span>
                          <div>

                            <span style="cursor: pointer;"  v-if="!images['checkFront']">
                                <span class="font-size-12">
                                  ارسال تصویر
                                </span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20"
                                           type="regular"/>
                              </span>
                            <span style="cursor: pointer;"  v-else>
                                <span class="font-size-12">
                                  ویرایش
                                </span>
                                <font-icon class="align-top me-1" color="#837AD6" name="edit" size="20"
                                           type="regular"/>
                              </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-if="images['checkFront']" class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-3">
                          <img alt="" class="img-fluid" :src="images['checkFront']">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
               

                <div class="col-sm-12 my-2">
                  <div class="form-group">
                    <label for="check-number" class="mb-2">شماره 16 رقمی چک صیادی<span class="text-right" style="color: red;">*</span></label>
                    <div class="input-group border border-1 rounded mb-3">
                    <span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">
                      <font-icon :name="iconStatus.name" :size="25" type="regular" :color="iconStatus.color"></font-icon>
                    </span>
                      <input
                          type="number"
                          class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0"
                          id="check-number"
                          placeholder="شماره 16 رقمی چک را مطابق با توضیحات وارد کنید."
                          aria-label="Username"
                          aria-describedby="basic-addon1"
                          maxlength="16"
                          @input="checkSerial"
                          v-model="serial"
                          :disabled="!enableSerialInput || showSuccessAlert || showCollateralError"
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <!-- <button :disabled="!submitBtn" @click="submitDocs()"  class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14 ">ارسال</button> -->
          <button :disabled="showSuccessAlert || showCollateralError || (lastStepStatus === 'cheque_need_correction' && !enableSerialInput && !enableCheckImage)" @click="submitDocs()"  class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14 ">ارسال</button>
        </div>
        
        
      </div>
    </div>
    
  </div>
  <file-uploader
      :showModal="showModal"
      :closeModal="closeModal"
      :uploadData="uploadModalData"
      @filePath="uploadDone"
  />
  

  
</template>

<script setup>
import fileUploader from "~/pages/account/request/create/includes/modal/fileUpload.vue";
import { onMounted } from 'vue';
import moment from "moment-jalaali";

defineProps({
  data: Object,
  meta: Object,
});
const collateralSaveError = ref(false);
const showCollateralError = ref(false);
const collateralSaveMessage = ref('');
const showSuccessAlert = ref(false);
const emit = defineEmits(['changeStep']);
const changeStep = (step) => {
  emit('changeStep', step);
}

const config = useRuntimeConfig();
const auth = useAuthStore();
const route = useRoute();

const incomeDocReq = ref(true);
const sum = ref();
const checkDate = ref();

// اضافه کردن متغیر برای ذخیره اطلاعات وثیقه
const collateralData = ref(null);
const lastStepStatus = ref('');
const showEditAlert = ref(false);
const needCorrection = ref([]);
const enableSerialInput = ref(true);
const enableCheckImage = ref(true);
const chequeReason = ref('');

onMounted(async () => {
  // دریافت اطلاعات آخرین مرحله
  try {
    const response = await useFetch("/balon/getLastStep", {
      method: "GET",
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    if (response.data.value && response.data.value.status) {
      lastStepStatus.value = response.data.value.status;
      // بررسی فیلدهای نیازمند اصلاح
      if (lastStepStatus.value === 'cheque_need_correction') {
        showEditAlert.value = true;
        showSuccessAlert.value = false;
        needCorrection.value = response.data.value.need_correction || [];
        // فعال/غیرفعال کردن فیلدها بر اساس need_correction
        enableSerialInput.value = needCorrection.value.includes('cheque_number');
        enableCheckImage.value = needCorrection.value.includes('cheque_image');
        chequeReason.value = response.data.value.reason;
      } else if (lastStepStatus.value === 'cheque_image_need_verification') {
        showSuccessAlert.value = true;
        showEditAlert.value = false;
        enableSerialInput.value = false;
        enableCheckImage.value = false;
      } else {
        showSuccessAlert.value = false;
        showEditAlert.value = false;
        enableSerialInput.value = true;
        enableCheckImage.value = true;
      }
    }
  } catch (error) {
    showSuccessAlert.value = false;
    showEditAlert.value = false;
    enableSerialInput.value = true;
    enableCheckImage.value = true;
  }
  // دریافت اطلاعات وثیقه
  try {
    const response = await useFetch("/balon/collateral", {
      method: "POST",
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    if (response.data.value.status === 'success') {
      collateralData.value = response.data.value.data;
      // اگر موفقیت‌آمیز است و شماره چک موجود است، فیلد را پر کن
      if (showSuccessAlert.value && response.data.value.data?.cheque_number) {
        serial.value = response.data.value.data.cheque_number;
      }
    } 
  } catch (error) {
    showCollateralError.value = true;
  }
});

const check = ref(1);

const uploadModalData = ref('');
const showModal = ref(false);
const openModal = (data) => {
  showModal.value = true;
  uploadModalData.value = data;
}

const closeModal = () => {
  showModal.value = false;
}

const images = reactive([]);
const uploadDone = (data) => {
  images[uploadModalData.value] = data;
  closeModal();
}

const submitBtn = ref(false);
const serial = ref('');
const iconStatus = computed(() => {
  if (serial.value.length === 0){
    return {name: 'pen', color: 'gray'};
  } else if (serial.value.length === 16){
    return {name: 'check-circle', color: '#28A745'};
  } else {
    return { name: 'times-circle', color: '#DC3545' };
  }
});

// Watch for changes in showSuccessAlert and collateralData to pre-fill the serial field
watch([showSuccessAlert, collateralData], ([newShowSuccessAlert, newCollateralData]) => {
  if (newShowSuccessAlert && newCollateralData?.cheque_number) {
    serial.value = newCollateralData.cheque_number;
  }
}, { immediate: true });
const checkSerial = (event) => {
  const value = event.target.value.replace(/\D/g, '');
  if (value.length === 16) {
    submitBtn.value = (incomeDocReq.value === false)
        ? (images['checkBack'] && images['checkFront'])
        : (images['checkBack'] && images['checkFront'] && images['incomeDoc']);

  }
  if (value.length <= 16) { // Ensure the value does not exceed 16 characters
    serial.value = value;
  } else {
    serial.value = value.substring(0, 16);
  }

}


const submitDocs = async () => {
  try {
    // اعتبارسنجی شماره سریال
    if (enableSerialInput.value && (!serial.value || serial.value.length !== 16)) {
      throw new Error('شماره سریال چک باید 16 رقم باشد');
    }
    // اعتبارسنجی تصاویر
    if (enableCheckImage.value && !images['checkFront']) {
      throw new Error('لطفا تصویر روی چک را آپلود کنید');
    }
    // ذخیره شماره سریال اگر فعال است
    if (enableSerialInput.value) {
      const storeSerialResponse = await useFetch("/balon/storeCheckSerial", {
        method: "POST",
        body: { serial: serial.value },
        baseURL: config.public.apiBaseUrl,
        headers: {
          Authorization: `Bearer ${auth.getToken()}`
        }
      });
      if (!storeSerialResponse.data.value?.status === 'success') {
        throw new Error('خطا در ذخیره شماره سریال');
      }
    }
    // ارسال وثیقه یا ویرایش وثیقه
    let url = "/balon/sendCollateral";
    if (lastStepStatus.value === 'cheque_need_correction') {
      url = "/balon/editCollateral";
    }
    const sendCollateralResponse = await useFetch(url, {
      method: "POST",
      body: { serial: serial.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    if (sendCollateralResponse.data.value?.status === 'success') {
      showSuccessAlert.value = true;
    } else {
      throw new Error(sendCollateralResponse.data.value?.message || 'خطا در ارسال وثیقه');
    }
  } catch (error) {
    collateralSaveError.value = true;
    collateralSaveMessage.value = error.message || 'خطا در ارسال مدارک. لطفا دوباره تلاش کنید.';
  } finally {
    submitBtn.value = false;
  }
}

const convertToJalali = (date) => {
  return moment(date).format('jYYYY/jMM/jDD'); //convert date to jalali format
};


</script>

<style scoped>
.disabled-block {
  pointer-events: none;
  opacity: 0.5;
}
</style>