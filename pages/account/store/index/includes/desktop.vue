<template>
  <div class="container">
<!--    <div class="row">-->
<!--      <div class="col-sm-12">-->
<!--        <div-->
<!--            class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"-->
<!--            role="alert"-->
<!--        >-->
<!--          <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />-->
<!--          <span class="px-3 font-size-14"-->
<!--          >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده-->
<!--        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و-->
<!--        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span-->
<!--          >-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
    <div class="row mb-3">
      <div class="col-sm-12  d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center justify-content-around">
          <button class="btn btn-primary h-75"  type="button" data-bs-toggle="modal" data-bs-target="#categoryModal">
            انتخاب دسته بندی
          </button>

          <button v-if="!selectedLoanName" class="btn btn-primary h-75" style="margin-right: 10px;" type="button" data-bs-toggle="modal" data-bs-target="#loansModal">
            پذیرندگان همه وام ها
          </button>

          <button v-else class="btn btn-primary h-75" style="margin-right: 10px;" type="button" data-bs-toggle="modal" data-bs-target="#loansModal">
            {{selectedLoanName}}
          </button>
          <label for="number" class="font-size-14 fw-bold" style="margin-right: 10px;"> نوع فروشگاه:</label>

          <button
              class="btn border-1 mx-1 btn-sm badge text-dark font-size-14"
              :class="{
                  'btn-outline-primary bg-primary-subtle bg-primary': filterTypes.includes('online'),
                  'btn-outline-light bg-white': !filterTypes.includes('online')
              }"
              @click="toggleFilterType('online')"
          >
            <font-icon v-if="filterTypes.includes('online')" color="#3022BB" name="check-circle" size="20"/>
            آنلاین
          </button>
          <button
              class="btn border-1 mx-1 btn-sm badge text-dark font-size-14 ms-4"
              :class="{
                  'btn-outline-primary bg-primary-subtle bg-primary': filterTypes.includes('offline'),
                  'btn-outline-light bg-white': !filterTypes.includes('offline')
              }"
              @click="toggleFilterType('offline')"
          >
            <font-icon v-if="filterTypes.includes('offline')" color="#3022BB" name="check-circle" size="20"/>
            حضوری
          </button>
        </div>
        
      </div>
    </div>

    <div class="row my-5">
      <div class="col-sm-3 mt-4" v-if="filteredVendors.length > 0" v-for="vendor in filteredVendors" :key="vendor.id">
        <shop :show="false" :image="vendor.banner" :text="vendor.name" :loans="vendor.loan_data" :type="vendor.type">
          <div class="row">
            <div class="col-sm-12">
              <p>
                {{ vendor.information }}
              </p>
            </div>
            <div class="col-sm-12">
              <button @click="navigateToWebsite(vendor.website)" class="btn btn-primary btn-lg d-block w-100 font-size-18 py-2">خرید</button>            </div>
          </div>
        </shop>
      </div>
      <div class="col-sm-3 mt-4" v-else>
        موردی یافت نشد
      </div>

    </div>
  </div>

  <modal-category @update:selectedCategories="updateSelectedCategories" />
  <loans-modal @update:selectedLoan="updateSelectedLoan" />
</template>

<script setup>
import modalCategory from '~/pages/account/store/index/includes/modal/category.vue'
import loansModal from '~/pages/account/store/index/includes/modal/loans.vue'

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

