<template>
  <!-- Modal -->
  <div
      id="addressModal"
      aria-hidden="true"
      aria-labelledby="addressModalLabel"
      class="modal fade"
      tabindex="-1"
      v-if="showModal" @close="showModal = false"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="addressModalLabel" class="modal-title fw-bold">افزودن آدرس محل سکونت</h6>
          <font-icon
              aria-label="Close"
              color="#837AD6"
              data-bs-dismiss="modal"
              name="times-circle"
              size="30"
              type="regular"
          ></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="province_id" class="mx-2 mb-1 fw-bold">استان<span class="text-danger">*</span></label>
                <form-dropdown
                    size="sm"
                    v-model="data.form.province_id"
                    :items="data.provinces"
                    label="استان"
                />
              </div>
            </div>
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="city_id" class="mx-2 mb-1 fw-bold">شهر<span class="text-danger">*</span></label>
                <form-input
                    size="sm"
                    id="city"
                    v-model="data.form.city"
                    placeholder="نام شهر خود را وارد کنید"
                />
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <div class="form-group">
                <label for="postal_code" class="mx-2 mb-1 fw-bold">کد پستی<span class="text-danger">*</span></label>
                <form-input
                    size="sm"
                    id="postal_code"
                    v-model="data.form.postal_code"
                    placeholder="کد پستی خود را به صورت دقیق وارد کنید."
                    @input="validatePostalCode"
                />
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <div class="form-group">
                <label for="address" class="mx-2 mb-1 fw-bold">آدرس<span class="text-danger">*</span></label>
                <form-input
                    size="sm"
                    id="address"
                    v-model="data.form.address"
                    placeholder="آدرس خود را به صورت دقیق وارد کنید."
                />
              </div>
            </div>
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="plack" class="mx-2 mb-1 fw-bold">پلاک<span class="text-danger">*</span></label>
                <form-input
                    size="sm"
                    id="plack"
                    v-model="data.form.plack"
                    placeholder="1"
                    @input="validateNumberField('plack', $event)"
                />
              </div>
            </div>
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="vahed" class="mx-2 mb-1 fw-bold">واحد<span class="text-danger">*</span></label>
                <form-input
                    size="sm"
                    id="vahed"
                    v-model="data.form.vahed"
                    placeholder="1"
                    @input="validateNumberField('vahed', $event)"
                />
              </div>
            </div>
            <div class="col-sm-12" v-if="data.error === true">
              <span class="invalid-feedback text-justify d-block">
                      <i class="fa fa-info-circle"></i>
                      وارد کردن تمامی فیلد ها الزامی است
                    </span>
            </div>
            <div class="col-sm-12 my-2">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-14" @click="submitAddress()">
                افزودن
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useProvincesStore } from "~/stores/provinces";
import router from "#app/plugins/router.js";
const showModal = ref(true);
const provinces = new useProvincesStore();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const auth = useAuthStore();
const data = reactive({
  provinces: provinces.provinces,
  form: {
    province_id: "",
    city: "",
    postal_code: "",
    address: "",
    plack: "",
    vahed: "",
  },
  error: false
});

// متد برای اعتبارسنجی فیلد کد پستی
const validatePostalCode = (event) => {
  // حذف کاراکترهای غیرعددی و محدود کردن به 10 کاراکتر
  data.form.postal_code = event.target.value.replace(/\D/g, "").substring(0, 10);
};

// متد برای اعتبارسنجی سایر فیلدهای عددی
const validateNumberField = (field, event) => {
  // حذف کاراکترهای غیرعددی
  data.form[field] = event.target.value.replace(/\D/g, "").substring(0, 5);
};

const emit = defineEmits(['send']);

const submitAddress = async () => {
  //if all inputs are full
  if (data.form.province_id === '' || data.form.city === '' || data.form.postal_code === '' || data.form.address === '' || data.form.plack === '' || data.form.vahed === '') {
    data.error = true;
    return;
  }
  const address = await useFetch('/profile/storeAddress', {
    method: 'POST',
    body: data.form,
    baseURL: config.public.apiBaseUrl,
    headers: {
      Authorization: `Bearer ${auth.getToken()}`
    }
  });
  showModal.value = false;
  emit('send', 'true');
  document.querySelector('.modal-backdrop').remove();
};
</script>
