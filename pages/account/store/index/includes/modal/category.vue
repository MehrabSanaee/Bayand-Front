<template>
  <div class="modal fade" id="categoryModal" tabindex="-1" aria-labelledby="categoryModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="d-flex justify-content-between align-items-center mx-2 py-4">
          <h5 class="modal-title mx-2" id="categoryModalLabel">دسته‌بندی‌ها</h5>
          <button type="button" class="btn-close mx-2" data-bs-dismiss="modal" aria-label="بستن"></button>
        </div>
        <div class="modal-body">
          <div class="row mx-3 gap-3 d-flex align-items-center justify-content-center" >
            <div v-for="(item, index) in data" :key="index"
                 style="padding-left: 0;"
                 class="col-3 d-flex align-items-center justify-content-between border border-1 rounded"
                 :class="{'bg-info-subtle border-info': isSelected(item.id)}"
                 @click="toggleSelection(item.id)">
              <h6 class="fw-bold mt-2">{{item.name}}</h6>
              <button class="btn btn-link text-decoration-none p-0">
                <img :src="'https://admin.bayand.ir/'+ item.pic" width="97px" height="54px" alt="" v-if="item.pic">
              </button>
              <input type="checkbox" :value="item.id" v-model="selectedCategories" style="display: none;">
            </div>
          </div>
        </div>
        <div class="modal-footer border-none">
          <button type="button"  @click="applyFilters" class="btn btn-primary d-block w-100 py-2">تایید</button>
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