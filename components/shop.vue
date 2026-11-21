<template>
  <div :style="`background-color: ${color};`" class="card  shadow-sm rounded position-relative">
    <div class="card-body p-0">
      <div :aria-controls="'shop-' + randId" :data-bs-target="'#shop-' + randId"
           aria-expanded="false" class="shop d-flex align-items-start justify-content-between"
           :class="[{'h-120-px': $windowSize?.widthCheck(['sm','md','lg','xl'])}]"
           data-bs-toggle="collapse" @click="toggleShow">
        <img :src="'https://admin.bayand.ir/'+image" alt="" class="rounded-start w-100 h-100">
        <div class="label" v-if="type==='offline'" style="position: absolute; left: 5px; top: 5px; font-size: 13px; background: red; color: white; padding: 0 5px; border-radius: 20px;">
          <span>حضوری</span>
        </div>
        <div class="label" v-else style="position: absolute; left: 5px; top: 5px; font-size: 13px; background: blue; color: white; padding: 0 5px; border-radius: 20px;">
          <span>آنلاین</span>
        </div>
        <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
          <button class="btn btn-outline-primary position-absolute text-center text-primary w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': show},{'border-primary-subtle': !show}]" :style="!show ? 'top: 95%;background-color:' + color + ' !important;' : 'top: 97%;'">
            <i v-if="!show" class="fa fa-chevron-down"></i>
            <i v-if="show" class="fa fa-chevron-up text-white"></i>
          </button>
        </template>
        <template v-if="$windowSize?.widthCheck(['xs'])">
          <button class="btn btn-outline-primary position-absolute text-center w-30-px h-30-px rounded-circle  d-flex align-items-center justify-content-center m-auto left-0-px right-0-px" :class="[{'bg-primary': show},{'border-primary-subtle': !show}]"         :aria-expanded="show"
                  :style="!show ? 'top: 94%;background-color:' + color + ' !important;' : 'top: 96%'">
            <font-icon v-if="!show" class="" color="#ACA7E4"
                       name="angle-down" size="20"
                       type="regular"/>
            <font-icon v-if="show" color="#FFF"
                       name="angle-up" size="20" style="left: 0;right: 0;"
                       type="regular"/>
          </button>
        </template>
      </div>

      <div class="bg-white py-2 px-3 rounded-bottom">
        <span class="fw-bold font-size-22">{{ text }}</span>
        <p class="my-2">وام های قابل تخصیص:</p>
        <div class="d-flex align-items-center justify-content-start">
          <swiper  slides-per-view="2" scrollbar space-between="5"  v-if="loans.length > 0">
            <swiper-slide v-for="loan in loans">
              <h5 class="d-inline-block mx-2" style="margin-right: 0 !important;" >
                <span class="py-2 fw-normal font-size-14 badge bg-info-subtle border-info text-info rounded-pill border-1 border number-format">{{loan.loan.name}}</span>
              </h5>
            </swiper-slide>
          </swiper>
          <h5 class="d-inline-block mx-2" style="margin-right: 0 !important;" v-else>
            <span class="py-2 fw-normal font-size-14 badge bg-danger-subtle border-danger text-danger rounded-pill border-1 border number-format">وام قابل تخصیصی وجود ندارد</span>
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
import {Swiper, SwiperSlide} from "swiper/vue";

const props = defineProps({
  text: {type: String, default: 'ناشناس'},
  show: {type: Boolean, default: false},
  color: {type: String, default: '#ECEDEF'},
  image: {type: String, default: '/images/shapes/hand-mobile.png'},
  loans: {type: Array, default: () => []},
  type: {type: String, default: ''}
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
.swiper-slide {
  width: fit-content !important;
}
</style>