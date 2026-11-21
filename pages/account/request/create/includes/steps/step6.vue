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
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                3 - مدارک
              </button>
            </div>
            <div class="col px-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 6},{'btn-outline-light bg-white': meta.step != 6}]" >
                <font-icon v-if="meta.step == 6" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
<!--          if data confirmed from admin panel show other message -->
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