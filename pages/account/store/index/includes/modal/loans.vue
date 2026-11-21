<template>
  <div class="modal fade" id="loansModal" tabindex="-1" aria-labelledby="categoryModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="d-flex justify-content-between align-items-center mx-2 py-4">
          <h5 class="modal-title mx-2" id="categoryModalLabel">پذیرنده وام های فعال</h5>
          <button type="button" class="btn-close mx-2" data-bs-dismiss="modal" aria-label="بستن"></button>
        </div>
        <div class="modal-body">
          <div class="row mx-3 gap-3 d-flex align-items-center justify-content-center" >
            <div
                 style="padding-left: 0;"
                 class="col-3 d-flex align-items-center justify-content-center border border-1 rounded"
                 :class="{'bg-info-subtle border-info': isSelected('all')}"
                 @click="toggleSelection('all')">
              <h6 class="fw-bold mt-2">همه وام ها</h6>
              <button class="btn btn-link text-decoration-none p-0">
              </button>
              <input type="checkbox" value="all" v-model="selectedLoans" style="display: none;">
            </div>
            <div v-for="(item, index) in data" :key="index"
                 style="padding-left: 0;"
                 class="col-3 d-flex align-items-center justify-content-center border border-1 rounded"
                 :class="{'bg-info-subtle border-info': isSelected(item.id)}"
                 @click="toggleSelection(item.id)">
              <h6 class="fw-bold mt-2">{{item.name}}</h6>
              <button class="btn btn-link text-decoration-none p-0">
              </button>
              <input type="checkbox" :value="item.id" v-model="selectedLoans" style="display: none;">
            </div>
          </div>
        </div>
        <div class="modal-footer border-none">
          <button type="button"  @click="applyFilters" data-bs-dismiss="modal" class="btn btn-primary d-block w-100 py-2">تایید</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue';
const emit = defineEmits(['update:selectedLoan']);
defineProps({
  data: Object,
});
const config = useRuntimeConfig();
const auth = useAuthStore();
//Get loans name from DB
const { data } = await useFetch('/vendors/loansName', { baseURL: config.public.apiBaseUrl, headers: { 'Authorization': 'Bearer ' + auth.getToken() } });

const selectedLoan = ref(null);

const isSelected = (id) => {
  return selectedLoan.value === id;
};

const toggleSelection = (id) => {
  selectedLoan.value = id;
};

const applyFilters = () => {
  emit('update:selectedLoan', selectedLoan.value);
};
</script>

<style scoped>

</style>