<template>
  <div class="container">
    <div class="mx-5">
        <!-- Alert Message -->
        <div v-if="showAlert" class="alert" :class="alertClass" role="alert">
            <div class="d-flex align-items-center">
                <font-icon :name="alertIcon" size="24" :color="alertIconColor"></font-icon>
                <span class="me-2">{{ alertMessage }}</span>
            </div>
            <button type="button" class="btn-close" @click="closeAlert"></button>
        </div>

        <!-- Page title -->
    <div class="row mb-3">
      <div class="col-12 d-flex justify-content-end align-items-center">
        <div class="d-flex align-items-center justify-content-center">
          <nuxt-link to="/account" class="text-primary fs-6">        
            <font-icon color="#3022BB" name="angle-right-circle" size="20" type="regular"></font-icon>
            بازگشت به خانه</nuxt-link>
        
        </div>
      </div>
    </div>

    <!-- Form Container -->
    <div class=" rounded" style="border: 1px solid #e3e6ff;">
        <div class="bg-info-subtle p-3">
            <h5 class="mb-0 fw-bold">درخواست ثبت فروشگاه</h5>
        </div>
        <form @submit.prevent="submitForm">
            <div class="row g-3 mt-1 px-4">
                <div class="col-md-3">
                    <label for="storeName" class="form-label">نام فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-1" id="storeName" v-model="formData.storeName" :class="{'is-invalid': errors.storeName}">
                    <div class="invalid-feedback" v-if="errors.storeName">{{ errors.storeName }}</div>
                </div>
                <div class="col-md-3">
                    <label for="agentName" class="form-label">نام نماینده فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-1" id="agentName" v-model="formData.agentName" :class="{'is-invalid': errors.agentName}">
                    <div class="invalid-feedback" v-if="errors.agentName">{{ errors.agentName }}</div>
                </div>
                <div class="col-md-3">
                    <label for="agentPosition" class="form-label">سمت نماینده فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-1" id="agentPosition" v-model="formData.agentPosition" :class="{'is-invalid': errors.agentPosition}">
                    <div class="invalid-feedback" v-if="errors.agentPosition">{{ errors.agentPosition }}</div>
                </div>
                <div class="col-md-3">
                    <label for="contactNumber" class="form-label">شماره تماس نماینده فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-1" id="contactNumber" v-model="formData.contactNumber" :class="{'is-invalid': errors.contactNumber}" @input="handlePhoneInput" maxlength="11" placeholder="09123456789">
                    <div class="invalid-feedback" v-if="errors.contactNumber">{{ errors.contactNumber }}</div>
                </div>
            </div>

            <div class="row g-3 mt-1 px-4">
                <div class="col-md-6">
                    <label for="email" class="form-label">ایمیل</label>
                    <input type="email" class="form-control py-3 border border-1 text-start" id="email" placeholder="LandTech@example.com" v-model="formData.email">
                </div>
                <div class="col-md-6">
                    <label for="storeField" class="form-label">حوزه فعالیت فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-1" id="storeField" v-model="formData.storeField" :class="{'is-invalid': errors.storeField}">
                    <div class="invalid-feedback" v-if="errors.storeField">{{ errors.storeField }}</div>
                </div>
            </div>

            <div class="row g-3 mt-1 px-4">
                <div class="col-12">
                    <label for="storeAddress" class="form-label">آدرس فروشگاه</label>
                    <input type="text" class="form-control py-3 border border-1" id="storeAddress" placeholder="آدرس" v-model="formData.storeAddress">
                </div>
            </div>

            <div class="row g-3 mt-3 px-4">
                <div class="col-12">
                    <label for="description" class="form-label">توضیحات *</label>
                    <textarea class="form-control border border-1" id="description" rows="3" v-model="formData.description" :class="{'is-invalid': errors.description}"></textarea>
                    <div class="invalid-feedback" v-if="errors.description">{{ errors.description }}</div>
                </div>
            </div>

            <div class="mt-4 mb-4 px-4">
                <button type="submit" class="btn btn-primary py-2 d-block w-100" :disabled="isSubmitting">
                    {{ isSubmitting ? 'در حال ارسال...' : 'ثبت درخواست' }}
                </button>
            </div>
        </form>
    </div>
    </div>
   
</div>

</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
const auth = useAuthStore();

defineProps({
  data: Object,
});

const config = useRuntimeConfig();
const router = useRouter();
const isSubmitting = ref(false);

// Alert states
const showAlert = ref(false);
const alertMessage = ref('');
const alertType = ref(''); // 'success' or 'danger'

// Computed properties for alert styling
const alertClass = computed(() => ({
    'alert-success': alertType.value === 'success',
    'alert-danger': alertType.value === 'danger',
    'd-flex justify-content-between align-items-center': true
}));

const alertIcon = computed(() => 
    alertType.value === 'success' ? 'check-circle' : 'times-circle'
);

const alertIconColor = computed(() => 
    alertType.value === 'success' ? '#28a745' : '#dc3545'
);

const showAlertMessage = (message, type) => {
    alertMessage.value = message;
    alertType.value = type;
    showAlert.value = true;
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        closeAlert();
    }, 5000);
};

const closeAlert = () => {
    showAlert.value = false;
  
};

const formData = ref({
  storeName: '',
  agentName: '',
  agentPosition: '',
  contactNumber: '',
  email: '',
  storeField: '',
  storeAddress: '',
  description: ''
});

const errors = ref({
  storeName: '',
  agentName: '',
  agentPosition: '',
  contactNumber: '',
  storeField: '',
  description: ''
});

const validateForm = () => {
  let isValid = true;
  errors.value = {
    storeName: '',
    agentName: '',
    agentPosition: '',
    contactNumber: '',
    storeField: '',
    description: ''
  };

  if (!formData.value.storeName) {
    errors.value.storeName = 'نام فروشگاه الزامی است';
    isValid = false;
  }

  if (!formData.value.agentName) {
    errors.value.agentName = 'نام نماینده فروشگاه الزامی است';
    isValid = false;
  }

  if (!formData.value.agentPosition) {
    errors.value.agentPosition = 'سمت نماینده فروشگاه الزامی است';
    isValid = false;
  }

  // Phone number validation
  const phoneRegex = /^09[0-9]{9}$/;
  if (!formData.value.contactNumber) {
    errors.value.contactNumber = 'شماره تماس نماینده فروشگاه الزامی است';
    isValid = false;
  } else if (!phoneRegex.test(formData.value.contactNumber)) {
    errors.value.contactNumber = 'شماره تماس باید با 09 شروع شده و 11 رقم باشد';
    isValid = false;
  }

  if (!formData.value.storeField) {
    errors.value.storeField = 'حوزه فعالیت فروشگاه الزامی است';
    isValid = false;
  }

  if (!formData.value.description) {
    errors.value.description = 'توضیحات الزامی است';
    isValid = false;
  }

  return isValid;
};

// Add phone number input handler
const handlePhoneInput = (event) => {
  // Remove any non-digit characters
  let value = event.target.value.replace(/\D/g, '');
  
  // Limit to 11 digits
  if (value.length > 11) {
    value = value.slice(0, 11);
  }
  
  // Update the input value
  formData.value.contactNumber = value;
};

const submitForm = async () => {
  try {
    isSubmitting.value = true;
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    const response = await useFetch('/vendors/createRequest', {
      method: 'POST',
      baseURL: config.public.apiBaseUrl,
      headers: { 'Authorization': 'Bearer ' + auth.getToken() },
      body: JSON.stringify(formData.value)
    });

    if (response.data.value.status === 'success') {
      showAlertMessage('درخواست شما با موفقیت ثبت شد. کارشناسان ما بعد از بررسی با شما تماس خواهند گرفت.', 'success');
    } else {
      showAlertMessage(response.data.value.message || 'خطا در ارسال اطلاعات', 'danger');
    }

  } catch (error) {
    console.error('Error submitting form:', error);
    if (error.message.includes('ECONNREFUSED')) {
      showAlertMessage('خطا در اتصال به سرور. لطفا اتصال اینترنت خود را بررسی کنید', 'danger');
    } else {
      showAlertMessage(error.message || 'خطا در ارسال اطلاعات. لطفا دوباره تلاش کنید', 'danger');
    }
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.invalid-feedback {
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.is-invalid {
  border-color: #dc3545 !important;
}

.alert {
    position: fixed;
    top: 100px;
    left: 20px;
    min-width: 300px;
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.btn-close {
    padding: 0.5rem;
    margin-left: 1rem;
}
</style>
