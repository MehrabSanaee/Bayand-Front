<template>
  <div class="row">
    <div class="col-sm-12">
      <div class="row">
        <div class="col-sm-5 my-2">
          <div class="row">
            <div class="col px-1">
              <button
                  :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]"
                  class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"
                  @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                1- درخواست وام
              </button>
            </div>
            <div class="col px-1">
              <button
                  :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]"
                  class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"
                  @click="changeStep(2)">
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
                2 - اعتبارسنجی
              </button>
            </div>
            <div class="col px-1">
              <button
                  :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]"
                  class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"
                  @click="changeStep(3)">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
                3 - ارسال مدارک
              </button>
            </div>
            <div class="col px-1">
              <button
                  :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]"
                  class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"
                  @click="changeStep(4)">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت درخواست
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-success border-0 p-3"
              role="alert"
          >
            <font-icon color="#00C853" name="info-circle" size="25" type="regular"/>
            <span class="px-3 font-size-13"
            >اطلاعات ارسالی شما با موفقیت دریافت شد. بین یک تا حداکثر 7 روز آینده مستندات شما بررسی و نتیجه اعلام خواهد شد.</span
            >
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-info border-0 p-3"
              role="alert"
          >
            <font-icon color="#03A9F4" name="info-circle" size="25" type="regular"/>
            <span class="px-3 font-size-13"
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
            </span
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
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
            </span
            >
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">اطلاعات وارد شده را تایید می‌کنم.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">قرارداد را دریافت کرده و تایید می‌کنم.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره 123456789 خود را ثبت کرده‌ام.</label>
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
                  <input type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره 123456789 و قرارداد امضا شده خود را به آدرس فلان ارسال نموده‌ام.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره 123456789 و قرارداد امضا شده خود را حضورا تحویل فروشگاه فلان داده و رسید دریافت کرده‌ام.</label>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-start">
                  <input type="checkbox" class="form-check-input mx-1">
                  <label for="" class="font-size-14 mx-1">چک صیادی به شماره 123456789 و قرارداد خوذ را حضورا تحویل دفتر مرکزی لندتک داده و رسید دریافت کرده‌ام.</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="row w-100 align-items-center justify-content-end">
            <div class="col-sm-2">
              <button class="btn btn-outline-primary btn-lg py-2 mx-2 d-block w-100">دانلود قرارداد</button>
            </div>
            <div class="col-sm-2">
              <button class="btn btn-primary btn-lg py-2 mx-2 d-block w-100">ثبت درخواست</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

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

</script>

<style scoped>

</style>