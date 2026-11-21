<template>
  <div :style="`background-color: ${color};`" class="card rounded position-relative">
    <div class="card-body p-0 ">
      <div class="dash-box d-flex align-items-center justify-content-between" :class="[{'h-120-px': $windowSize?.widthCheck(['sm','md','lg','xl'])},{'h-60-px': $windowSize?.widthCheck(['xs'])}]" @click="toggleItem">
        <span class="fw-bold mx-5 font-size-22">{{ text }}</span>
        <img :src="image" alt="" class="rounded-start" style="height: 100%;" :style=" image_top ? 'transform: translateY(0px);' : ''" v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
        <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
          <button class="btn btn-outline-primary position-absolute text-center top-105-px w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': isActive},{'border-primary-subtle': !isActive}]"         :aria-expanded="isActive"
                  :style="!isActive ? 'background-color:' + color + ' !important;' : ''">
            <font-icon v-if="!isActive" class="" color="#ACA7E4"
                       name="angle-down" size="20"
                       type="regular"/>
            <font-icon v-if="isActive" color="#FFF"
                       name="angle-up" size="20" style="left: 0;right: 0;"
                       type="regular"/>
          </button>
        </template>
        <template v-if="$windowSize?.widthCheck(['xs'])">
          <font-icon v-if="!isActive" class="position-absolute text-center top-15-px" color="#837AD6"
                     name="angle-down-circle" size="30" style="left: 20px;"
                     type="regular"/>
          <font-icon v-if="isActive" class="position-absolute text-center top-15-px" color="#3022BB"
                     name="angle-up-circle" size="30" style="left: 20px;"
                     type="filled"/>
        </template>
      </div>
      <div v-show="isActive" class="content rounded-bottom bg-white p-3 pt-4">
        <slot/>
      </div>
    </div>
  </div>
</template>

<script setup>
import {inject, computed, ref, onMounted} from 'vue';

const props = defineProps({
  text: {type: String, default: 'ناشناس'},
  isActive: {type: Boolean, default: false},
  index: {
    type: Number,
    required: true,
  },
  color: {type: String, default: '#ECEDEF'},
  image: {type: String, default: '/images/shapes/hand-mobile.png'},
  image_top : { type: Boolean,default: false }
});
///

const {activeIndex, toggle} = inject('accordion');
const isActive = computed(() => activeIndex.value === props.index);

// محاسبه ارتفاع محتوا برای اعمال انیمیشن

// مقداردهی اولیه بر اساس prop visible
onMounted(() => {
  if (props.visible) {
    toggle(props.index);
  }
});

function toggleItem() {
  toggle(props.index);
}

///

const { $windowSize } = useNuxtApp();

</script>

<style scoped>
.dash-box {
  cursor: pointer;
}
</style>