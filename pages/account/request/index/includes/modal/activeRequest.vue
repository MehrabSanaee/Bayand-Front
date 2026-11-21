<template>
  <!-- Modal -->
  <div id="activeRequestModal" v-if="showModal" @close="showModal = false" aria-hidden="true"
       aria-labelledby="activeRequestModalLabel"
       class="modal fade show"
       style="display: block;background: rgba(0, 0, 0, 0.1);"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="activeRequestModalLabel" class="modal-title fw-bold">درخواست فعال</h6>
          <font-icon aria-label="Close" color="#837AD6" @click="closeModal" name="times-circle" size="30"
                     data-bs-dismiss="modal"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-12 my-3 d-flex align-items-center justify-content-center">
              <font-icon color="#F57C00" name="triangle-exclamation" size="60" type="regular"/>
            </div>
            <div class="col-sm-12 my-2">
              <div class="alert alert-warning border-0 d-flex align-items-start justify-content-center"
                   role="alert">
                <span class="px-3 font-size-14">شما دارای درخواست وام فعال هستید. پس از تعیین وضعیت آن از طریق "وام های در دست اقدام" نسبت به درخواست جدید اقدام نمایید.</span>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <nuxt-link :to="{path : '/account/request/balon'}" class="btn btn-primary btn-lg d-block w-100 font-size-13">تکمیل فرآیند</nuxt-link>
            </div>
         
            
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { $helper } = useNuxtApp();
const router = useRouter();

defineProps({
  showModal: Boolean,
  closeModal: Function,
  requestData: Object,
});

const goToRequestStatus = () => {
  router.push('/account/request/balon');
};

const getStatusText = (status) => {
  const statusMap = {
    0: 'در انتظار بررسی',
    1: 'تایید شده',
    2: 'رد شده',
    3: 'نیاز به اصلاح',
    4: 'در حال پردازش'
  };
  return statusMap[status] || 'نامشخص';
};

const getStatusClass = (status) => {
  const classMap = {
    0: 'text-warning',
    1: 'text-success',
    2: 'text-danger',
    3: 'text-warning',
    4: 'text-info'
  };
  return classMap[status] || 'text-muted';
};

const getStepText = (step) => {
  const stepMap = {
    1: 'ثبت درخواست',
    2: 'انتخاب فروشگاه',
    3: 'بارگذاری مدارک',
    4: 'اعتبارسنجی',
    5: 'تایید نهایی'
  };
  return stepMap[step] || 'نامشخص';
};

const getCorrectionText = (item) => {
  const correctionMap = {
    'amount': 'مبلغ درخواستی',
    'loan_due': 'مدت بازپرداخت',
    'occupation_type': 'نوع شغل',
    'monthly_cost': 'هزینه های ماهانه',
    'monthly_installments': 'اقساط ماهانه',
    'income_amount': 'درآمد ماهانه'
  };
  return correctionMap[item] || item;
};
</script>
