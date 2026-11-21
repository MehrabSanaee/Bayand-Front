<template>

<!--  <div class="row" style="overflow-x: auto; padding-top: 20px;">-->
<!--    <table class="table" style="width: max-content;">-->
<!--      <thead style="transform: translateY(-20px)">-->
<!--      <tr>-->
<!--        <th class="text-center align-middle bg-light rounded-end" scope="col">#</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">شماره فاکتور</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">شناسه پرداخت</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">نام پذیرنده</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">تاریخ صدور فاکتور</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">تاریخ سررسید</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">مبلغ فاکتور (ریال)</th>-->
<!--        <th class="text-center align-middle bg-light" scope="col">وضعیت پرداخت</th>-->
<!--      </tr>-->
<!--      </thead>-->
<!--      <tbody>-->
<!--      <tr v-for="(item, index) in data.factors" :key="index" >-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">-->
<!--          <div class="text-center" v-if="item.pay_status === 0">-->
<!--            <input-->
<!--                class="form-check-input"-->
<!--                type="checkbox"-->
<!--                :value="item.order_amount"-->
<!--                @change="toggleSelection(item.id, item.order_amount, item.vendor.id)"-->
<!--                :disabled="item.pay_status !== 0 || (selectedVendorId !== null && item.vendor.id !== selectedVendorId)"-->
<!--                :checked="selectedFactors.includes(item.id)"-->
<!--                id="flexCheckDefault"-->
<!--            >-->
<!--          </div>-->
<!--        </td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">{{ item.factor_num }}</td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">{{ item.pay_serial }}</td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">{{ item.vendor.name }}</td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3 number-format">{{ convertToJalali(item.created_at) }}</td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">{{ item.order_due_date }}</td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">{{ $helper.getCurrency(item.order_amount) }}</td>-->
<!--        <td :class="{'border-0 border-bottom border-2': index === data.factors.length - 1 }" class="text-center align-middle py-3">-->
<!--          <template v-if="item.pay_status == '1'">-->
<!--            <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">پرداخت شده</span>-->
<!--          </template>-->
<!--          <template v-else>-->
<!--            <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">پرداخت نشده</span>-->
<!--          </template>-->
<!--        </td>-->
<!--      </tr>-->

<!--      <tr class="factorsSum">-->
<!--        <td colspan="6" class="text-end">مجموع مبلغ فاکتورهای انتخاب شده: {{ $helper.getCurrency(selectedSum) }} ریال</td>-->
<!--        <td colspan="2" class="text-center">-->
<!--          <button class="btn btn-primary" style="height: auto !important; line-height: 1;" @click="openPayModal()" :disabled="!isAnyFactorSelected">پرداخت فاکتورهای انتخاب شده</button>-->
<!--        </td>-->
<!--      </tr>-->
<!--      </tbody>-->
<!--    </table>-->
<!--  </div>-->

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
        <div class="col-sm-12" v-if="data.factors">
          <div class="row">
            <div class="col-sm-12 my-2">
              <div class="row">


                <div v-for="(item, index) in data.factors" :key="index" class="col-12 my-2">
                  <div class="card border border-light border-dashed border-2">
                    <div class="card-body">
                      <div class="row">

                        <div class="col-12">
                          <div class="row">
                            <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                              <span>
                                <span class="mx-1">شماره فاکتور:</span>
                                <span class="number-format mx-1 fw-bold">{{ item.factor_num }}</span>
                              </span>
                            </div>
                            <div class="col-12 my-2">
                              <span class="mx-1">شناسه فاکتور:</span>
                              <span class="number-format mx-1 fw-bold">{{ item.id }}</span>
                            </div>
                            <div class="col-12 my-2">
                              <span class="mx-1">نام پذیرنده:</span>
                              <span class="number-format mx-1">{{ item.vendor.name }} </span>
                            </div>
                            <div class="col-12 my-2">
                              <span class="mx-1">تاریخ صدور فاکتور:</span>
                              <span class="number-format mx-1 fw-bold">{{ convertToJalali(item.created_at) }} </span>
                            </div>
                            <div class="col-12 my-2">
                              <span class="mx-1">تاریخ ایجاد:</span>
                              <span class="number-format mx-1 fw-bold">{{ convertToJalali(item.created_at) }} </span>
                            </div>
                            <div class="col-12 my-2">
                              <span class="mx-1">مبلغ فاکتور:</span>
                              <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency(item.factor_amount) }} </span>
                            </div>
                            <div class="col-12 my-2">
                              <span class="mx-1">وضعیت: </span>
                              <template v-if="item.pay_status === 1">
                                <span class="badge bg-success-subtle text-success">پرداخت شده</span>
                              </template>
                              <template v-else>
                                <span class="badge bg-danger-subtle text-danger">پرداخت نشده</span>
                              </template>
                            </div>
                            <div class="col-12 my-2">
                              <button v-if="item.pay_status !== 1" class="btn btn-outline-primary" style="height: 35px !important; width:100%; line-height: 1; margin-top: 10px;" @click="openSinglePayModal(item)">پرداخت فاکتور</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center h-100" v-else>
          <div class="row w-100">
            <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
              <img src="/images/shapes/empty.webp" style="width: 400px;"  class="img-fluid w-200-px" alt="">
            </div>
            <div class="col-sm-12 d-flex align-items-center justify-content-center">
              <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
            </div>
            <div class="col-sm-12 d-flex align-items-center justify-content-center">
              <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
            </div>
            <div class="col-sm-12 d-flex align-items-center justify-content-center">
              <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
                مشاهده طرح های اعتباری
              </nuxt-link>
            </div>
          </div>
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
const isLoading = ref(true);

const openPayModal = () => {
  showModal.value = true;
};

const openSinglePayModal = (item) => {
  const vendorId = item.vendor.id || null;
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
  if (selectedVendorId.value !== vendorId) {
    selectedVendorId.value = vendorId;
    selectedFactors.value = [factorId];
  } else {
    const index = selectedFactors.value.indexOf(factorId);
    if (index === -1) {
      selectedFactors.value.push(factorId);
    } else {
      selectedFactors.value.splice(index, 1);
      if (selectedFactors.value.length === 0) {
        selectedVendorId.value = null;
      }
    }
  }
  calculateSum();
};

const calculateSum = () => {
  selectedSum.value = selectedFactors.value.reduce((sum, factorId) => {
    const factor = data.value.factors.find(f => f.id === factorId);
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
