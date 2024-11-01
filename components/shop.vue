<template>
  <div :style="`background-color: ${color};`" class="card  shadow-sm rounded position-relative">
    <div class="card-body p-0">
      <div :aria-controls="'shop-' + randId" :data-bs-target="'#shop-' + randId"
           aria-expanded="false" class="shop d-flex align-items-start justify-content-between"
           :class="[{'h-120-px': $windowSize?.widthCheck(['sm','md','lg','xl'])}]"
           data-bs-toggle="collapse" @click="toggleShow">
        <img :src="image" alt="" class="rounded-start w-100 h-100">
          <font-icon v-if="!show" class="position-absolute text-center" color="#837AD6"
                     name="angle-down-circle" size="30" style="left: 0;right: 0;top: 95%;"
                     type="regular"/>
          <font-icon v-if="show" class="position-absolute text-center" color="#3022BB"
                     name="angle-up-circle" size="30" style="left: 0;right: 0;top: 95%;"
                     type="filled"/>
      </div>

      <div class="bg-white py-2 px-3 rounded-bottom">
        <span class="fw-bold font-size-22">{{ text }}</span>
        <p class="my-2">وام های قابل تخصیص:</p>
        <div class="d-flex align-items-center justify-content-end">
          <h5 class="d-inline-block mx-2">
            <span class="py-2 fw-normal font-size-14 badge bg-info-subtle border-info text-info rounded-pill border-1 border number-format">مهربانی بانک ملت 1</span>
          </h5>
          <h5 class="d-inline-block mx-2">
            <span class="py-2 fw-normal font-size-14 badge bg-info-subtle border-info text-info rounded-pill border-1 border number-format">مهربانی بانک ملت 2</span>
          </h5>
        </div>
        <div :id="'shop-' + randId" :class="{'show': show}" class="collapse bg-white p-3 pt-4">
          <slot/>
        </div>
      </div>


    </div>
  </div>
</template>

<script setup>

const props = defineProps({
  text: {type: String, default: 'ناشناس'},
  show: {type: Boolean, default: false},
  color: {type: String, default: '#ECEDEF'},
  image: {type: String, default: '/images/shapes/hand-mobile.png'}
});

const show = ref(props.show);

const toggleShow = () => {
  show.value = !show.value;
}

const randId = ref(0);

randId.value = Math.random() * 1000;

const { $windowSize } = useNuxtApp();

</script>

<style scoped>
.shop {
  cursor: pointer;
}
</style>