<template>
  <div class="row d-flex align-items-center justify-content-center">
    <div class="col-12">
      <!-- Alert Message -->
      <div v-if="showAlert" class="alert" :class="alertClass" role="alert">
          <div class="d-flex align-items-center">
              <font-icon :name="alertIcon" size="24" :color="alertIconColor"></font-icon>
              <span class="me-2">{{ alertMessage }}</span>
          </div>
          <button type="button" class="btn-close" @click="closeAlert"></button>
      </div>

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
        <div class="form-header p-3" style="background-color: #e0e0ff;">
          <h5 class="mb-0 fw-bold">دریافت اعتبار سازمانی</h5>
        </div>
        <form @submit.prevent="submitForm">
          <div class="row g-3 mt-1 px-4">
            <div class="col-md-6">
              <label for="orgName" class="form-label">نام سازمان*</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="orgName"
                  v-model="formData.orgName"
                  :class="{'is-invalid': errors.orgName}"
              />
              <div class="invalid-feedback" v-if="errors.orgName">{{ errors.orgName }}</div>
            </div>
            <div class="col-md-6">
              <label for="agentName" class="form-label">نام نماینده سازمان*</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="agentName"
                  v-model="formData.agentName"
                  :class="{'is-invalid': errors.agentName}"
              />
              <div class="invalid-feedback" v-if="errors.agentName">{{ errors.agentName }}</div>
            </div>
          </div>

          <div class="row g-3 mt-1 px-4">
            <div class="col-md-6">
              <label for="agentPosition" class="form-label">سمت نماینده سازمان*</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="agentPosition"
                  v-model="formData.agentPosition"
                  :class="{'is-invalid': errors.agentPosition}"
              />
              <div class="invalid-feedback" v-if="errors.agentPosition">{{ errors.agentPosition }}</div>
            </div>
            <div class="col-md-6">
              <label for="agentContact" class="form-label">شماره تماس نماینده سازمان*</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="agentContact"
                  v-model="formData.agentContact"
                  :class="{'is-invalid': errors.agentContact}"
                  @input="handlePhoneInput"
                  maxlength="11"
                  placeholder="09123456789"
              />
              <div class="invalid-feedback" v-if="errors.agentContact">{{ errors.agentContact }}</div>
            </div>
          </div>

          <div class="row g-3 mt-1 px-4">
            <div class="col-md-6">
              <label for="email" class="form-label">ایمیل</label>
              <input
                  type="email"
                  class="form-control py-3 border border-1 text-center"
                  id="email"
                  placeholder="LandTech@example.com"
                  v-model="formData.email"
              />
            </div>
            <div class="col-md-6">
              <label for="orgContact" class="form-label">شماره تماس سازمان</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="orgContact"
                  v-model="formData.orgContact"
              />
            </div>
          </div>

          <div class="row g-3 mt-2 px-4">
            <div class="col-12">
              <label for="description" class="form-label">توضیحات*</label>
              <textarea 
                class="form-control py-3 border border-1" 
                id="description" 
                rows="3"
                v-model="formData.description"
                :class="{'is-invalid': errors.description}"
              ></textarea>
              <div class="invalid-feedback" v-if="errors.description">{{ errors.description }}</div>
            </div>
          </div>

          <div class="mt-3 mb-3 px-4">
            <button type="submit" class="btn btn-primary d-block py-2 w-100" :disabled="isSubmitting">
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
  orgName: '',
  agentName: '',
  agentPosition: '',
  agentContact: '',
  email: '',
  orgContact: '',
  description: ''
});

const errors = ref({
  orgName: '',
  agentName: '',
  agentPosition: '',
  agentContact: '',
  description: ''
});

const validateForm = () => {
  let isValid = true;
  errors.value = {
    orgName: '',
    agentName: '',
    agentPosition: '',
    agentContact: '',
    description: ''
  };

  if (!formData.value.orgName) {
    errors.value.orgName = 'نام سازمان الزامی است';
    isValid = false;
  }

  if (!formData.value.agentName) {
    errors.value.agentName = 'نام نماینده سازمان الزامی است';
    isValid = false;
  }

  if (!formData.value.agentPosition) {
    errors.value.agentPosition = 'سمت نماینده سازمان الزامی است';
    isValid = false;
  }

  // Phone number validation
  const phoneRegex = /^09[0-9]{9}$/;
  if (!formData.value.agentContact) {
    errors.value.agentContact = 'شماره تماس نماینده سازمان الزامی است';
    isValid = false;
  } else if (!phoneRegex.test(formData.value.agentContact)) {
    errors.value.agentContact = 'شماره تماس باید با 09 شروع شده و 11 رقم باشد';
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
  formData.value.agentContact = value;
};

const submitForm = async () => {
  try {
    isSubmitting.value = true;
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    const response = await useFetch('/vendors/creditRequest', {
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

