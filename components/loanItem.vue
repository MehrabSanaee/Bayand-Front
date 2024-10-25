<template>
  <div class="card rounded position-relative">
    <div class="card-body p-0">
      <div :aria-controls="'loan-' + randId"
           :class="[{'h-180-px': $windowSize?.widthCheck(['sm','md','lg','xl'])},{'h-60-px': $windowSize?.widthCheck(['xs'])}]"
           :data-bs-target="'#loan-' + randId" aria-expanded="false"
           class="loan-item d-flex align-items-center justify-content-center flex-column"
           data-bs-toggle="collapse" @click="toggleShow">
        <img :src="image" alt="" class="my-2">
        <span class="fw-bold mx-5 font-size-16 my-2">{{ text }}</span>
        <span class="fw-bold text-primary mx-5 font-size-15 my-2">حداکثر {{ $helper.getCurrency(price) }} ریال</span>
        <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
          <font-icon v-if="!show" class="position-absolute text-center" color="#837AD6"
                     name="angle-down-circle" size="30" style="left: 0;top: 92%;right: 0;"
                     type="regular"/>
          <font-icon v-if="show" class="position-absolute text-center" color="#3022BB"
                     name="angle-up-circle" size="30" style="left: 0;top: 97%;right: 0;"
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
      <div :id="'loan-' + randId" :class="{'show': show}" class="collapse rounded bg-white p-3">
        <slot/>
      </div>
    </div>
  </div>
</template>

<script setup>

const props = defineProps({
  text: {type: String, default: 'ناشناس'},
  price: {type: String, default: '0'},
  show: {type: Boolean, default: false},
  image: {type: String, default: '/images/shapes/hand-mobile.png'}
});

const show = ref(props.show);

const toggleShow = () => {
  show.value = !show.value;
}

const randId = ref(0);

randId.value = Math.random() * 1000;

const {$windowSize, $helper} = useNuxtApp();

</script>

<style scoped>
.loan-item {
  cursor: pointer;
}
</style>