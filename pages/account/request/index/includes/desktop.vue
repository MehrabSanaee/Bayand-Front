<template>
  <div class="row">
    <div class="col-sm-12 my-2">
      <div class="alert alert-info border-0 m-0"
           role="alert">
        <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
        <span class="px-3 font-size-13">با جستجو و انتخاب طرح های اقساطی مورد نظر خود از فروشندگان طرف قرارداد بایند، اقدام نمایید.</span>
      </div>
    </div>
    <div class="col-sm-9 d-flex align-items-center justify-content-start my-2">

      <div class="px-2 border-start border-1">
        <button
            :class="{'btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white' : !loanFilter.all ,
            'btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle' : loanFilter.all ,}"
            @click="selectAll">
          <font-icon v-if="loanFilter.all" color="#3022BB" name="check-circle" size="20"/>
          همه</button>
      </div>
      <div class="px-2">

        <button :class="{'btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white' : !loanFilter.CW === true ,
            'btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle' : loanFilter.CW === true ,}"
                @click="toggleFilter('CW')">
          <font-icon v-if="loanFilter.CW === true" color="#3022BB" name="check-circle" size="20"/>
          اعتبار خرید بدون بهره</button>
        <button :class="{'btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white' : !loanFilter.BL === true ,
            'btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle' : loanFilter.BL === true ,}"
                @click="toggleFilter('BL')">
          <font-icon v-if="loanFilter.BL === true" color="#3022BB" name="check-circle" size="20"/>
          وام بانکی
        </button>
        <button :class="{'btn border-1 mx-1 btn-outline-light text-dark btn-sm badge font-size-14 bg-white' : !loanFilter.VL === true ,
            'btn border-1 mx-1 btn-outline-primary text-primary btn-sm badge font-size-14 bg-primary-subtle' : loanFilter.VL === true ,}"
                @click="toggleFilter('VL')">
          <font-icon v-if="loanFilter.VL === true" color="#3022BB" name="check-circle" size="20"/>
          وام فروشگاهی
        </button>
      </div>

    </div>
    
    <div class="col-sm-12 my-2">
      <div class="row" v-if="filteredData.length >= 0">
        <div v-for="(loan , index) in filteredData" :key="index" class="col-sm-3" >
          <loan-item :show="false" :image="loan.logo ? 'https://admin.bayand.ir/'+loan.logo : '/images/loanIcon.png'"  :price="loan.credit_limit" :text=loan.name>
            <div class="row">
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">حداکثر دوره بازپرداخت:</span>
                <span class="mx-1">{{ getMaxPaybackPeriod(loan.payback_period) }} ماهه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">میزان بهره:</span>
                <span class="mx-1">{{ loan.interest_rate }} درصد سالیانه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">هزینه زیرساخت:</span>
                <span class="mx-1">{{  $helper.getCurrency(loan.Infrastructure_cost) }} درصد </span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center">
                <span class="mx-1 text-center">
                  {{loan.info}}
                </span>
              </div>
              <div class="col-sm-12 my-2">
                <button @click="handleLoanSelection(loan.id)" class="btn btn-primary btn-lg d-block w-100 font-size-13">انتخاب طرح</button>
              </div>
            </div>
          </loan-item>
        </div>

        <div class="col-sm-3" >
     
          <loan-item :show="true" :image="'/images/blu.png'"  :price="2650000000" :text="'وام بلوبانک'">
            <div class="row">
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">حداکثر دوره بازپرداخت:</span>
                <span class="mx-1">18 ماهه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center">
                <span class="mx-1 text-center">
                  {{ `وام بانکی تا سقف 265 میلیون تومان صرفا جهت خرید کالا یا خدمات از فروشگاه های طرف قرارداد بایند` }}
                </span>
              </div>
              <div class="col-sm-12 my-2">
                <button @click="handleLoanSelection(null, true)" class="btn btn-primary btn-lg d-block w-100 font-size-13">انتخاب طرح</button>
                <!-- <button @click="showBalonRestrictionModal" class="btn btn-primary btn-lg d-block w-100 font-size-13">انتخاب طرح</button> -->
              </div>
            </div>
          </loan-item>
        </div>
      </div>
      <div v-else class="col-sm-12 d-flex align-items-center justify-content-center h-100">
        <div class="row w-100">
          <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
            <img style="width: 200px;" alt="" src="/images/shapes/empty.webp" >
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <h4>موردی یافت نشد.</h4>
          </div>

        </div>
      </div>
    </div>
  </div>
  
  <!-- Balon Restriction Modal -->
  <balon-restriction-modal 
    :showModal="showBalonModal" 
    :closeModal="closeBalonModal" 
  />
  
  <!-- Active Request Modal -->
  <active-request-modal 
    :showModal="showActiveRequestModal" 
    :closeModal="closeActiveRequestModal"
    :requestData="activeRequestData"
  />
</template>

<script setup>
// import {useAuthStore} from "~/stores/auth.js";
import {useAuthStore} from "~/stores/auth";
import balonRestrictionModal from '~/pages/account/request/index/includes/modal/balonRestriction.vue';
import activeRequestModal from '~/pages/account/request/index/includes/modal/activeRequest.vue';

const {$helper , $api} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const auth = useAuthStore();

defineProps({
  data: Object,
});
//? Get loan data from DB
const token = auth.getToken();
const { data, pending, error } = await useFetch('/loan/loanList' , {baseURL : config.public.apiBaseUrl,
  headers: {
    Authorization: `Bearer ${token}`
  }
});

//? Get balon loan data from api
const { data: balonData, pending: balonPending, error: balonError } = await useFetch('/balon/loan-policies' , {baseURL : config.public.apiBaseUrl,
  headers: {
    Authorization: `Bearer ${token}`
  }
});






//? Loan filters type
const loanFilter = reactive({
  all: true,
  BL: false,
  VL: false,
  CW: false
});

//? Filter loans functions
const selectAll = () => {
  loanFilter.all = true;
  loanFilter.BL = false;
  loanFilter.VL = false;
  loanFilter.CW = false;
};

const toggleFilter = (filter) => {
  loanFilter.all = false;
  loanFilter[filter] = !loanFilter[filter];

  if (loanFilter.BL === false && loanFilter.CW === false && loanFilter.VL === false){
    loanFilter.all = true;
  }
};

const searchQuery = ref('');


const filteredData = computed(() => {
  if (loanFilter.all) {
    return data.value.filter(loan =>
        loan.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  return data.value.filter((loan) => {
    if (loanFilter.BL && loan.type === 'BL' && loan.name.toLowerCase().includes(searchQuery.value.toLowerCase())) return true;
    if (loanFilter.VL && loan.type === 'VL' && loan.name.toLowerCase().includes(searchQuery.value.toLowerCase())) return true;
    if (loanFilter.CW && loan.type === 'CW' && loan.name.toLowerCase().includes(searchQuery.value.toLowerCase())) return true;
    return false;
  });
});

const getMaxBalonPaybackPeriod = (paybackPeriods) => {
  if (Array.isArray(paybackPeriods) && paybackPeriods.length > 0) {
    return Math.max(...paybackPeriods);
  }
  return '--';
};

const getMaxPaybackPeriod = (paybackPeriod) => {
  try {
    const periods = JSON.parse(paybackPeriod);
    if (Array.isArray(periods) && periods.length > 0) {
      return Math.max(...periods.map(Number)).toString();
    }
    return '--';
  } catch (e) {
    return '--';
  }
};

// Modal functionality
const showBalonModal = ref(false);
const showActiveRequestModal = ref(false);
const activeRequestData = ref(null);

const showBalonRestrictionModal = () => {
  showBalonModal.value = true;
};

const closeBalonModal = () => {
  showBalonModal.value = false;
};

const closeActiveRequestModal = () => {
  showActiveRequestModal.value = false;
  activeRequestData.value = null;
};

// Function to check if user has active request
const checkActiveRequest = async () => {
  try {
    const response = await $fetch('/balon/getRequestStatus', {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    if (response.status === 'success' && response.data) {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error('Error checking request status:', error);
    return null;
  }
};

// Function to handle loan selection with request status check
const handleLoanSelection = async (loanId, isBalon = false) => {
  const requestData = await checkActiveRequest();
  
  if (requestData) {
    // User has an active request, show modal
    activeRequestData.value = requestData;
    showActiveRequestModal.value = true;
  } else {
    // No active request, proceed with navigation
    if (isBalon) {
      router.push('/account/request/balon');
    } else {
      router.push({ path: '/account/request/create', query: { id: loanId } });
    }
  }
};
</script>