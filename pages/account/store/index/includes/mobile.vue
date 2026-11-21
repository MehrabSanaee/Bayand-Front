<template>
  <div class="container">
    <div class="row mb-3">
      <!--      <div class="col-4 my-2 d-flex align-items-center justify-content-center">-->
      <!--        <button class="btn btn-sm btn-light bg-light border-light d-block w-100" style="height: 40px !important;line-height: 20px;">-->
      <!--          <div class="d-flex align-items-center justify-content-start" data-bs-toggle="offcanvas" data-bs-target="#filter" aria-controls="offcanvasBottom">-->
      <!--            <font-icon name="filter" size="20" color="#222" type="regular" class="mx-2"/>-->
      <!--            فیلتر-->
      <!--          </div>-->
      <!--        </button>-->
      <!--      </div>-->
      <div class="col-12 my-2 d-flex align-items-center justify-content-center">
        <div class="input-group w-100 border border-1 border-light rounded">
          <input
              type="search"
              placeholder="جستجو در فروشگاه"
              class="form-control bg-white font-size-12 border-0 py-1 px-2"
              style="border-radius: 0 .5rem .5rem 0;height: 45px;"
              v-model="searchQuery"
          />
          <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    <font-icon
                        color="#222"
                        class=""
                        name="search"
                        size="20"
                        type="regular"
                        style="transform: rotate(-270deg)"
                    />
                  </span>
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col d-flex align-items-center justify-content-between">
        <button class="btn btn-primary py-2 d-block w-100" type="button" data-bs-toggle="offcanvas" data-bs-target="#categoryModal" aria-controls="offcanvasBottom">
          انتخاب دسته بندی
        </button>
      </div>
    </div>
    <div class="row">

      <div class="col-sm-3 my-3" v-for="vendor in filteredVendors" v-if="filteredVendors.length > 0" :key="vendor.id">
        <shop :show="false" :image="vendor.banner" :text="vendor.name" :loans="vendor.loan_data" :type="vendor.type">
          <div class="row">
            <div class="col-sm-12">
              <p>
                {{ vendor.information }}
              </p>
            </div>
            <div class="col-sm-12">
              <button @click="navigateToWebsite(vendor.website)"  class="btn btn-primary btn-lg d-block w-100 font-size-18 py-2">خرید</button>
            </div>
          </div>
        </shop>
      </div>
      <div class="col-sm-3 my-3" v-else>
        <div class="row text-center" >
          <font-icon class="mt-1 mb-2" color="#D32F2F" name="triangle-exclamation" size="55" type="regular"/>
          <span class="px-3 font-size-15 text-danger">
                   موردی برای نمایش وجود ندارد
                    </span>
        </div>
      </div>
    </div>
  </div>
  <modal-category @update:selectedCategories="updateSelectedCategories" />
  <!--  <loans-modal @update:selectedLoan="updateSelectedLoan" />-->
  <modal-filter />
</template>

<script setup>
import modalCategory from '~/pages/account/store/index/includes/offcanvas/category.vue'
import modalFilter from '~/pages/account/store/index/includes/offcanvas/filter.vue'

defineProps({
  data: Object,
});

const meta = reactive({
  filter: 'all'
});

const router = useRouter();
const config = useRuntimeConfig();
const auth = useAuthStore();
const { data } = await useFetch('/vendors', { baseURL: config.public.apiBaseUrl , headers: { 'Authorization': 'Bearer ' + auth.getToken() } });


const vendors = ref([]);
const filterTypes = ref([]);
const selectedCategories = ref([]);
const selectedLoan = ref(null);
const selectedLoanName = ref('');
const searchQuery = ref('');

const navigateToWebsite = (url) => {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  window.open(url, '_blank', 'noopener noreferrer');
};
const updateSelectedCategories = (categories) => {
  selectedCategories.value = categories;
};

const updateSelectedLoan = (loanId) => {
  if (loanId !== 'all'){
    selectedLoan.value = loanId;
    const selectedVendor = vendors.value.find(vendor =>
        vendor.loan_data.some(loanData => loanData.loan_id === loanId)
    );

    if (selectedVendor) {
      const selectedLoanItem = selectedVendor.loan_data.find(loanData => loanData.loan_id === loanId);
      if (selectedLoanItem) {
        selectedLoanName.value = selectedLoanItem.loan.name;
      }
    }
  } else {
    selectedLoan.value = null;
  }

};


const fetchVendors = async () => {
  try {
    const response = await fetch(`${config.public.apiBaseUrl}/vendors`, {
      headers: { 'Authorization': 'Bearer ' + auth.getToken() }
    });
    vendors.value = await response.json();
  } catch (error) {
    console.error('There was an error fetching the vendors!', error);
  }
};

const toggleFilterType = (type) => {
  if (filterTypes.value.includes(type)) {
    filterTypes.value = filterTypes.value.filter(t => t !== type);
  } else {
    filterTypes.value.push(type);
  }
};

const filteredVendors = computed(() => {
  let filtered = data.value;

  if (filterTypes.value.length > 0) {
    filtered = filtered.filter(vendor => filterTypes.value.includes(vendor.type));
  }

  if (selectedCategories.value.length > 0) {
    filtered = filtered.filter(vendor => selectedCategories.value.includes(vendor.category_id));
  }

  if (searchQuery.value) {
    filtered = filtered.filter(vendor => vendor.name.toLowerCase().includes(searchQuery.value.toLowerCase()));
  }

  if (selectedLoan.value) {
    filtered = filtered.filter(vendors =>
        vendors.loan_data.some(loanData => loanData.loan_id === selectedLoan.value)
    );
  }

  return filtered;
});

fetchVendors();
</script>

