<template>
  <div class="h-accordion-item" :class="[{'border-primary': isActive},{'border-light': !isActive}]">
    <button
        class="h-accordion-header d-flex align-items-center justify-content-between fw-bold font-size-18 bg-light"
        :aria-expanded="isActive"
        @click="toggleItem"
    >
      <span>{{ title }}</span>
      <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
        <font-icon name="angle-down" v-if="!isActive" size="20" color="#222" type="filled" />
        <font-icon name="angle-up" v-if="isActive" size="20" color="#222" type="filled" />
      </template>
      <template v-if="$windowSize?.widthCheck(['xs'])">
        <font-icon name="angle-down-circle" v-if="!isActive" size="30" color="#837AD6" type="regular" />
        <font-icon name="angle-up-circle" v-if="isActive" size="30" color="#3022BB" type="filled" />
      </template>
    </button>
    <div
        class="h-accordion-content"
        ref="content"
        :style="contentStyle"
    >
      <slot />
    </div>
  </div>
</template>

<script setup>
import {inject, computed, ref, onMounted} from 'vue';

const { $windowSize} = useNuxtApp();

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  index: {
    type: Number,
    required: true,
  },
  visible: {
    type: Boolean,
    default: false, // به صورت پیش‌فرض بسته است
  },
});

const {activeIndex, toggle} = inject('accordion');
const isActive = computed(() => activeIndex.value === props.index);

// محاسبه ارتفاع محتوا برای اعمال انیمیشن
const content = ref(null);
const contentStyle = computed(() => ({
  maxHeight: isActive.value ? `${content.value.scrollHeight}px` : '0',
  overflow: 'hidden',
  transition: 'max-height 0.3s ease',
}));

// مقداردهی اولیه بر اساس prop visible
onMounted(() => {
  if (props.visible) {
    toggle(props.index);
  }
});

function toggleItem() {
  toggle(props.index);
}
</script>

<style scoped>
.h-accordion-item {
  border: 2px solid #8BACF1;
  margin: 10px 0;
  border-radius: .5rem;
}

.h-accordion-header {
  width: 100%;
  background: #FFF;
  font-weight: bold;
  border: none;
  padding: 15px;
  cursor: pointer;
  font-size: 16px;
  border-radius: .5rem .5rem 0 0 ;
}

.h-accordion-content {
  padding: 0 15px; /* تنظیم فضای داخلی */
  background: #fff;
  border-radius: .5rem;
}
</style>
