<template>
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-12 my-2">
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
        <div class="col-sm-12 my-2">
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">مدارک مورد نیاز</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="openModal('checkFront')">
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
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="openModal('checkBack')">
                        <div class="card-body d-flex align-items-center justify-content-between rounded py-2">
                          <span>تصویر پشت چک <span class="text-right" style="color: red;">*</span></span>
                          <div>

                            <span style="cursor: pointer;"  v-if="!images['checkBack']">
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
                    <div v-if="images['checkBack']" class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-3">
                          <img alt="" class="img-fluid" :src="images['checkBack']">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="incomeDocReq" class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="openModal('incomeDoc')">
                        <div class="card-body d-flex align-items-center justify-content-between rounded py-2">

                          <span><font-icon color="#03A9F4" name="info-circle" size="20" type="regular" @mouseover="showIncomeDocAlert = true" @mouseleave="showIncomeDocAlert = false"/>تصویر مستندات درآمدی <span class="text-right" style="color: red;">*</span></span>
                          <div>

                            <span style="cursor: pointer;"  v-if="!images['incomeDoc']">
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
                      <div v-if="showIncomeDocAlert" class="alert alert-info border-0 p-2" style="position: absolute; z-index: 999;" role="alert">
                        <span class="px-3 font-size-10">این یک توضیح برای تصویر مستندات درآمدی است.</span>
                      </div>
                    </div>
                    <div v-if="images['incomeDoc']" class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-3">
                          <img alt="" class="img-fluid" :src="images['incomeDoc']">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="incomeDocReq" class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="openModal('workCert')">
                        <div class="card-body d-flex align-items-center justify-content-between rounded py-2">
                          <span>تصویر گواهی اشتغال به کار</span>
                          <div>

                            <span style="cursor: pointer;"  v-if="!images['workCert']">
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
                    <div v-if="images['workCert']" class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-3">
                          <img alt="" class="img-fluid" :src="images['workCert']">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="incomeDocReq" class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="openModal('deduction')">
                        <div class="card-body d-flex align-items-center justify-content-between rounded py-2">
                          <span>تصویر نامه کسر از حقوق</span>
                          <div>

                            <span style="cursor: pointer;"  v-if="!images['deduction']">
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
                    <div v-if="images['deduction']" class="col-sm-12">
                      <div class="row">
                        <div class="col-sm-3">
                          <img alt="" class="img-fluid" :src="images['deduction']">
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
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-7">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">توضیحات</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div
                      class="alert alert-warning border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert"
                  >
                    <font-icon color="#FFC107" name="info-circle" size="25" type="regular"/>
                    <span class="px-3 font-size-10"
                    >جهت وارد کردن اطلاعات چک، رعایت موارد زیر الزامی است. هر گونه تغییر، خط خوردگی، ظهرنویسی و یا متن اضافه منجر به عدم تایید خواهد شد و مورد تایید تامین کننده قرار نمی گیرد.</span
                    >
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div
                      class="alert alert-info border-0 p-2"
                      role="alert"
                  >
                    <font-icon color="#03A9F4" name="info-circle" size="25" type="regular"/>
                    <span class="px-3 font-size-10">روی شماره‌های مندرج بر عکس چک کلیک کنید تا توضیحات را ببینید.</span>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-6">
                      <div class="row">
                        <div class="col-sm-12 my-2">
                          <div class="row row-cols-7">
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 1},{'bg-light text-dark': check != 1}]" @click="changeCheck(1)">1</div>
                            </div>
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 2},{'bg-light text-dark': check != 2}]" @click="changeCheck(2)">2</div>
                            </div>
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 3},{'bg-light text-dark': check != 3}]" @click="changeCheck(3)">3</div>
                            </div>
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 4},{'bg-light text-dark': check != 4}]" @click="changeCheck(4)">4</div>
                            </div>
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 5},{'bg-light text-dark': check != 5}]" @click="changeCheck(5)">5</div>
                            </div>
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 6},{'bg-light text-dark': check != 6}]" @click="changeCheck(6)">6</div>
                            </div>
                            <div class="col">
                              <div class="rounded d-flex align-items-center justify-content-center number-format" :class="[{'bg-primary text-white': check == 7},{'bg-light text-dark': check != 7}]" @click="changeCheck(7)">7</div>
                            </div>
                          </div>
                        </div>
                        <div class="col-sm-12 my-2">
                          <div
                              class="alert alert-info border-0 p-2"
                              role="alert"
                          >
                           <span class="px-3 font-size-10">
                         <template v-if="check == 1">1- شماره 16 رقمی چک صیادی را در این قسمت می‌توان مشاهده کرد.</template>
                         <template v-if="check == 2">2- در این قسمت ، تاریخ چک به تاریخ {{checkDate}} به عدد نوشته شود.</template>
                         <template v-if="check == 3">3- در این قسمت ، معادل حروفی تاریخ ثبت شود. همچنین در هیچ قسمتی از چک ( پشت و رو ) به جر تاریخ مشخص شده ، تاریخی را ثبت نکنید.</template>
                         <template v-if="check == 4">4- در این قسمت مبلغ چک معادل {{$helper.numberToWords(sum)}} ريال درج گردد.</template>
                         <template v-if="check == 5">5- چک باید در وجه شرکت سرزمین تجارت آینده سپیدار درج شود.</template>
                         <template v-if="check == 6">6- شناسه ملی باید 14014082414 درج شود.</template>
                         <template v-if="check == 7">7- در این قسمت مبلغ چک معادل {{$helper.getCurrency(sum)}} ريال ( معادل 1/2 برابر کل مبلغ تعهدات ) درج شود.</template>
                       </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6">
                      <img :src="'/images/check/' + check  + '.svg'" class="img-fluid" alt="">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <button :disabled="!submitBtn" @click="submitDocs()"  class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14 ">ارسال</button>

        </div>
      </div>
    </div>
    <div class="col-sm-12 mt-3">
      <h5>نکات قابل توجه در تنظیم چک:</h5>
      <ul>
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
        <li>پیش از بارگزاری تصویر، چک باید در سامانه صیاد ثبت شود.</li>

      </ul>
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

defineProps({
  data: Object,
  meta: Object,
});
const showIncomeDocAlert = ref(false);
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

onMounted(async () => {
  //Get loan id from url
  const loanId = route.query.id;

  try {
    const response = await useFetch("/loan/getLoanDoc", {
      method: "POST",
      query: { 'id' : loanId },
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    incomeDocReq.value = response.data.value.required !== 0;
    sum.value = 1.2 * response.data.value.sum;
    checkDate.value = response.data.value.checkDate;

  } catch (error) {
    console.error(error)
  }
});

const check = ref(1);
const changeCheck = (number) => {
  check.value = number;
}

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
  submitBtn.value = false;
  try {
    const response = await useFetch("/loan/storeCheckSerial", {
      method: "POST",
      body: { 'serial' : serial.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    });
    if (response){
      changeStep(5);
    }
  } catch (error) {
    console.error(error)
  }
}


</script>

<style scoped>

</style>