<template>
  <!-- Modal -->
  <div id="addressModal" aria-hidden="true" aria-labelledby="addressModalLabel" class="modal fade"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="addressModalLabel" class="modal-title fw-bold">افزودن آدرس محل سکونت</h6>
          <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="modal" name="times-circle" size="30"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="province_id" class="mx-2 mb-1 fw-bold">استان</label>
                <form-dropdown size="sm" v-model="data.form.province_id" :items="data.provinces" label="استان"/>
              </div>
            </div>
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="city_id" class="mx-2 mb-1 fw-bold">شهر</label>
                <form-dropdown size="sm" v-model="data.form.city_id" :items="data.provinces" label="شهر"/>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <div class="form-group">
                <label for="postal_code" class="mx-2 mb-1 fw-bold">کد پستی</label>
                <form-input size="sm" id="postal_code" v-model="data.form.postal_code" placeholder="کد پستی خود را به صورت دقیق وارد کنید."/>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <div class="form-group">
                <label for="address" class="mx-2 mb-1 fw-bold">آدرس</label>
                <form-input size="sm" id="address" v-model="data.form.address" placeholder="آدرس خود را به صورت دقیق وارد کنید."/>
              </div>
            </div>
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="plack" class="mx-2 mb-1 fw-bold">پلاک</label>
                <form-input size="sm" id="plack" v-model="data.form.plack" placeholder=""/>
              </div>
            </div>
            <div class="col-sm-6 my-2">
              <div class="form-group">
                <label for="vahed" class="mx-2 mb-1 fw-bold">واحد</label>
                <form-input size="sm" id="vahed" v-model="data.form.vahed" placeholder=""/>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-14">افزودن</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

import {useProvincesStore} from "~/stores/provinces";

const provinces = new useProvincesStore()

const data = reactive({
  provinces: provinces.provinces,
  form: {
    province_id: '',
    city_id: '',
    postal_code: '',
    address: '',
    plack: '',
    vahed: ''
  }
})
</script>
