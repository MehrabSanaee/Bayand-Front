<template>
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="row">
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                1- درخواست وام
              </button>
            </div>
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" @click="changeStep(2)">
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
                2 - اعتبارسنجی
              </button>
            </div>
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" @click="changeStep(4)">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                3 - ارسال مدارک
              </button>
            </div>
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 5},{'btn-outline-light bg-white': meta.step != 5}]" @click="changeStep(5)">
                <font-icon v-if="meta.step == 5" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت درخواست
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
                          <span>تصویر روی چک</span>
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
                          <span>تصویر پشت چک</span>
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
                <div v-if="incomeDocReq" class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0"  @click="openModal('incomeDoc')">
                        <div class="card-body d-flex align-items-center justify-content-between rounded py-2">
                          <span>تصویر مستندات درآمدی</span>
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
                <div class="col-sm-12 my-2">
                  <div class="form-group">
                    <label for="check-number" class="mb-2">شماره 16 رقمی چک صیادی</label>
                    <div class="input-group border border-1 rounded mb-3">
                      <span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">
                        <font-icon name="pen" size="25" type="regular" color="#222"></font-icon>
                      </span>
                      <input @keyup="checkSerial" type="text" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" placeholder="شماره 16 رقمی چک را مطابق با توضیحات وارد کنید." aria-label="Username" aria-describedby="basic-addon1">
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
        <div class="col-sm-12 my-2 mt-5">
          <div class="card border-primary mt-2">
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
                    >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span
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
                         <template v-if="check == 2">2- در این قسمت ، تاریخ چک به تاریخ 1403/01/01 به عدد نوشته شود.</template>
                         <template v-if="check == 3">3- در این قسمت ، معادل اول فروردین یک هزار و چهارصد و سه ثبت شود. همچنین در هیچ قسمتی از چک ( پشت و رو ) به جر تاریخ مشخص شده ، تاریخی را ثبت نکنید.</template>
                         <template v-if="check == 4">4- در این قسمت مبلغ چک معادل یک میلیارد و چهارصد و هفتاد و شش میلیون ريال درج گردد.</template>
                         <template v-if="check == 5">5- چک باید در وجه شرکت لندتک درج شود.</template>
                         <template v-if="check == 6">6- شناسه ملی باید 14010056890 درج شود.</template>
                         <template v-if="check == 7">7- در این قسمت مبلغ چک معادل 1.476.000.000 ريال ( معادل 1/2 برابر کل مبلغ تعهدات ) درج شود.</template>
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
          <button :disabled="!submitBtn" @click="changeStep(5)" class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14 ">ارسال</button>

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

defineProps({
  data: Object,
  meta: Object,
});

const emit = defineEmits(['changeStep']);
const changeStep = (step) => {
  emit('changeStep', step);
}

const config = useRuntimeConfig();
const incomeDocReq = ref(true);
onMounted(async () => {
  //Get loan id from url
  const loanId = window.location.href.split('=').pop();
  console.log(loanId);
  try {
    const response = await useFetch("/loan/getLoanDoc", {
      method: "POST",
      query: { 'id' : loanId },
      baseURL: config.public.apiBaseUrl,
    });
     incomeDocReq.value = response.data.value.required !== 0;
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
const checkSerial = (event) => {
   const value = event.target.value.replace(/\D/g, '');
  if (value.length === 16) {
    submitBtn.value = (incomeDocReq.value === false)
        ? (images['checkBack'] && images['checkFront'])
        : (images['checkBack'] && images['checkFront'] && images['workCert'] && images['deduction'] && images['incomeDoc']);
  }
}

</script>

<style scoped>

</style>