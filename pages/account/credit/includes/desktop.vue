<template>
  <div class="row d-flex align-items-center justify-content-center">
    <div class="col-8">
      <!-- Form Container -->
      <div class=" rounded" style="border: 3px solid #e3e6ff;">
        <div class="form-header p-3" style="background-color: #e0e0ff;">
          <h5 class="mb-0 fw-bold">دریافت اعتبار سازمانی</h5>
        </div>
        <form>
          <div class="row g-3 mt-1 px-4">
            <div class="col-md-6">
              <label for="orgName" class="form-label">نام سازمان*</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="orgName"
              />
            </div>
            <div class="col-md-6">
              <label for="agentName" class="form-label">نام نماینده سازمان*</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="agentName"
              />
            </div>
          </div>

          <div class="row g-3 mt-1 px-4">
            <div class="col-md-6">
              <label for="agentPosition" class="form-label"
              >سمت نماینده سازمان*</label
              >
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="agentPosition"
              />
            </div>
            <div class="col-md-6">
              <label for="agentContact" class="form-label"
              >شماره تماس نماینده سازمان*</label
              >
              <input
                  type="text"
                  class="form-control py-3 border border-1"
                  id="agentContact"
              />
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
              />
            </div>
            <div class="col-md-6">
              <label for="orgContact" class="form-label">شماره تماس سازمان</label>
              <input
                  type="text"
                  class="form-control py-3 border border-1"
              />
            </div>
          </div>

          <div class="row g-3 mt-2 px-4">
            <div class="col-12">
              <label for="description" class="form-label">توضیحات*</label>
              <textarea class="form-control py-3 border border-1" id="description" rows="3"></textarea>
            </div>
          </div>

          <div class="mt-3 mb-3 px-4">
            <button type="submit" class="btn btn-primary d-block py-2 w-100">ثبت درخواست</button>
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

