<template>
  <div class="row">
    <div v-if="isLoading" class="d-flex justify-content-center align-items-center" style="min-height: 450px;">
      <span class="loader"></span>
    </div>
    <div class="row" v-else>
      <div  class="col-sm-4">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
          <div class="row">
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
               درخواست
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]" >
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
                پرونده
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
               اعتبارسنجی
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" >
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
               ثبت
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"
              role="alert"
          >
            <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
            <span class="px-3 font-size-12">  برای دریافت اعتبار عدم وجود چک برگشتی رفع سو اثر نشده و نیز اقساط سررسید گذشته و معوق و مشکوک الوصول در سوابق اعتباری شنا وجود نداشته باشد. <br><br>

        
            چنانچه متقاضی حساب بلوبانک نداشته باشد، در حین روند دریافت وام، افتتاح حساب بلو برای متقاضی به صورت خودکار انجام شده و نام کاربری و رمز عبور موقت برای ایشان پیامک می‌شود؛ تنها لازم است متقاضی وارد اپ بلوبانک شده و پس از احراز هویت و فعالسازی حساب، اطلاعات کدپستی محل سکونت خود را در بخش اطلاعات حساب کاربری در اپ بلو وارد نماید.</span>

          </div>
        </div>


        <div v-if="submitError.status === true" class="col-sm-12 my-2">
          <div class="alert alert-danger border-0 shadow-sm d-flex align-items-start justify-content-center p-4" role="alert">
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            <span class="px-3 font-size-12">{{submitError.message}}</span>
          </div>
        </div>
        
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">مدارک مورد نیاز</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12">
                  <ul class="list-group p-0">
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>بازه سنی متقاضی</span>
                      <span class="fw-bold">18 الی 70 سال</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>رتبه اعتباری مورد نیاز</span>
                      <span class="fw-bold">A , B , C (امتیاز اعتباری بالای 520)</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>چک صیادی</span>
                      <span class="fw-bold text-start">یک برگ به نام خود شخص</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12" style="border: none;">
                      <span>ضامن</span>
                      <span class="fw-bold">نیاز ندارد</span>
                    </li>
                    
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-8" style="position: relative;">

      <div v-if="showAmountError || showLoanDueError || showOccupationTypeError" class="col-sm-12 my-2">
          <div class="alert alert-danger border-0 d-flex align-items-start justify-content-center p-4" role="alert">
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            <div class="px-3 font-size-12">
              <div v-if="showAmountError">مبلغ وام مورد تایید قرار نگرفت، لطفا ویرایش کنید.</div>
              <div v-if="showLoanDueError">مدت زمان بازپرداخت مورد تایید قرار نگرفت، لطفا ویرایش کنید.</div>
              <div v-if="showOccupationTypeError">نوع شغل مورد تایید قرار نگرفت، لطفا ویرایش کنید.</div>
            </div>
          </div>

          <div class="alert alert-danger border-0 d-flex align-items-start justify-content-center p-4" role="alert">
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            <div class="px-3 font-size-12">
              <div>{{ balonRequestData.data.reason }}</div>
            </div>
          </div>
        </div>
      <div class="row">
        <div class="col-sm-12 my-2" v-if="showAlert === true">
          <div class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-2" role="alert">
            <div class="col-sm-01" style="padding-left: 10px;">
              <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            </div>
            <div class="col-sm-06" style="padding-left: 10px;">
              <span class="font-size-12">برای دریافت این وام ، ارتقا به <b> احراز هویت سطح  1 </b> لازم است.</span>
            </div>
            <div class="col-sm-05">
              <div :class="[{'w-100': $windowSize?.widthCheck(['xs'])}]">
                <button @click="router.push('/account/edit')" class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">احراز هویت</button>
              </div>
            </div>

          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">محل مصرف اعتبار</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="alert alert-info border-0 d-flex align-items-center justify-content-between p-2" role="alert">
                    <div class="col-sm-01" style="padding-left: 10px;">
                      <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
                    </div>
                    <div class="col-sm-11" style="padding-left: 10px;">
                      <span class="font-size-12">لطفا فروشگاه خود را برای استفاده از این اعتبار انتخاب نمایید. توجه داشته باشید اعتبار دریافتی تنها قابل استفاده در فروشگاهی است که انتخاب نموده اید.</span>
                    </div>
                  
                  </div>
                </div>
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="income" class="mb-1 fw-bold font-size-15">
                      <span>فروشگاه</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="custom-dropdown w-100">
                      <button 
                        class="btn w-100 text-start d-flex align-items-center justify-content-between" 
                        type="button"
                        id="storeDropdown" 
                        @click.stop="toggleDropdown"
                      >
                        <span v-if="selectedStore">
                          <img :src="'https://admin.bayand.ir/'+selectedStore.logo" class="store-image me-2" style="width: 30px; height: 30px; object-fit: contain;">
                          {{ selectedStore.name }}
                          <span v-if="selectedStore.type === 'online'" class="badge bg-primary-subtle text-primary ms-2">آنلاین</span>
                          <span v-if="selectedStore.type === 'offline'" class="badge bg-primary-subtle text-primary ms-2">حضوری</span>
                          <span v-if="selectedStore.type === 'both'" class="badge bg-primary-subtle text-primary ms-2">آنلاین و حضوری</span>
                        </span>
                        <span v-else>انتخاب فروشگاه</span>
                        <i class="fas fa-chevron-down ms-2" :class="{ 'rotate-180': isDropdownOpen }"></i>
                      </button>
                      <div class="dropdown-content w-100" v-show="isDropdownOpen">
                        <div class="search-box p-2">
                          <input 
                            type="text" 
                            class="form-control" 
                            v-model="storeSearch" 
                            placeholder="جستجوی فروشگاه..."
                            @input="filterStores"
                            @click.stop
                          >
                        </div>
                        <div class="store-list" style="max-height: 300px; overflow-y: auto;">
                          <button 
                            v-for="store in filteredStores" 
                            :key="store.id"
                            class="store-item d-flex align-items-center justify-content-between py-2 px-3"
                            :class="{'disabled': store.status === 0}"
                            :disabled="store.status === 0"
                            @click.stop="store.status !== 0 && selectStore(store)"
                          >
                            <div class="d-flex align-items-center">
                              <img :src="'https://admin.bayand.ir/'+ store.logo" class="store-image" style="width: 30px; height: 30px; object-fit: contain; margin-left: 0.5rem;">
                              {{ store.name }} <span v-if="store.status === 1" class="ms-2 text-success font-size-12"> (فعال) </span>
                              <span v-if="store.status === 0" class="ms-2 text-danger font-size-12"> (غیرفعال) </span>
                            </div>
                            <span v-if="store.type === 'online'" class="badge bg-primary-subtle text-primary">آنلاین</span>
                            <span v-if="store.type === 'offline'" class="badge bg-primary-subtle text-primary">حضوری</span>
                            <span v-if="store.type === 'both'" class="badge bg-primary-subtle text-primary">آنلاین و حضوری</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">محاسبه گر وام</h5>
            </div>
            <div class="card-body">

             
              <div class="row">
                <div class="col-sm-3 my-2">
                  <div class="form-group">
                    <label for="income" class="mb-1 fw-bold font-size-15">
                      <span>مجموع درآمد ماهیانه</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="text"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="income"
                          maxlength="14"
                          :value="formattedIncome"
                          @input="formatIncome($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-3 my-2">
                  <div class="form-group">
                    <label for="warranty" class="mb-1 fw-bold font-size-15">
                      <span>مجموع اقساط در حال پرداخت</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="text"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="warranty"
                          maxlength="14"
                          :value="formattedDebt"
                          @input="formatDebt($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-3 my-2">
                  <div class="form-group">
                    <label for="warranty" class="mb-1 fw-bold font-size-15">
                      <span>مجموع هزینه های ماهانه</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="text"
                          class="form-control bg-white border-0"
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="warranty"
                          maxlength="14"
                          :value="formattedExpenses"
                          @input="formatExpenses($event.target.value)"
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-3 my-2">
                  <div class="form-group">
                    <label class="mb-1 fw-bold font-size-15" for="occupation_type">
                      <span>نوع شغل</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <select class="form-select" id="occupation_type" style="padding: 10px;" v-model="formData.occupation_type" :class="{'is-invalid': showOccupationTypeError}">
                      <option value="employee">کارمند</option>
                      <option value="employer/freelancer">آزاد</option>
                      <option value="retired">بازنشسته</option>
                    </select>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="alert alert-info border-0 d-flex align-items-start justify-content-between"
                       role="alert">
                    <span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>
                    <span  v-if="result < 0" class="text-danger fw-bold font-size-15">
                    توان بازپرداختی شما کمتر از درآمد ماهیانه تان است.
                  </span>
                    <span v-else class="text-info fw-bold font-size-18">
                    {{ formattedResult }}
                    ریال
                  </span>

                  </div>
                </div>
              </div>
              <div class="row">
                <div class="col-sm-11 mx-auto my-2 border border-top border-1"></div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-6">
                      <div class="form-group d-flex align-items-center justify-content-between">
                        <label for="income" style="width: 45%;" class="mb-1 fw-bold font-size-15">
                          <span>مبلغ درخواستی</span>
                          <span class="text-danger mx-1">*</span>
                        </label>
                        <div class="input-group border border-1 border-light rounded mb-3">
                          <input

                              type="search"
                              class="form-control bg-white w-50 border-0"
                              style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                              v-model="formData.range"
                              @input="formatRange"
                          />
                          <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                             ریال
                            </span>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6">
                      <div class="row">
                        <div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">
                          <form-range 
                            v-model="formData.range" 
                            :step="50000000" 
                            :min="getMinAmount()" 
                            :max="getMaxAmount()" 
                          />
                        </div>
                        <div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">
                            <span class="font-size-18 fw-bold">
                              {{ $helper.getCurrency(formData.range) }}
                              ریال
                            </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2 d-flex align-items-center justify-content-start">
                  <label for="income" class="fw-bold font-size-15">
                    <span>مدت بازپرداخت</span>
                    <span class="text-danger mx-1">*</span>
                  </label>
                  <div class="paybackRow" style="overflow-x: auto; white-space: nowrap;">
        
                    <button v-for="period in paybackPeriods"
                            :key="`${period}-${paybackPeriods.length}`"
                            style="height: auto !important; line-height: 1;"
                            :class="{'btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle' : formData.payBack === period,
                              'btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14' : formData.payBack !== period
                              }" 
                            @click="formData.payBack = period">
                      <font-icon v-if="formData.payBack === period" color="#3022BB" name="check-circle" size="20"/>
                      {{ period }} ماهه
                    </button>

                    
                  </div>
                </div>
                <div class="col-sm-12 my-2" >
                  <!-- <div class="row" style="padding: 20px 0; display: none;">
                    <div class="col-sm-6">
                      <div class="row">
                        <div class="col-sm-12 py-2 d-flex align-items-center justify-content-between">
                          <span class="font-size-14 fw-bold">مبلغ اقساط ماهیانه</span>
                          <span class="font-size-14 fw-bold">{{$helper.getCurrency( installment.monthly) }} ریال</span>
                        </div>
                      
                      </div>
                      <div class="row">
                        <div class="col-sm-12 py-2 d-flex align-items-center justify-content-between">
                          <span class="font-size-14 fw-bold">مبلغ کل تعهدات</span>
                          <span class="font-size-14 fw-bold">{{$helper.getCurrency( installment.sum)}} ریال</span>
                        </div>
                      </div>
                    </div>
                  </div> -->
                  <!-- <button
                      style="line-height: 1;"
                      :disabled="!checkPayAbility()"
                      class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"
                      @click="submitForm"
                  >
                    رفتن به مرحله اعتبار سنجی
                  </button> -->

                  <button
                      style="line-height: 1;"
                      :disabled="result < installment.monthly"
                      class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"
                      @click="submitForm"
                  >
                    تایید
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
       
      </div>
    </div>
    </div>
    
  </div>
</template>

<script setup>
import {useAuthStore} from "~/stores/auth";
import { computed, nextTick } from 'vue';
import { Dropdown } from 'bootstrap';

defineProps({
  meta: Object,
});
const emit = defineEmits(['changeStep']);

const changeStep = (step) => {
  emit('changeStep',step);
}

const router = useRouter();
const route = useRoute();
const config = useRuntimeConfig();
const auth = useAuthStore();
const isLoading = ref(true);

const loanId = ref(route.query.id);
const { data, status, error, refresh } = await useFetch('/balon/loan-policies', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    authorization: `Bearer ${auth.getToken()}`,
  },
}).finally(() => {
  isLoading.value = false;
});



const installment = ref({ monthly: 0, infCost: 0, sum: 0 });

const formData = reactive({ 
  range: 10000000, // Will be updated after data loads
  payBack: 12,
  monthly_cost : 0 , 
  monthly_installments : 0,
  income_amount : 0,
  store: null,
  occupation_type: 'employee'
});


const loanCal = ref({ income: 0, debt: 0, expenses: 0 });
const formattedIncome = ref('');
const formattedDebt = ref('');
const formattedExpenses = ref('');

const balonRequestData = ref(null);

// Fetch balon request data
const fetchBalonRequestData = async () => {
  try {
    const response = await $fetch('/balon/getRequestStatus', {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      },
    });
    balonRequestData.value = response;
    populateFormFromRequestData();
  } catch (error) {
    console.error('Error fetching balon request data:', error);
  }
};

// Function to populate form data from balonRequestData
const populateFormFromRequestData = () => {
  if (balonRequestData.value && balonRequestData.value.data) {
    const requestData = balonRequestData.value.data;
    const needCorrection = requestData.need_correction || [];
    
    // Only populate fields that are not in need_correction
    if (!needCorrection.includes('amount') && requestData.amount) {
      formData.range = requestData.amount;
    }
    
    if (!needCorrection.includes('loan_due') && requestData.loan_due) {
      formData.payBack = requestData.loan_due;
    }
    
    // Always populate these fields as they're not in need_correction
    if (requestData.monthly_cost !== undefined && requestData.monthly_cost !== null) {
      formData.monthly_cost = requestData.monthly_cost;
      loanCal.value.expenses = requestData.monthly_cost;
      formattedExpenses.value = numberFormat(requestData.monthly_cost);
    }
    
    if (requestData.monthly_installments !== undefined && requestData.monthly_installments !== null) {
      formData.monthly_installments = requestData.monthly_installments;
      loanCal.value.debt = requestData.monthly_installments;
      formattedDebt.value = numberFormat(requestData.monthly_installments);
    }
    
    if (requestData.income_amount !== undefined && requestData.income_amount !== null) {
      formData.income_amount = requestData.income_amount;
      loanCal.value.income = requestData.income_amount;
      formattedIncome.value = numberFormat(requestData.income_amount);
    }
    if (requestData.occupation_type !== undefined && requestData.occupation_type !== null && !needCorrection.includes('occupation_type')) {
      formData.occupation_type = requestData.occupation_type;
    }
    
    // Update installment calculation after populating data
    updateInstallment();
  }
};

const paybackPeriods = computed(() => {
  if (!data.value) {
    return [12]; // Default fallback
  }
  
  const requestAmount = Number(formData.range) || 0;
  const amountInMillions = requestAmount / 10000000; // Convert to millions (from rials)
  
  // Check if data is nested in a response structure
  let policiesData = data.value;
  
  // Handle case where data.value is an object with numeric keys (like {0: {...}, 1: {...}, ...})
  if (data.value && typeof data.value === 'object' && !Array.isArray(data.value)) {
    const keys = Object.keys(data.value);
    const numericKeys = keys.filter(key => !isNaN(parseInt(key)) && key !== 'authVerfiy');
    
    if (numericKeys.length > 0) {
      policiesData = numericKeys.map(key => data.value[key]);
    } else if (data.value.data && Array.isArray(data.value.data)) {
      policiesData = data.value.data;
    } else if (data.value.policies && Array.isArray(data.value.policies)) {
      policiesData = data.value.policies;
    } else if (data.value.results && Array.isArray(data.value.results)) {
      policiesData = data.value.results;
    }
  }
  
  if (Array.isArray(policiesData)) {
    // Find ALL policies that match the amount range
    const matchingPolicies = policiesData.filter(policy => {
      if (!policy.amount) {
        return false;
      }
      
      const amountLower = policy.amount.lower;
      const amountUpper = policy.amount.upper;
      const bounds = policy.amount.bounds;
      
      // Check if amount is within range based on bounds
      let isInRange = false;
      if (bounds === "[)") {
        isInRange = amountInMillions >= amountLower && amountInMillions < amountUpper;
      } else if (bounds === "[]") {
        isInRange = amountInMillions >= amountLower && amountInMillions <= amountUpper;
      } else if (bounds === "()") {
        isInRange = amountInMillions > amountLower && amountInMillions < amountUpper;
      } else if (bounds === "(]") {
        isInRange = amountInMillions > amountLower && amountInMillions <= amountUpper;
      }
      
      return isInRange;
    });
    
    // Collect all unique payback periods from all matching policies
    const allPeriods = new Set();
    matchingPolicies.forEach(policy => {
      if (policy.possible_loan_dues && Array.isArray(policy.possible_loan_dues)) {
        policy.possible_loan_dues.forEach(period => allPeriods.add(period));
      }
    });
    
    const periods = Array.from(allPeriods).sort((a, b) => a - b);
    return periods.length > 0 ? periods : [12];
  } else if (policiesData && policiesData.possible_loan_dues) {
    // If policiesData is a single policy object
    return policiesData.possible_loan_dues;
  }
  
  return [12]; // Default fallback
});



const submitError = ref({ message: '', status: false });

const numberFormat = (value) => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const formatFinancialData = (value, type) => {
  const cleanValue = parseInt(value.replace(/,/g, ''), 10) || 0;
  loanCal.value[type] = cleanValue;
  return numberFormat(cleanValue);
};

const formatIncome = (value) => {
  const cleanValue = parseInt(value.replace(/,/g, ''), 10) || 0;
  formData.income_amount = cleanValue;
  loanCal.value.income = cleanValue;
  formattedIncome.value = numberFormat(cleanValue);
  return formattedIncome.value;
};

const formatDebt = (value) => {
  const cleanValue = parseInt(value.replace(/,/g, ''), 10) || 0;
  formData.monthly_installments = cleanValue;
  loanCal.value.debt = cleanValue;
  formattedDebt.value = numberFormat(cleanValue);
  return formattedDebt.value;
};

const formatExpenses = (value) => {
  const cleanValue = parseInt(value.replace(/,/g, ''), 10) || 0;
  formData.monthly_cost = cleanValue;
  loanCal.value.expenses = cleanValue;
  formattedExpenses.value = numberFormat(cleanValue);
  return formattedExpenses.value;
};

const result = computed(() => {
  const availableIncome = loanCal.value.income - (loanCal.value.debt + loanCal.value.expenses);
  return availableIncome;
});

const formattedResult = computed(() => {
  return numberFormat(parseInt(result.value));
});

const showAmountError = computed(() => {
  return !!(
    balonRequestData.value &&
    balonRequestData.value.data &&
    Array.isArray(balonRequestData.value.data.need_correction) &&
    balonRequestData.value.data.need_correction.includes('amount')
  );
});
const showLoanDueError = computed(() => {
  return !!(
    balonRequestData.value &&
    balonRequestData.value.data &&
    Array.isArray(balonRequestData.value.data.need_correction) &&
    balonRequestData.value.data.need_correction.includes('loan_due')
  );
});

const showOccupationTypeError = computed(() => {
  return !!(
    balonRequestData.value &&
    balonRequestData.value.data &&
    Array.isArray(balonRequestData.value.data.need_correction) &&
    balonRequestData.value.data.need_correction.includes('occupation_type')
  );
});




const updateInstallment = () => {
  const requestAmount = parseInt(formData.range);
  const payBack = parseInt(formData.payBack);
  
  // Find the appropriate policy based on amount and loan due
  let selectedPolicy = null;
  
  // Check if data is nested in a response structure
  let policiesData = data.value;
  
  // Handle case where data.value is an object with numeric keys (like {0: {...}, 1: {...}, ...})
  if (data.value && typeof data.value === 'object' && !Array.isArray(data.value)) {
    const keys = Object.keys(data.value);
    const numericKeys = keys.filter(key => !isNaN(parseInt(key)) && key !== 'authVerfiy');
    
    if (numericKeys.length > 0) {
      policiesData = numericKeys.map(key => data.value[key]);
    } else if (data.value.data && Array.isArray(data.value.data)) {
      policiesData = data.value.data;
    } else if (data.value.policies && Array.isArray(data.value.policies)) {
      policiesData = data.value.policies;
    } else if (data.value.results && Array.isArray(data.value.results)) {
      policiesData = data.value.results;
    }
  }
  
  if (policiesData && Array.isArray(policiesData)) {
    // If policiesData is an array of policies
    selectedPolicy = policiesData.find(policy => {
      const amountInMillions = requestAmount / 10000000; // Convert to millions
      const amountLower = policy.amount.lower;
      const amountUpper = policy.amount.upper;
      const bounds = policy.amount.bounds;
      
      // Check if amount is within range based on bounds
      let isInRange = false;
      if (bounds === "[)") {
        isInRange = amountInMillions >= amountLower && amountInMillions < amountUpper;
      } else if (bounds === "[]") {
        isInRange = amountInMillions >= amountLower && amountInMillions <= amountUpper;
      } else if (bounds === "()") {
        isInRange = amountInMillions > amountLower && amountInMillions < amountUpper;
      } else if (bounds === "(]") {
        isInRange = amountInMillions > amountLower && amountInMillions <= amountUpper;
      }
      
      // Check if payback period is available for this policy
      const hasPaybackPeriod = policy.possible_loan_dues && policy.possible_loan_dues.includes(payBack);
      
      return isInRange && hasPaybackPeriod;
    });
  } else if (policiesData && policiesData.bank_effected_interest_rate) {
    // If policiesData is a single policy object
    selectedPolicy = policiesData;
  }
  
  if (selectedPolicy) {
    // Use the formula from the policy
    const formula = selectedPolicy.installment_formula;
    const interestRate = selectedPolicy.bank_effected_interest_rate;
    
    // Parse and evaluate the formula
    const monthlyInstallment = evaluateInstallmentFormula(
      formula, 
      requestAmount, 
      payBack, 
      interestRate
    );
    
    installment.value.monthly = Math.ceil(monthlyInstallment);
    installment.value.sum = Math.ceil(monthlyInstallment) * payBack;
  } else {
    // Fallback: try to find any policy that matches the amount (regardless of payback period)
    let fallbackPolicy = null;
    if (policiesData && Array.isArray(policiesData)) {
      const amountInMillions = requestAmount / 10000000;
      fallbackPolicy = policiesData.find(policy => {
        const amountLower = policy.amount.lower;
        const amountUpper = policy.amount.upper;
        const bounds = policy.amount.bounds;
        
        let isInRange = false;
        if (bounds === "[)") {
          isInRange = amountInMillions >= amountLower && amountInMillions < amountUpper;
        } else if (bounds === "[]") {
          isInRange = amountInMillions >= amountLower && amountInMillions <= amountUpper;
        } else if (bounds === "()") {
          isInRange = amountInMillions > amountLower && amountInMillions < amountUpper;
        } else if (bounds === "(]") {
          isInRange = amountInMillions > amountLower && amountInMillions <= amountUpper;
        }
        
        return isInRange;
      });
    }
    
    if (fallbackPolicy) {
      const formula = fallbackPolicy.installment_formula;
      const interestRate = fallbackPolicy.bank_effected_interest_rate;
      
      const monthlyInstallment = evaluateInstallmentFormula(
        formula, 
        requestAmount, 
        payBack, 
        interestRate
      );
      
      installment.value.monthly = Math.ceil(monthlyInstallment);
      installment.value.sum = Math.ceil(monthlyInstallment) * payBack;
    } else {
      // Final fallback calculation if no policy matches
      const interestRate = data.value?.bank_effected_interest_rate || 23;
    const monthlyInstallment = Math.ceil(
      (requestAmount + (requestAmount * interestRate / 100)) / payBack
    );
    
    installment.value.monthly = monthlyInstallment;
    installment.value.sum = monthlyInstallment * payBack;
    }
  }

  // Calculate infrastructure cost if available
  if (data.value?.Infrastructure_cost) {
  installment.value.infCost = (data.value.Infrastructure_cost * requestAmount) / 100;
  }

  return installment;
};

// Function to evaluate the installment formula
const evaluateInstallmentFormula = (formula, amount, loanDue, interestRate) => {
  try {
    // Use the standard loan payment formula: PMT = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
    // Where: P = principal amount, r = monthly interest rate, n = total number of payments
    
    const monthlyInterestRate = interestRate / 100 / 12; // Convert annual rate to monthly
    const totalPayments = loanDue;
    
    // Calculate monthly payment using the standard formula
    const monthlyPayment = amount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalPayments)) / 
                          (Math.pow(1 + monthlyInterestRate, totalPayments) - 1);
    
    return monthlyPayment;
  } catch (error) {
    console.error('Error evaluating formula:', error);
    // Fallback to simple calculation
    return (amount + (amount * interestRate / 100)) / loanDue;
  }
};

// Helper functions to get min and max amounts for the range slider
const getMinAmount = () => {
  if (!data.value) return 10000000; // Default fallback
  
  // Check if data is nested in a response structure
  let policiesData = data.value;
  
  // Handle case where data.value is an object with numeric keys (like {0: {...}, 1: {...}, ...})
  if (data.value && typeof data.value === 'object' && !Array.isArray(data.value)) {
    const keys = Object.keys(data.value);
    const numericKeys = keys.filter(key => !isNaN(parseInt(key)) && key !== 'authVerfiy');
    
    if (numericKeys.length > 0) {
      policiesData = numericKeys.map(key => data.value[key]);
    } else if (data.value.data && Array.isArray(data.value.data)) {
      policiesData = data.value.data;
    } else if (data.value.policies && Array.isArray(data.value.policies)) {
      policiesData = data.value.policies;
    } else if (data.value.results && Array.isArray(data.value.results)) {
      policiesData = data.value.results;
    }
  }
  
  if (Array.isArray(policiesData)) {
    // Find the minimum amount from all policies
    const minAmount = Math.min(...policiesData.map(policy => policy.amount.lower));
    return minAmount * 10000000; // Convert to rials (from millions)
  } else if (policiesData && policiesData.amount) {
    return policiesData.amount.lower * 10000000;
  }
  
  return 10000000; // Default fallback
};

const getMaxAmount = () => {
  if (!data.value) return 1000000000; // Default fallback
  
  // Check if data is nested in a response structure
  let policiesData = data.value;
  
  // Handle case where data.value is an object with numeric keys (like {0: {...}, 1: {...}, ...})
  if (data.value && typeof data.value === 'object' && !Array.isArray(data.value)) {
    const keys = Object.keys(data.value);
    const numericKeys = keys.filter(key => !isNaN(parseInt(key)) && key !== 'authVerfiy');
    
    if (numericKeys.length > 0) {
      policiesData = numericKeys.map(key => data.value[key]);
    } else if (data.value.data && Array.isArray(data.value.data)) {
      policiesData = data.value.data;
    } else if (data.value.policies && Array.isArray(data.value.policies)) {
      policiesData = data.value.policies;
    } else if (data.value.results && Array.isArray(data.value.results)) {
      policiesData = data.value.results;
    }
  }
  
  if (Array.isArray(policiesData)) {
    // Find the maximum amount from all policies
    const maxAmount = Math.max(...policiesData.map(policy => policy.amount.upper)) * 10000000;
    return Math.min(maxAmount, 1000000000); // Cap to 850,000,000 rials
  } else if (policiesData && policiesData.amount) {
    return Math.min(policiesData.amount.upper * 10000000, 1000000000);
  }
  
  return 1000000000; // Default fallback
};

const checkPayAbility = () => {
  // Check if all three inputs have values
  if (!loanCal.value.income || !loanCal.value.debt || !loanCal.value.expenses) {
    return false;
  }
  
  // Check if the 60% of available income is greater than or equal to monthly installment
  return result.value >= installment.value.monthly;
};

watch(() => formData.range, () => {
  updateInstallment();
  // Force recomputation of paybackPeriods
  const periods = paybackPeriods.value;
  if (!Array.isArray(periods) || periods.length === 0) {
    formData.payBack = 12;
  } else if (!periods.includes(formData.payBack)) {
    formData.payBack = periods[0] || 12;
  }
});
watch(() => formData.payBack, updateInstallment);

// Watch for changes in paybackPeriods and update formData.payBack if current selection is not valid
watch(paybackPeriods, (newPeriods, oldPeriods) => {
  if (!Array.isArray(newPeriods) || newPeriods.length === 0) {
    formData.payBack = 12;
    return;
  }

  if (newPeriods.length === 1) {
    formData.payBack = newPeriods[0];
  } else if (!newPeriods.includes(formData.payBack)) {
    // If current payback period is not in the new list, select the first available
    formData.payBack = newPeriods[0] || 12;
  }
}, { immediate: true });

const showAlert = ref(false);
const submitForm = async () => {
  
  if (!selectedStore.value) {
    submitError.value.status = true;
    submitError.value.message = 'لطفا فروشگاه مورد نظر را انتخاب کنید';
    return;
  }
  

  const storeResponse = await useFetch('/balon/storeRequest', {
      method: 'POST',
      body : {
        requested_credit: formData.range,
        payback_period: formData.payBack,
        monthly_cost : formData.monthly_cost,
        monthly_installments : formData.monthly_installments,
        income_amount : formData.income_amount,
        store_id: selectedStore.value.id,
        payment_installment : installment.value.monthly,
        occupation_type: formData.occupation_type
      },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    
    
    if(storeResponse.data.value.status === 'success'){
      changeStep(4);
      // console.log(storeResponse);
      
    } else {
      submitError.value.status = true;
      submitError.value.message = storeResponse.data.value.message;
    }
};

const formatRange = (event) => {
  let value = parseInt(event.target.value.replace(/,/g, ''), 10) || 0;
  
  // Enforce absolute maximum cap at 850,000,000
  if (value > 1000000000) {
    value = 1000000000;
  }
  
  if (data.value) {
    // Check if data is nested in a response structure
    let policiesData = data.value;
    
    // Handle case where data.value is an object with numeric keys (like {0: {...}, 1: {...}, ...})
    if (data.value && typeof data.value === 'object' && !Array.isArray(data.value)) {
      const keys = Object.keys(data.value);
      const numericKeys = keys.filter(key => !isNaN(parseInt(key)) && key !== 'authVerfiy');
      
      if (numericKeys.length > 0) {
        policiesData = numericKeys.map(key => data.value[key]);
      } else if (data.value.data && Array.isArray(data.value.data)) {
        policiesData = data.value.data;
      } else if (data.value.policies && Array.isArray(data.value.policies)) {
        policiesData = data.value.policies;
      } else if (data.value.results && Array.isArray(data.value.results)) {
        policiesData = data.value.results;
      }
    }
    
    if (Array.isArray(policiesData)) {
      // Find the appropriate policy based on current amount
      const currentAmountInMillions = value / 10000000;
      const selectedPolicy = policiesData.find(policy => {
        const amountLower = policy.amount.lower;
        const amountUpper = policy.amount.upper;
        const bounds = policy.amount.bounds;
        
        let isInRange = false;
        if (bounds === "[)") {
          isInRange = currentAmountInMillions >= amountLower && currentAmountInMillions < amountUpper;
        } else if (bounds === "[]") {
          isInRange = currentAmountInMillions >= amountLower && currentAmountInMillions <= amountUpper;
        } else if (bounds === "()") {
          isInRange = currentAmountInMillions > amountLower && currentAmountInMillions < amountUpper;
        } else if (bounds === "(]") {
          isInRange = currentAmountInMillions > amountLower && currentAmountInMillions <= amountUpper;
        }
        
        return isInRange;
      });
      
      if (selectedPolicy) {
        const maxAmount = selectedPolicy.amount.upper * 10000000; // Convert back to rials
        const minAmount = selectedPolicy.amount.lower * 10000000;
        
        if (value > maxAmount) {
          value = maxAmount;
        } else if (value < minAmount) {
          value = minAmount;
        }
      }
    } else if (policiesData && policiesData.amount) {
      // If policiesData is a single policy object
      const maxAmount = policiesData.amount.upper * 10000000;
      const minAmount = policiesData.amount.lower * 10000000;
      
      if (value > maxAmount) {
        value = maxAmount;
      } else if (value < minAmount) {
        value = minAmount;
      }
    }
  }
  
  formData.range = value;  
};

// Initial calculation
onMounted(async () => {
  updateInstallment();
  await fetchBalonRequestData();
});

// Watch for data changes to set initial range value and payback periods
watch(data, (newData) => {
  if (newData && formData.range === 10000000) {
    // Set initial range to the minimum amount from policies
    formData.range = getMinAmount();
  }
  
  // Force update of payback periods when data loads
  if (newData) {
    // Trigger a reactive update by accessing the computed property
    const periods = paybackPeriods.value;
  }
}, { immediate: true });



  

const storeSearch = ref('');
const selectedStore = ref(null);
const stores = ref([]);
const isDropdownOpen = ref(false);

// Fetch stores from API
const { data: storesData } = await useFetch('/balon/getShop', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    authorization: `Bearer ${auth.getToken()}`,
  },
});

// Update stores ref with API data
stores.value = storesData.value?.shops || [];

const filteredStores = ref([...stores.value]);

const filterStores = () => {
  if (!storeSearch.value) {
    filteredStores.value = [...stores.value];
  } else {
    filteredStores.value = stores.value.filter(store => 
      store.name.toLowerCase().includes(storeSearch.value.toLowerCase())
    );
  }
};

const selectStore = (store) => {
  selectedStore.value = store;
  formData.store = store.id;
  storeSearch.value = '';
  filteredStores.value = [...stores.value];
  isDropdownOpen.value = false;
};

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

// Add click outside handler
onMounted(() => {
  document.addEventListener('click', (event) => {
    const dropdown = document.getElementById('storeDropdown');
    if (dropdown && !dropdown.contains(event.target)) {
      isDropdownOpen.value = false;
    }
  });
});

</script>

<style>
div[disabled]
{
  pointer-events: none;
  opacity: 0.5;
}

.paybackRow::-webkit-scrollbar {
  display: none !important; /* Hide scrollbar in Chrome, Safari, and Opera */
}

.dropdown-menu.show {
  transform: none !important;
}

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

.custom-dropdown {
  position: relative;
}

.custom-dropdown button {
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 0.5rem 1rem;
}

.custom-dropdown button:hover {
  background: #f8f9fa;
}

.dropdown-content {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  margin-top: 0.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  z-index: 1000;
}

.search-box {
  border-bottom: 1px solid #dee2e6;
}

.store-item {
  width: 100%;
  border: none;
  background: none;
  text-align: right;
  transition: background-color 0.2s;
}

.store-item:hover:not(.disabled) {
  background-color: #f8f9fa;
}

.store-item.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.rotate-180 {
  transform: rotate(180deg);
  transition: transform 0.2s;
}

.fa-chevron-down {
  transition: transform 0.2s;
}

/* Adjust background position for invalid occupation type select */
select#occupation_type.is-invalid {
  background-position: left 0.75rem center, center left 2.25rem !important;
}
</style>