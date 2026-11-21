<template>
  <div class="offcanvas offcanvas-bottom offcanvas-item fade" id="categoryModal" tabindex="-1" aria-labelledby="categoryModalLabel" style="width: 100% !important;">
    <div class="d-flex justify-content-between align-items-center mx-2 py-4 px-2">
      <h6 class="offcanvas-title mx-2" id="categoryModalLabel">دسته‌بندی‌ها</h6>
      <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="offcanvas" name="times-circle" size="30"
                 type="regular"></font-icon>
    </div>
    <div class="offcanvas-body">
      <div class="row my-3 mx-3 gap-3 d-flex align-items-center justify-content-center">
        <div
            v-for="(item, index) in data" :key="index"
            :class="{'bg-info-subtle border-info': isSelected(item.id)}"
            @click="toggleSelection(item.id)"
            class="col-12 d-flex align-items-center justify-content-between border border-1 rounded mx-2 ps-0">
          <h6 class="fw-bold mt-2">{{item.name}}</h6>
          <img :src="item.pic" width="97px" height="54px" alt="" v-if="item.pic">
          <input type="checkbox" :value="item.id" v-model="selectedCategories" style="display: none;">
        </div>
        <div class="col-sm-12 p-0">
          <button class="btn btn-primary py-2 d-block w-100"  @click="applyFilters" data-bs-dismiss="offcanvas" type="button">
            تایید
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue';
const emit = defineEmits(['update:selectedCategories']);
defineProps({
  data: Object,
});
const config = useRuntimeConfig();
const auth = useAuthStore();
const { data } = await useFetch('/vendors/category', { baseURL: config.public.apiBaseUrl, headers: { 'Authorization': 'Bearer ' + auth.getToken() } });

const selectedCategories = ref([]);

const isSelected = (id) => {
  return selectedCategories.value.includes(id);
};

const toggleSelection = (id) => {
  const index = selectedCategories.value.indexOf(id);
  if (index > -1) {
    selectedCategories.value.splice(index, 1);
  } else {
    selectedCategories.value.push(id);
  }
};


const applyFilters = () => {
  emit('update:selectedCategories', selectedCategories.value);
};
</script>


<style scoped>

</style>