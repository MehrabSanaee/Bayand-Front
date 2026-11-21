<template>
  <div class="card rounded position-relative">
    <div class="card-body p-0 py-3">
      <div :aria-controls="'loan-' + randId"
           :class="[{'h-180-px': $windowSize?.widthCheck(['sm','md','lg','xl'])}]"
           :data-bs-target="'#loan-' + randId" aria-expanded="false"
           class="loan-item d-flex align-items-center justify-content-center flex-column"
           data-bs-toggle="collapse" @click="toggleShow">
        <img :src="image" alt="" width="60px" height="60px" style="border:1px solid rgba(0,0,0,0.175); border-radius: 0.5rem;" class="my-2">
        <span class="fw-bold mx-5 font-size-16 my-2">{{ text }}</span>
        <span class="fw-bold text-primary mx-5 font-size-15 my-2">حداکثر {{ $helper.getCurrency(price) }} ریال</span>
        <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
          <button v-if="!show" class="btn btn-outline-primary position-absolute text-center w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': show},{'border-primary-subtle': !show}]" :style="!show ? 'background-color:#FFF !important;top: 92% !important;' : ''">
            <font-icon color="#ACA7E4"
                       name="angle-down" size="20" style="left: 0;right: 0;"
                       type="regular"/>
          </button>
          <button v-if="show" class="btn btn-outline-primary position-absolute text-center w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': show},{'border-primary-subtle': !show}]" :style="!show ? 'background-color:#FFF !important;' : 'top: 97% !important;'">
            <font-icon class="" color="#FFF"
                       name="angle-up" size="20"
                       type="regular"/>
          </button>
        </template>
        <template v-if="$windowSize?.widthCheck(['xs'])">
          <button v-if="!show" class="btn btn-outline-primary position-absolute text-center w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': show},{'border-primary-subtle': !show}]" :style="!show ? 'background-color:#FFF !important;top: 92% !important;' : ''">
            <font-icon color="#ACA7E4"
                       name="angle-down" size="20" style="left: 0;right: 0;"
                       type="regular"/>
          </button>
          <button v-if="show" class="btn btn-outline-primary position-absolute text-center w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': show},{'border-primary-subtle': !show}]" :style="!show ? 'background-color:#FFF !important;' : 'top: 97% !important;'">
            <font-icon class="" color="#FFF"
                       name="angle-up" size="20"
                       type="regular"/>
          </button>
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