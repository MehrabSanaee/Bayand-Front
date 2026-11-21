<template>
  <!-- Modal -->
  <div id="fileUploadModal" v-if="showModal" @close="showModal = false" aria-hidden="true"
       aria-labelledby="fileUploadModalLabel"
       class="modal fade show"
       style="display: block;background: rgba(0, 0, 0, 0.1);"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 v-if="uploadData === 'checkFront'" id="fileUploadModalLabel" class="modal-title fw-bold"> بارگذاری تصویر
            تصویر روی چک</h6>
          <h6 v-if="uploadData === 'income_account_print'" id="fileUploadModalLabel" class="modal-title fw-bold"> بارگذاری تصویر
            فیش حقوقی</h6>
     
          <h6 v-if="uploadData === 'occupation_proof'" id="fileUploadModalLabel" class="modal-title fw-bold"> بارگذاری تصویر
            گواهی اشتغال به کار</h6>
          <h6 v-if="uploadData === 'income_cheque'" id="fileUploadModalLabel" class="modal-title fw-bold"> بارگذاری تصویر
            گردش حساب</h6>
          
          <h6 v-if="uploadData === 'ticket'" id="fileUploadModalLabel" class="modal-title fw-bold"> بارگذاری فایل ضمیمه</h6>
          <font-icon aria-label="Close" color="#837AD6" @click="closeModal" name="times-circle" size="30"
                     data-bs-dismiss="modal"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-8 m-auto">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="card">
                    <div class="card-body py-4 d-flex align-items-center justify-content-center"
                         style="cursor: pointer;" @click="selectFile">
                      <input type="file" name="image" id="imageInput" @change="prepareUpload" accept="image/*,.pdf" hidden>
                      <upload-loader v-if="isLoading" size="50" speed="2.5" color="#261b96"
                                     style="direction: ltr;"></upload-loader>
                      <div v-else-if="imagePreview">
                        <img v-if="isImage" :src="imagePreview" alt="Image Preview" style="max-width: 100%;"/>
                        <iframe v-else :src="imagePreview" style="width: 100%; height: 300px; border: none;"></iframe>
                      </div>
                      <font-icon v-else name="plus-circle" color="#837AD6" type="regular" size="25"/>

                    </div>
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-center my-1">
                  <span v-if="isLoading" class="font-size-12">در حال بارگذاری فایل لطفا صبور باشید</span>
                  <span v-else class="font-size-12">تصویر خود را انتخاب نمایید</span>
                </div>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-14" :disabled="isLoading || sendBtnDisabled"
                      @click="uploadFile(uploadData)">ارسال
              </button>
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

<script setup>
if (process.client) {
  // @ts-ignore
  import('ldrs').then(({ leapfrog }) => {
    leapfrog.register('upload-loader');
  });
}

defineProps({
  uploadData: String,
  showModal: Boolean,
  closeModal: Function,
});

const {$api} = useNuxtApp();

const isLoading = ref(false);
const uploadComplete = ref(false);

const selectFile = () => {
  const input = document.getElementById('imageInput');
  input.click();
}

const file = ref(null);
const sendBtnDisabled = ref(true);
const imagePreview = ref(null);
const isImage = ref(true);

const prepareUpload = (event) => {
  const target = event.target;
  if (target.files && target.files.length > 0) {
    file.value = target.files[0];
    isImage.value = file.value.type.startsWith('image/');
    imagePreview.value = URL.createObjectURL(file.value);
    sendBtnDisabled.value = false;
  }
}

const config = useRuntimeConfig();
const auth = useAuthStore();
const emit = defineEmits(['filePath']);
const uploadFile = async (fileType) => {
  const formData = new FormData();
  formData.append("image", file.value);
  formData.append("type", fileType);
  isLoading.value = true;
  try {
    const response = await useFetch("/balon/uploadFile", {
      method: "POST",
      body: formData,
      baseURL: config.public.apiBaseUrl,
      headers: {
        'Authorization': `Bearer ${auth.getToken()}`,
      }
    });
    if(response.data.value.status === 'success'){
      isLoading.value = false;
      console.log('upload file success and response:', response.data.value);
      emit('filePath', response.data.value.file);
    } else {
      isLoading.value = false;
      console.log("error:", response.data.value);
    }
    imagePreview.value = null;
    file.value = null;
    sendBtnDisabled.value = true;
  } catch (error) {
    console.error("Error uploading image:", error)
  }
}
</script>
