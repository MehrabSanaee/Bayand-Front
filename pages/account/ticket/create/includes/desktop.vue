<template>
  <div class="container my-5 p-1">
    <!-- Header -->
    <div
        class="alert alert-info border-0 d-flex text-end align-items-start p-4"
        role="alert"
    >
      <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
      <span class="px-3 font-size-14"
      >متقاضی محترم لطفا ابتدا نسبت به مشاهده آموزش دریافت وام همچنین مطالعه پرسش های متداول اقدام نموده و در صورت نیاز نسبت به ثبت تیکت اقدام فرمایید</span
      >
    </div>
    <!-- Main Content -->
    <div class="row">
      <!-- Ticket Submission Section -->
      <div class="col-md-5">
        <div class="row mb-3">
          <div class="col-sm-6">
            <button
                type="button"
                class="btn bg-warning-subtle w-100 d-block"
            >
              <font-icon color="#CC9A06" name="video-play" size="25" type="regular" />

              آموزش دریافت وام ۱
            </button>
          </div>
          <div class="col-sm-6">
            <button
                type="button"
                class="btn bg-warning-subtle w-100 d-block"
            >
              <font-icon color="#CC9A06" name="video-play" size="25" type="regular" />

              آموزش دریافت وام ۲
            </button>
          </div>
        </div>
        <!-- عنوان -->
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h4 class="fw-bold">افزودن تیکت جدید</h4>
          <nuxt-link to="/account/ticket" class="text-primary fw-bold fs-6"
          >
            <font-icon name="angle-right-circle" type="regular" color="#3022BB" size="20"></font-icon>
            بازگشت به تیکت ها
          </nuxt-link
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
                class="form-select py-2 border border-1"
                id="department"
                required
                v-model="formData.department"
            >
              <option selected disabled value="0">
                دپارتمان مورد نظر را انتخاب کنید.
              </option>
              <option value="مالی">امور مالی</option>
              <option value="پشتیبانی">امور پشتیبانی</option>
              <option value="فنی">امور فنی</option>
            </select>
            <span class="invalid-feedback text-justify d-block" v-if="validationErrors.department">
                      <i class="fa fa-info-circle"></i>
                      {{ validationErrors.department }}
            </span>
          </div>

          <!-- موضوع پیام -->

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label for="subject" class="form-label fw-bold">موضوع پیام</label>
              <input
                  type="text"
                  class="form-control py-2 border border-1"
                  id="subject"
                  placeholder="موضوع خود را بنویسید."
                  required
                  v-model="formData.subject"
              />
              <span class="invalid-feedback text-justify d-block" v-if="validationErrors.subject">
                      <i class="fa fa-info-circle"></i>
                      {{ validationErrors.subject }}
            </span>
            </div>
            <div class="col-md-6">
              <label for="priority" class="form-label fw-bold"
              >درجه اهمیت</label
              >
              <select
                  class="form-select py-2 border border-1"
                  id="priority"
                  required
                  v-model="formData.priority"
              >
                <option selected disabled value="0">درجه اهمیت را انتخاب کنید.</option>
                <option value="3">کم</option>
                <option value="2">متوسط</option>
                <option value="1">زیاد</option>
              </select>
              <span class="invalid-feedback text-justify d-block" v-if="validationErrors.priority">
                      <i class="fa fa-info-circle"></i>
                      {{ validationErrors.priority }}
            </span>
            </div>
          </div>
          <!-- توضیحات -->
          <div class="mb-3">
            <label for="description" class="form-label fw-bold">توضیحات</label>
            <textarea
                class="form-control py-2 border border-1"
                id="description"
                rows="4"
                placeholder="متن پیام خود را بنویسید."
                v-model="formData.message"
                required
            ></textarea>
            <span class="invalid-feedback text-justify d-block" v-if="validationErrors.message">
                      <i class="fa fa-info-circle"></i>
                      {{ validationErrors.message }}
            </span>
          </div>

          <!-- آپلود فایل -->
          <div class="d-flex align-items-center justify-content-between mb-3">
            <font-icon color="#3022BB" name="paperclip" size="20" type="regular"></font-icon>

            <label @click="openModal('ticket')" for="file-upload" class="form-label">ارسال فایل‌های ضمیمه</label>
            <div class="uploadAlert alert alert-info border-0 d-flex align-items-center p-1" role="alert">
              <font-icon
                  color="#03A9F4"
                  class=""
                  name="info-circle"
                  size="20"
                  type="regular"
              />
              <span class="px-2 font-size-14">محدودیت حجم ارسال : 5 مگابایت</span>
            </div>

            <div class="uploadDone alert alert-success border-0 d-flex align-items-center d-none p-1" role="alert">
              <font-icon
                  color="rgb(0, 80, 33.2)"
                  class=""
                  name="check-circle"
                  size="20"
                  type="regular"
              />
              <span class="px-2 font-size-14">فایل با موفقیت آپلود شد</span>
            </div>
          </div>
          <file-uploader
              :showModal="showModal"
              :closeModal="closeModal"
              :uploadData="uploadModalData"
              @filePath="uploadDone"
          />


          <!-- دکمه ارسال -->
          <button type="button" @click="createTicket()" class="btn btn-primary d-block w-100 py-2">
            ارسال
          </button>
        </form>
      </div>

      <!-- FAQ Section -->
      <div class="col-md-7">
        <div class="card border border-1 border-primary">
          <div
              class="card-header py-3 d-flex align-items-center justify-content-between"
          >
            <h4 class="fw-bold">پرسش های متداول</h4>
            <div class="w-50">
              <div class="input-group border border-1 border-light rounded mb-3" >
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
              <faq-item :index="0" title="هر فرد می تواند درخواست چند اعتبار را داشته باشد؟" :visible="true">
                <p class="py-3">
                  در حال حاضر هر فرد می تواند فقط یک اعتبار دریافت نماید.

                </p>
              </faq-item>
              <faq-item :index="1" title="آیا اعتبار دریافتی را می‌توان برای خرید بیشتر از یک کالا یا در فروشگاه های متفاوت استفاده کرد؟" :visible="false">
                <p class="py-3">
                  شما می توانید اعتبار دریافتی خود را در فروشگاه های مختلف برای هر تعداد محصول یا خدمتی که نیاز دارید استفاده نمایید.
                </p>              </faq-item>
              <faq-item :index="2" title="باز پرداخت اقساط چند ماه می باشد؟" :visible="false">
                <p class="py-3">
                  اعتبار دریافتی را می توانید به صوت اقساط 12یا 18 ماهه باز پرداخت نماید.
                </p>              </faq-item>
              <faq-item :index="3" title="ضمانت مورد نیاز برای دریافت اعتبار چیست؟" :visible="false">
                <p class="py-3">
                  برای دریافت اعتبار نیاز به ضامن نبوده و تنها یک برگ چک صیادی کافی می باشد.
                </p>
              </faq-item>
              <faq-item :index="4" title="آیا دریافت اعتبار بدون چک صیادی و یا استفاده از چک صیادی دیگران امکان پذیر می باشد؟" :visible="false">
                <p class="py-3">
                  چک ضمانت جهت دریافت اعتبار می بایست به نام فرد درخواست کننده اعتبار باشد.
                </p>
              </faq-item>
            </faq>
          </div>
        </div>
        <footer class="mt-5 p-3 rounded d-flex align-items-center justify-content-center" style="background: rgb(215 211 241);">
          <div class="d-flex align-items-center justify-content-around gap-3">
            <p class="m-0 d-flex align-items-center px-3 font-size-12">
              <font-icon name="envelope" type="regular" size="25" class="align-middle ms-1" color="#837AD6"></font-icon>
              bayand.info@gmail.com
            </p>
            <p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">
              <font-icon name="phone" type="regular" size="25" class="align-middle ms-1" color="#837AD6"></font-icon>021-88442567 </p>
            <p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">
              <font-icon name="location-pin" type="regular" size="25" class="align-middle ms-1" color="#837AD6"></font-icon>
              خیابان شریعتی، خیابان مطهری، پلاک 15، واحد 8
            </p>
            <p class="m-0 d-flex align-items-center px-3 font-size-12 border-end border-2">
              <font-icon name="instagram" type="regular" size="25" class="align-middle ms-1" color="#837AD6"></font-icon>
              bayand.ir
            </p>
          </div>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>

import ProgressBar from "~/components/progressBar.vue";
import fileUploader from "~/pages/account/ticket/create/includes/modal/fileUpload.vue";

const router = useRouter();
const config = useRuntimeConfig();
const auth = useAuthStore();
const formData = reactive({
  department : 0,
  priority: 0,
  subject: null,
  message: null,
  attachment: null,
  file: null,
});

const validationErrors = reactive({
  department : '',
  priority: '',
  subject: '',
  message: '',
  attachment: '',
});

const createTicket = async () => {
  validationErrors.department = '';
  validationErrors.priority = '';
  validationErrors.subject = '';
  validationErrors.message = '';
  validationErrors.attachment = '';

  //Validation form
  let isValid = true;
  if (!formData.department || formData.department === 0) {
    validationErrors.department = 'لطفاً دپارتمان مورد نظر را انتخاب کنید.';
    isValid = false;
  }
  if (!formData.priority || formData.priority === 0) {
    validationErrors.priority = 'لطفاً درجه اهمیت را انتخاب کنید.';
    isValid = false;
  }
  if (!formData.subject) {
    validationErrors.subject = 'موضوع پیام نمی‌تواند خالی باشد.';
    isValid = false;
  }
  if (!formData.message) {
    validationErrors.message = 'توضیحات نمی‌تواند خالی باشد.';
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  try {
    const { data, status, error } = await useFetch('support/ticket/new', {
      method: 'POST',
      body: JSON.stringify({
        department: formData.department,
        priority: formData.priority,
        subject: formData.subject,
        message: formData.message,
        attachment: formData.file,
      }),
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });

    // Check for successful response
    if (data.value.status) {
      // Redirect to the /account/ticket
      router.push('/account/ticket');
    } else {

    }
  } catch (err) {
    console.log(err);
    // Handle any other errors (e.g., network issues)
  }
}

const uploadModalData = ref('');
const showModal = ref(false);
const openModal = (data) => {
  showModal.value = true;
  uploadModalData.value = data;
}

const closeModal = () => {
  showModal.value = false;
}

const uploadDone = (data) => {
  formData.file = data;
  closeModal();
  //Hide uploadAlert
  const alert = document.querySelector('.uploadAlert');
  alert.classList.add('d-none');

  //Show upload done alert
  const done = document.querySelector('.uploadDone');
  done.classList.remove('d-none');
}
</script>
