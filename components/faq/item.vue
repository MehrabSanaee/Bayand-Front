<template>
  <div class="h-accordion-item" :class="[{'border-1 border-dashed border-light rounded': isActive},{'border-0': !isActive}]">
    <button
        class="h-accordion-header d-flex align-items-start fw-bold font-size-16"
        :class="[{'py-3': isActive},{'py-2': !isActive}]"
        :aria-expanded="isActive"
        @click="toggleItem"
    >
      <font-icon color="#3022BB" class="ms-2" :name=" isActive ? 'angle-up-circle' : 'angle-down-circle' " size="25" :type=" isActive ? 'filled' : 'regular' "/>
      <span style="text-align: right;">{{ title }}</span>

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
