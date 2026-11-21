<template>
  <!-- Modal -->
  <div id="sanaModal" v-if="showModal" @close="showModal = false" aria-hidden="true" aria-labelledby="imageModalLabel" class="modal fade"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="imageModalLabel" class="modal-title fw-bold">ارسال تصویر فرم تکمیل ثبت نام ثنا</h6>
          <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="modal" name="times-circle" size="30"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-12 my-2">
              <div class="card">
                <div class="card-body py-4 d-flex align-items-center justify-content-center" @click="$refs.sanaFileInput.click()" style="cursor: pointer;">
                  <div v-if="sanaImageUrl" class="mt-2">
                    <img :src="sanaImageUrl" alt="Front Image" class="img-fluid">
                  </div>
                  <input type="file" @change="handleFileChange($event, 'sana')" accept="image/*" style="display: none;" ref="sanaFileInput">
                  <font-icon v-if="!sanaImageUrl" name="plus-circle" color="#837AD6" type="regular" size="25" />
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

const sanaImage = ref(null);
const sanaImageUrl = ref(null);
const showModal = ref(true);
const auth = useAuthStore();
const emit = defineEmits(['done']);

const handleFileChange = (event, type) => {
  const file = event.target.files[0];
  if (file) {
    if (type === 'sana') {
      sanaImage.value = file;
      sanaImageUrl.value = URL.createObjectURL(file);
    }
  }
};

const uploadImages = async () => {

  const formData = new FormData();
  if (sanaImage.value) {
    formData.append('sana', sanaImage.value);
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
      //body overflow to scroll
      document.body.style.overflow = 'auto';
    } else {
      console.log("error:", response.data.value.message);
    }

  } catch (error) {
    console.error("Error uploading image:", error)
  }
};


</script>
