<template>
  <div class="container">
    <div class="mx-5">
        <!-- عنوان صفحه -->
    <div class="row mb-3">
      <div class="col-12 d-flex justify-content-end align-items-center">
        <div class="d-flex align-items-center justify-content-center">
          <nuxt-link to="/account" class="text-primary fs-6"
            >بازگشت به خانه</nuxt-link
          >
          <i></i>
        </div>
      </div>
    </div>

    <!-- Form Container -->
    <div class=" rounded" style="border: 3px solid #e3e6ff;">
        <div class="bg-info-subtle p-3">
            <h5 class="mb-0 fw-bold">ثبت فروشگاه</h5>
        </div>
        <form>
            <div class="row g-3 mt-1 px-4">
                <div class="col-md-3">
                    <label for="storeName" class="form-label">نام فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-2" id="storeName">
                </div>
                <div class="col-md-3">
                    <label for="agentName" class="form-label">نام نماینده فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-2" id="agentName">
                </div>
                <div class="col-md-3">
                    <label for="agentPosition" class="form-label">سمت نماینده فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-2" id="agentPosition">
                </div>
                <div class="col-md-3">
                    <label for="contactNumber" class="form-label">شماره تماس نماینده فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-2" id="contactNumber">
                </div>
            </div>

            <div class="row g-3 mt-1 px-4">
                <div class="col-md-6">
                    <label for="email" class="form-label">ایمیل</label>
                    <input type="email" class="form-control py-3 border border-2 text-center" id="email" placeholder="LandTech@example.com">
                </div>
                <div class="col-md-6">
                    <label for="storeField" class="form-label">حوزه فعالیت فروشگاه *</label>
                    <input type="text" class="form-control py-3 border border-2" id="storeField">
                </div>
            </div>

            <div class="row g-3 mt-1 px-4">
                <div class="col-12">
                    <label for="storeAddress" class="form-label">آدرس فروشگاه</label>
                    <input type="text" class="form-control py-3 border border-2" id="storeAddress" placeholder="آدرس">
                </div>
            </div>

            <div class="row g-3 mt-3 px-4">
                <div class="col-12">
                    <label for="description" class="form-label">توضیحات *</label>
                    <textarea class="form-control border border-2" id="description" rows="3"></textarea>
                </div>
            </div>

            <div class="mt-4 mb-4 px-4">
                <button type="submit" class="btn btn-primary py-2 d-block w-100">ثبت درخواست</button>
            </div>
        </form>
    </div>
    </div>
   
</div>

</template>

<script setup>

defineProps({
  data: Object,
});

const router = useRouter();

</script>
