<template>
  <!-- Modal -->
  <div id="imageModal" v-if="showModal" @close="showModal = false" aria-hidden="true" aria-labelledby="imageModalLabel" class="modal fade"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="imageModalLabel" class="modal-title fw-bold">ارسال تصویر رو و پشت کارت ملی</h6>
          <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="modal" name="times-circle" size="30"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-6">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="card">
                    <div  @click="$refs.frontFileInput.click()" style="cursor: pointer;" class="card-body py-4 d-flex align-items-center justify-content-center">
                      <div v-if="frontImageUrl" class="mt-2">
                        <img :src="frontImageUrl" alt="Front Image" class="img-fluid">
                      </div>
                      <input type="file" @change="handleFileChange($event, 'front')" accept="image/*" style="display: none;" ref="frontFileInput">
                      <font-icon v-if="!frontImageUrl" name="plus-circle" color="#837AD6" type="regular" size="25"/>
                    </div>
                  </div>

                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-center my-1">
                  <span class="font-size-10">تصویر روی کارت ملی به صورت کامل</span>
                </div>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="card">
                    <div @click="$refs.backFileInput.click()" style="cursor: pointer;" class="card-body py-4 d-flex align-items-center justify-content-center">
                      <div v-if="backImageUrl" class="mt-2">
                        <img :src="backImageUrl" alt="Back Image" class="img-fluid">
                      </div>
                      <input type="file" @change="handleFileChange($event, 'back')" accept="image/*" style="display: none;" ref="backFileInput">
                      <font-icon v-if="!backImageUrl" name="plus-circle" color="#837AD6" type="regular" size="25" />
                    </div>
                  </div>

                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-center my-1">
                  <span class="font-size-10">تصویر پشت کارت ملی به صورت کامل</span>
                </div>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-14" @click="uploadImages">ارسال</button>
            </div>
            <div class="col-sm-12 my-2">
              <div class="alert alert-warning border-0 d-flex align-items-start justify-content-center"
                   role="alert">
                <font-icon color="#F57C00" class="mt-1" name="info-circle" size="25" type="regular"/>
                <span class="px-3 font-size-14">تصاویر به صورت واضح و با کیفیت مطلوب ارسال شوند. حداکثر حجم عکس ها 5Mb باشد.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref } from 'vue';
import { useAuthStore } from '~/stores/auth';
import { useFetch } from '#app';

const frontImage = ref(null);
const backImage = ref(null);
const frontImageUrl = ref(null);
const backImageUrl = ref(null);
const showModal = ref(true);
const auth = useAuthStore();
const emit = defineEmits(['done']);

const handleFileChange = (event, type) => {
  const file = event.target.files[0];
  if (file) {
    if (type === 'front') {
      frontImage.value = file;
      frontImageUrl.value = URL.createObjectURL(file);
    } else if (type === 'back') {
      backImage.value = file;
      backImageUrl.value = URL.createObjectURL(file);
    }
  }
};

const validateFile = (file) => {
  const allowedFormats = ['image/jpeg', 'image/png', 'image/jpg'];
  if (!allowedFormats.includes(file.type)) {
    alert('فرمت فایل نامعتبر است! فقط فرمت‌های JPG، JPEG و PNG مجاز هستند');
    return false;
  }

  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    alert('حجم فایل نباید بیشتر از 5 مگابایت باشد');
    return false;
  }

  return true;
};

const uploadImages = async () => {
  if (!frontImage.value || !backImage.value) {
    alert('لطفاً هم تصویر روی کارت ملی و هم تصویر پشت کارت ملی را انتخاب کنید.');
    return;
  }

  if (!validateFile(frontImage.value) || !validateFile(backImage.value)) {
    return;
  }


  const formData = new FormData();
  if (frontImage.value) {
    formData.append('nationalDoc1', frontImage.value);
    // formData.append('type', 'nationalDoc1');
  }
  if (backImage.value) {
    formData.append('nationalDoc2', backImage.value);
    // formData.append('type', 'nationalDoc2');
  }
  const config = useRuntimeConfig();
  try {
    const response = await useFetch("/profile/storeDoc", {
      method: "POST",
      body: formData,
      baseURL: config.public.apiBaseUrl,
      headers: {
        'Authorization': `Bearer ${auth.getToken()}`,
      }
    });
    if(response.data.value.status === 'success'){
      showModal.value = false;
      emit('done', 'true');
      document.querySelector('.modal-backdrop').remove();
      document.body.style.overflow = 'auto';
    } else {
      console.log("error:", response.data.value.message);
    }

  } catch (error) {
    console.error("Error uploading image:", error)
  }
};


</script>
