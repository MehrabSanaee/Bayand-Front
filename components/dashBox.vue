<template>
  <div :style="`background-color: ${color};`" class="card border-0 shadow-sm rounded position-relative">
    <div class="card-body p-0">
      <div :aria-controls="'dashbox-' + randId" :data-bs-target="'#dashbox-' + randId"
           aria-expanded="false" class="dash-box d-flex align-items-center justify-content-between"
           :class="[{'h-120-px': $windowSize?.widthCheck(['sm','md','lg','xl'])},{'h-60-px': $windowSize?.widthCheck(['xs'])}]"
           data-bs-toggle="collapse" @click="toggleShow">
        <span class="fw-bold mx-5 font-size-22">{{ text }}</span>
        <img :src="image" alt="" class="rounded-start" v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
        <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
          <font-icon v-if="!show" class="position-absolute text-center top-105-px" color="#837AD6"
                     name="angle-down-circle" size="30" style="left: 0;right: 0;"
                     type="regular"/>
          <font-icon v-if="show" class="position-absolute text-center top-105-px" color="#3022BB"
                     name="angle-up-circle" size="30" style="left: 0;right: 0;"
                     type="filled"/>
        </template>
        <template v-if="$windowSize?.widthCheck(['xs'])">
          <font-icon v-if="!show" class="position-absolute text-center top-15-px" color="#837AD6"
                     name="angle-down-circle" size="30" style="left: 20px;"
                     type="regular"/>
          <font-icon v-if="show" class="position-absolute text-center top-15-px" color="#3022BB"
                     name="angle-up-circle" size="30" style="left: 20px;"
                     type="filled"/>
        </template>
      </div>
      <div :id="'dashbox-' + randId" :class="{'show': show}" class="collapse bg-white p-3 pt-4">
        <slot/>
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
.dash-box {
  cursor: pointer;
}
</style>