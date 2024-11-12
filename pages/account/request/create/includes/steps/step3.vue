<template>
  <otp-modal @confirmed="handleConfirmation" />
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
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
        <div v-if="validationData && validationData.status === 'success'" class="col-sm-12 my-2">
          <div
              class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4"
              role="alert"
          >
            <font-icon color="#00C853" name="info-circle" size="25" type="regular" />
            <span class=" font-size-12" style="padding-right: 1rem;"
            >اعتبار سنجی شما با موفقیت انجام شد و شما رتبه اعتباری لازم جهت دریافت تسهیلات را دارا هستید. بعد از پرداخت هزینه زیر ساخت و تکمیل مدارک اعتبار به شما تعلق خواهد گرفت.</span
            >
          </div>
        </div>
        <div v-if="validationData && validationData.status === 'success'"  class="col-sm-12 my-2" >
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">پرداخت هزینه زیرساخت</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12">
                  <div
                      class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert"
                  >
                    <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
                    <span class="px-3 font-size-12"
                    >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span
                    >
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input v-model="agree" type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-12 mx-1">تمامی
                    <nuxt-link to="/" class="text-info">شرایط و ضوابط</nuxt-link>
                    سامانه را مطالعه نموده و با آنها موافقم.</label>
                </div>
                <div class="col-sm-12 my-2">
                  <button @click="changeStep(4)" class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14 " :disabled="!agree">پرداخت</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="validationData && validationData.status === 'error'" class="col-sm-12 my-2">
          <div
              class="alert alert-warning border-0 d-flex align-items-center justify-content-between p-4"
              role="alert"
          >
            <div>
              <font-icon color="#FFC107" name="info-circle" size="25" type="regular" />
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

</template>

<script setup>
import OtpModal from "~/pages/account/request/create/includes/modal/validationOTP.vue";

defineProps({
  data: Object,
  meta: Object,
});

const emit = defineEmits(['changeStep']);

const changeStep = (step) => {
  emit('changeStep',step);
}
const validationData = ref();
const handleConfirmation = (data) => {
  validationData.value = data;
};

const agree = ref(false);

</script>

<style scoped>

</style>