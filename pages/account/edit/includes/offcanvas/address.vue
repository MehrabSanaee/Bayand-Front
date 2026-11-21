<template>
  <!-- Modal -->
  <div id="addressModal" aria-labelledby="addressModalLabel" class="offcanvas offcanvas-item offcanvas-bottom" style="width: 100% !important;"
       tabindex="-1">
    <div class="offcanvas-header border-0 d-flex align-items-center justify-content-between">
      <h6 id="addressModalLabel" class="offcanvas-title fw-bold">افزودن آدرس محل سکونت</h6>
      <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="offcanvas" name="times-circle" size="30"
                 type="regular"></font-icon>
    </div>
    <div class="offcanvas-body">
      <div class="row mx-2 my-3">
        <div class="col-sm-6 my-2">
          <div class="form-group">
            <label for="province_id" class="mx-2 mb-1 fw-bold">استان</label>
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
            <label for="city_id" class="mx-2 mb-1 fw-bold">شهر</label>
            <form-dropdown
                size="sm"
                v-model="data.form.city_id"
                :items="data.provinces"
                label="شهر"
            />
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="form-group">
            <label for="postal_code" class="mx-2 mb-1 fw-bold">کد پستی</label>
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
            <label for="address" class="mx-2 mb-1 fw-bold">آدرس</label>
            <form-description
                size="sm"
                id="address"
                v-model="data.form.address"
                placeholder="آدرس خود را به صورت دقیق وارد کنید."
            />
          </div>
        </div>
        <div class="col-sm-6 my-2">
          <div class="form-group">
            <label for="plack" class="mx-2 mb-1 fw-bold">پلاک</label>
            <form-input
                size="sm"
                id="plack"
                v-model="data.form.plack"
                placeholder=""
                @input="validateNumberField('plack', $event)"
            />
          </div>
        </div>
        <div class="col-sm-6 my-2">
          <div class="form-group">
            <label for="vahed" class="mx-2 mb-1 fw-bold">واحد</label>
            <form-input
                size="sm"
                id="vahed"
                v-model="data.form.vahed"
                placeholder=""
                @input="validateNumberField('vahed', $event)"
            />
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <button class="btn btn-primary btn-lg d-block w-100 font-size-14">
            افزودن
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { useProvincesStore } from "~/stores/provinces";

const provinces = new useProvincesStore();

const data = reactive({
  provinces: provinces.provinces,
  form: {
    province_id: "",
    city_id: "",
    postal_code: "",
    address: "",
    plack: "",
    vahed: "",
  },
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
</script>

<style scoped>

</style>
