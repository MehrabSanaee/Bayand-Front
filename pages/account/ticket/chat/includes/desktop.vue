<template>
  <div class="container">
    <!-- عنوان صفحه -->
    <div class="row mb-3">
      <div class="col-12 d-flex justify-content-between align-items-center">
        <h5 class="fw-bold">طرح مهربانی ملت</h5>
        <div class="d-flex align-items-center justify-content-center">
          <nuxt-link to="/account/ticket" class="text-primary fs-6"
            >بازگشت به تیکت‌ها</nuxt-link
          >
          <i></i>
        </div>
      </div>
    </div>

    <div class="border rounded p-3">
      <!-- باکس دور پیام‌های گفتگو -->
      <div class="row mb-3">
        <div class="col-12">
          <!-- پیام اول -->
          <div class="d-flex justify-content-center mb-3">
            <div class="bg-light p-3 mx-4 rounded" style="width: 100%">
              <strong>امید هاشمی نژاد</strong>
              <p class="my-3">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
                استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد
                نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
              </p>
              <small class="text-muted">1401/01/01 ساعت 11:00</small>
            </div>
          </div>

          <!-- پیام دوم -->
          <div class="d-flex justify-content-center mb-1">
            <div
              class="p-3 mx-4 rounded"
              style="width: 100%; background-color: #e3e6ff"
            >
              <strong>امین کمالی</strong>
              <p class="my-3">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
                استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد
                نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
              </p>
              <small class="text-muted">1401/01/01 ساعت 11:00</small>
            </div>
          </div>
        </div>
      </div>

      <!-- بخش ارسال پیام -->
      <div class="row mt-4">
        <div class="col-12">
          <div class="d-flex justify-content-center mx-4">
            <textarea
              class="form-control mb-3"
              placeholder="متن پیام خود را بنویسید..."
              rows="4"
            ></textarea>
          </div>
          <div class="d-flex justify-content-between align-items-center mx-4">
            <button class="btn btn-primary btn-lg rounded d-block w-25">ارسال</button>
            <div>
              <button class="btn btn-link">
                <i></i>
                <span class="small">ارسال فایل‌های ضمیمه</span>
              </button>
              <div class="alert alert-info border-0 shadow-sm  d-flex align-items-center p-1"
                     role="alert">
                  <font-icon color="#03A9F4" class="" name="info-circle" size="20" type="regular"/>
                  <span class="px-2 font-size-14">محدودیت حجم ارسال : 5 مگابایت</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>

<script setup>
defineProps({
  data: Object,
});

const router = useRouter();
</script>
