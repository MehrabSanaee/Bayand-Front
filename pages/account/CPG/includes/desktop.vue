<template>
  <div class="row">
    <div class="col-sm-12">
      <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
        <span class="loader"></span>
      </div>
      <div v-else-if="hasOverdueInstallments" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
        <div class="text-center">
          <font-icon name="exclamation-circle" size="50" color="#D32F2F" type="regular" />
          <h4 class="mt-3 text-danger">شما به دلیل قسط معوق امکان استفاده از اعتبار را ندارید</h4>
        </div>
      </div>
      <div v-else class="row">
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th class="text-center align-middle bg-light" scope="col">شماره فاکتور</th>
              <th class="text-center align-middle bg-light" scope="col">شناسه فاکتور</th>
              <th class="text-center align-middle bg-light" scope="col">نام پذیرنده</th>
              <th class="text-center align-middle bg-light" scope="col">تاریخ صدور فاکتور</th>
              <th class="text-center align-middle bg-light" scope="col">تاریخ ایجاد</th>
              <th class="text-center align-middle bg-light" scope="col">مبلغ فاکتور (ریال)</th>
              <th class="text-center align-middle bg-light" scope="col">وضعیت پرداخت</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, index) in filteredFactors" :key="index" >

              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3">{{ item.factor_num }}</td>
              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3">{{ item.id }}</td>
              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3">{{ item.vendor?.name || `فروشنده ${item.vendor_id}` }}</td>
              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3 number-format">{{ convertToJalali(item.created_at) }}</td>
              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3">{{ convertToJalali(item.created_at) }}</td>
              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3">{{ $helper.getCurrency(item.factor_amount) }}</td>
              <td :class="{'border-0 border-bottom border-2': index === filteredFactors.length - 1 }" class="text-center align-middle py-3">
                <template v-if="item.pay_status == 'paid'">
                  <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">پرداخت شده</span>
                </template>
                <template v-else>
                  <button class="btn btn-outline-primary" style="height: 35px !important; line-height: 1;" @click="openSinglePayModal(item)">پرداخت فاکتور</button>
                </template>
              </td>
            </tr>


            </tbody>
          </table>
        </div>
      </div>
    </div>
    <pay-modal v-if="!hasOverdueInstallments"
               :credit="data.credit"
               :selected-sum="selectedSum"
               :selected-factors="selectedFactors"
               :selected-vendor="selectedVendorId"
               :showModal="showModal"
               :vendors-loan="filteredVendorsLoan"
               @payment-success="handlePaymentSuccess"
               @close-modal="closeModal">
    </pay-modal>
  </div>
</template>

<script setup>
import moment from "moment-jalaali";
import payModal from '~/pages/account/CPG/includes/modal/payFactors.vue'
import { ref, reactive, watch, onMounted, computed } from 'vue';

defineProps({
  data: Object,
});

const meta = reactive({
  filter: 'all',
  date: {
    from: '',
    to: ''
  }
});
const selectedFactors = ref([]);
const selectedSum = ref(0);
const showModal = ref(false);
const selectedVendorId = ref(null);
const hasOverdueInstallments = ref(false);

const openPayModal = () => {
  showModal.value = true;
};

const openSinglePayModal = (item) => {
  const vendorId = item.vendor_id || item.vendor?.id || null;
  selectedVendorId.value = vendorId;
  selectedFactors.value = [item.id];
  selectedSum.value = item.factor_amount || 0;
  openPayModal();
};

const closeModal = () => {
  showModal.value = false;
};

const {$helper} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();
const auth = useAuthStore();

const data = ref({});
const isLoading = ref(true);

const checkOverdueInstallments = async () => {
  try {
    const { data: overdueData } = await useFetch('/factor/overdue', {
      baseURL: config.public.apiBaseUrl,
      headers: { 'Authorization': `Bearer ${auth.getToken()}` }
    });
    hasOverdueInstallments.value = overdueData.value;
    
  } catch (error) {
    console.error('Error checking overdue installments:', error);
  }
};

const fetchData = async () => {
  isLoading.value = true;
  try {
    await checkOverdueInstallments();
    if (!hasOverdueInstallments.value) {
      const { data: newData, error } = await useFetch('/factor/userFactors', {
        baseURL: config.public.apiBaseUrl,
        headers: { 'Authorization': `Bearer ${auth.getToken()}` }
      });
      console.log(newData.value);
      
      if (error.value) {
        console.error('Error fetching factors:', error.value);
        data.value = { factors: [], credit: [], vendorsLoan: [] };
      } else {
        data.value = newData.value || { factors: [], credit: [], vendorsLoan: [] };
      }
    } else {
      data.value = { factors: [], credit: [], vendorsLoan: [] };
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    data.value = { factors: [], credit: [], vendorsLoan: [] };
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchData();
});

watch(showModal, (newVal, oldVal) => {
  if (!newVal && oldVal) {
    fetchData();
  }
});

const convertToJalali = (date) => {
  return moment(date, 'YYYY-MM-DD').format('jYYYY-jMM-jDD'); //convert date to jalali format
};

const toggleSelection = (factorId, amount, vendorId) => {
  // اگر فروشنده انتخاب شده متفاوت است یا اولین انتخاب است
  if (selectedVendorId.value !== vendorId) {
    selectedVendorId.value = vendorId;
    selectedFactors.value = [factorId];
  } else {
    // اگر فاکتور از همان فروشنده است، آن را اضافه یا حذف کنید
    const index = selectedFactors.value.indexOf(factorId);
    if (index === -1) {
      selectedFactors.value.push(factorId);
    } else {
      selectedFactors.value.splice(index, 1);
      // اگر همه فاکتورها لغو شدند، vendorId را پاک کنید
      if (selectedFactors.value.length === 0) {
        selectedVendorId.value = null;
      }
    }
  }
  calculateSum();
};

const calculateSum = () => {
  selectedSum.value = selectedFactors.value.reduce((sum, factorId) => {
    const factor = filteredFactors.value.find(f => f.id === factorId);
    return sum + (factor ? factor.factor_amount : 0);
  }, 0);
};

const handlePaymentSuccess = () => {
  selectedSum.value = 0;
  closeModal();
  fetchData();
};

// Computed property to check if any factor is selected
const isAnyFactorSelected = computed(() => {
  return selectedFactors.value.length > 0;
});

const filteredVendorsLoan = computed(() => {
  if (selectedVendorId.value === null) {
    return [];
  }
  return data.value.vendorsLoan?.filter(vendorLoan => vendorLoan.vendor_id === selectedVendorId.value) || [];
});

// فیلتر کردن فاکتورها برای نمایش فقط فاکتورهایی که امکان پرداخت دارند
const filteredFactors = computed(() => {
  if (!data.value.factors || !data.value.credit) {
    return [];
  }
  
  // ایجاد آرایه‌ای از vendor_id های موجود در credit
  const availableVendorIds = data.value.credit.map(creditItem => creditItem.vendor_id);
  
  // فیلتر کردن فاکتورها بر اساس vendor_id
  return data.value.factors.filter(factor => {
    // بررسی هر دو حالت: vendor_id مستقیم یا vendor.id
    const factorVendorId = factor.vendor_id || (factor.vendor && factor.vendor.id);
    return availableVendorIds.includes(factorVendorId);
  });
});
</script>

<style>
.loader {
  width: 16px;
  height: 16px;
  box-shadow: 0 30px, 0 -30px;
  border-radius: 4px;
  background: currentColor;
  display: block;
  margin: -50px auto 0;
  position: relative;
  color: #FFF;
  transform: translateY(30px);
  box-sizing: border-box;
  animation: animloader 2s ease infinite;
}
.loader::after,
.loader::before {
  content: '';  
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  box-shadow: 0 30px, 0 -30px;
  border-radius: 4px;
  background: currentColor;
  color: #FFF;
  position: absolute;
  left: 30px;
  top: 0;
  animation: animloader 2s 0.2s ease infinite;
}
.loader::before {
  animation-delay: 0.4s;
  left: 60px;
}

@keyframes animloader {
  0% {
    top: 0;
    color: #3022BB;
  }
  50% {
    top: 30px;
    color: rgba(255, 255, 255, 0.2);
  }
  100% {
    top: 0;
    color: #3022BB;
  }
}
    
</style>