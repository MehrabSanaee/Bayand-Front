<template>
  <div class="row">
    <div class="col-12 px-4">
      <nuxt-link to="/account" class="text-primary font-size-16 fw-bold"
      >
        <font-icon name="angle-right-circle" color="#3022BB" size="25" type="regular"></font-icon>
        بازگشت به خانه
      </nuxt-link
      >
    </div>
    <div class="col-12">
      <form>
        <div class="row g-3 mt-1 px-4">
          <div class="col-md-3">
            <label for="storeName" class="form-label">نام فروشگاه *</label>
            <input type="text" class="form-control py-3 border border-1" id="storeName">
          </div>
          <div class="col-md-3">
            <label for="agentName" class="form-label">نام نماینده فروشگاه *</label>
            <input type="text" class="form-control py-3 border border-1" id="agentName">
          </div>
          <div class="col-md-3">
            <label for="agentPosition" class="form-label">سمت نماینده فروشگاه *</label>
            <input type="text" class="form-control py-3 border border-1" id="agentPosition">
          </div>
          <div class="col-md-3">
            <label for="contactNumber" class="form-label">شماره تماس نماینده فروشگاه *</label>
            <input type="text" class="form-control py-3 border border-1" id="contactNumber">
          </div>
        </div>

        <div class="row g-3 mt-1 px-4">
          <div class="col-md-6">
            <label for="email" class="form-label">ایمیل</label>
            <input type="email" class="form-control py-3 border border-1 text-center" id="email" placeholder="LandTech@example.com">
          </div>
          <div class="col-md-6">
            <label for="storeField" class="form-label">حوزه فعالیت فروشگاه *</label>
            <input type="text" class="form-control py-3 border border-1" id="storeField">
          </div>
        </div>

        <div class="row g-3 mt-1 px-4">
          <div class="col-12">
            <label for="storeAddress" class="form-label">آدرس فروشگاه</label>
            <input type="text" class="form-control py-3 border border-1" id="storeAddress" placeholder="آدرس">
          </div>
        </div>

        <div class="row g-3 mt-3 px-4">
          <div class="col-12">
            <label for="description" class="form-label">توضیحات *</label>
            <textarea class="form-control border border-1" id="description" rows="3"></textarea>
          </div>
        </div>

        <div class="mt-4 mb-4 px-4">
          <button type="submit" class="btn btn-primary py-2 d-block w-100">ثبت درخواست</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>

defineProps({
  data: Object,
});

const router = useRouter();

</script>
