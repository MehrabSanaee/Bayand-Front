<template>
  <div class="container my-5 p-1">
    <!-- Header -->
    <div
        class="alert alert-info border-0 shadow-sm d-flex align-items-start justify-content-center p-4"
        role="alert"
    >
      <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
      <span class="px-3 font-size-14"
      >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span
      >
    </div>
    <!-- Main Content -->
    <div class="row">
      <!-- Ticket Submission Section -->
      <div class="col-md-5">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <button
              type="button"
              class="btn bg-warning-subtle py-3"
              style="width: 48%"
          >
            <font-icon color="#CC9A06" name="video-play" size="25" type="regular" />

            آموزش دریافت وام ۱
          </button>
          <button
              type="button"
              class="btn bg-warning-subtle py-3"
              style="width: 48%"
          >
            <font-icon color="#CC9A06" name="video-play" size="25" type="regular" />

            آموزش دریافت وام ۲
          </button>
        </div>
        <!-- عنوان -->
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h4 class="fw-bold">افزودن تیکت جدید</h4>
          <nuxt-link to="/account/ticket" class="text-primary fs-6"
          >بازگشت به تیکت ها</nuxt-link
          >
        </div>

        <!-- فرم -->
        <form>
          <!-- انتخاب دپارتمان -->
          <div class="mb-3">
            <label for="department" class="form-label fw-bold"
            >انتخاب دپارتمان</label
            >
            <select
                class="form-select py-2 border border-2"
                id="department"
                required
            >
              <option selected disabled>
                دپارتمان مورد نظر را انتخاب کنید.
              </option>
              <option value="1">دپارتمان ۱</option>
              <option value="2">دپارتمان ۲</option>
              <option value="3">دپارتمان ۳</option>
            </select>
          </div>

          <!-- موضوع پیام -->

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label for="subject" class="form-label fw-bold">موضوع پیام</label>
              <input
                  type="text"
                  class="form-control py-2 border border-2"
                  id="subject"
                  placeholder="موضوع خود را بنویسید."
                  required
              />
            </div>
            <div class="col-md-6">
              <label for="priority" class="form-label fw-bold"
              >درجه اهمیت</label
              >
              <select
                  class="form-select py-2 border border-2"
                  id="priority"
                  required
              >
                <option selected disabled>درجه اهمیت را انتخاب کنید.</option>
                <option value="low">کم</option>
                <option value="medium">متوسط</option>
                <option value="high">زیاد</option>
              </select>
            </div>
          </div>
          <!-- توضیحات -->
          <div class="mb-3">
            <label for="description" class="form-label fw-bold">توضیحات</label>
            <textarea
                class="form-control py-2 border border-2"
                id="description"
                rows="4"
                placeholder="متن پیام خود را بنویسید."
                required
            ></textarea>
          </div>

          <!-- آپلود فایل -->
          <div class="d-flex align-items-center justify-content-between mb-3">
            <label for="file-upload" class="form-label"
            >ارسال فایل‌های ضمیمه</label
            >
            <input
                type="file"
                id="file-upload"
                class="form-control-file d-none"
            />
            <div
                class="alert alert-info border-0 shadow-sm d-flex align-items-center p-1"
                role="alert"
            >
              <font-icon
                  color="#03A9F4"
                  class=""
                  name="info-circle"
                  size="20"
                  type="regular"
              />
              <span class="px-2 font-size-14"
              >محدودیت حجم ارسال : 5 مگابایت</span
              >
            </div>
          </div>

          <!-- دکمه ارسال -->
          <button type="submit" class="btn btn-primary d-block w-100 py-2">
            ارسال
          </button>
        </form>
      </div>

      <!-- FAQ Section -->
      <div class="col-md-7">
        <div class="card border border-2 border-primary">
          <div
              class="card-header py-3 d-flex align-items-center justify-content-between"
          >
            <h4 class="fw-bold">پرسش های متداول</h4>
            <div class="w-50">
              <div class="input-group border border-2 border-light rounded mb-3">
                <input
                    type="search"
                    class="form-control bg-white border-0 py-3"
                    style="border-radius: 0 .5rem .5rem 0"
                    placeholder="عبارت مورد نظر را بنویسید."
                />
                <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    <font-icon
                        color="#222"
                        class=""
                        name="search"
                        size="20"
                        type="regular"
                    />
                  </span>
              </div>
            </div>
          </div>
          <div class="card-body">
            <faq name="faq">
              <faq-item accordion="faq" title="چگونه وام بگیریم؟" :visible="true">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ.
              </faq-item>
            </faq>
          </div>
        </div>
        <footer class="mt-5 p-3 rounded d-flex align-items-center justify-content-center" style="background: rgb(215 211 241);">
          <div class="d-flex align-items-center justify-content-center gap-3">
            <p>landtech@gmail.com | </p>
            <p>021-1234567 | </p>
            <p>
              تهران - خیابان تهران - کوچه تهران - پلاک 5 |
            </p>
            <p>landtech</p>
          </div>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import ProgressBar from "~/components/progressBar.vue";

defineProps({
  data: Object,
});

const router = useRouter();
</script>
