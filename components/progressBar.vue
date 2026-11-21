<template>
  <div class="progress-circle-container">
    <svg viewBox="0 0 36 36" class="circular-chart">
      <!-- بخش باقی‌مانده: سبز -->
      <path
          class="circle remain"
          d="M18 2.0845
           a 15.9155 15.9155 0 0 1 0 31.831
           a 15.9155 15.9155 0 0 1 0 -31.831"
          :style="`transform: rotate(-${ 360 - (((parseFloat(progress)) / 100) * 360) }deg)`"
          :stroke-dasharray="`${100 - (parseFloat(progress))}, 100`"
          :stroke-dashoffset="progress"
      />
      <!-- بخش تکمیل‌شده: رنگ اصلی -->
      <path
          class="circle done"
          d="M18 2.0845
           a 15.9155 15.9155 0 0 1 0 31.831
           a 15.9155 15.9155 0 0 1 0 -31.831"
          :stroke-dasharray="`${progress}, 100`"
      />


      <text x="18" y="20.35" class="percentage">{{ progress }}%</text>
    </svg>
  </div>
</template>

<script setup>
const props = defineProps({
  value: {
    type: Number,
    default: 0
  }
});

// مقدار پیشرفت (درصد تکمیل شده)
const progress = ref(props.value);

// progress.value = progress.value
</script>

<style scoped>
.progress-circle-container {
  max-width: 100%;
  margin: 0 auto;
}

.circular-chart {
  display: block;
  max-width: 100%;
  max-height: 100%;
}

.circle {
  fill: none;
  stroke-width: 3.2;
  stroke-linecap: round;
  transition: stroke-dasharray 0.6s ease, stroke-dashoffset 0.6s ease;
}

.done {
  stroke:var(--bs-primary);  /* رنگ بخش تکمیل‌شده */
}

.remain {
  stroke:var(--bs-primary-bg-subtle);  /* رنگ بخش باقی‌مانده */
  stroke-dashoffset: 0;
  transform-origin: 50% 50%;
}

.percentage {
  fill: #333;
  font-family: sans-serif;
  font-size: 0.45em;
  text-anchor: middle;
}
</style>