<template>
  <div class="container">
    <!-- عنوان صفحه -->
    <div class="row mb-3">
      <div class="col-12 d-flex justify-content-between align-items-center">
        <h5 class="fw-bold">{{data.ticket.subject}}</h5>
        <div class="d-flex align-items-center justify-content-center">
          <nuxt-link to="/account/ticket" class="text-primary fs-6"
          >
            <font-icon color="#3022BB" name="angle-right-circle" size="20" type="regular"></font-icon>

            بازگشت به تیکت‌ها</nuxt-link
          >
          <i></i>
        </div>
      </div>
    </div>

    <!-- باکس دور پیام‌های گفتگو -->
    <div class="row mb-3">
      <div class="col-12">
        <!-- پیام اول -->
        <div  v-for="message in message.messages" class="d-flex justify-content-center mb-3">
          <div v-if="message.is_replay === 0" class="bg-light p-3 rounded" style="width: 100%">
            <strong>{{ data.user.fname }} {{data.user.lname}}</strong>
            <p class="my-3">
              {{message.message}}
            </p><div class="row">
            <div class="col-6 d-flex" style="align-items: center;">
              <font-icon  v-if="message.attachments_name" color="black" class="" name="file" size="20" type="regular"/>
              <a  v-if="message.attachments_name" style="direction: ltr; margin-bottom: 0; text-align: left; font-size: 12px;" class="text-muted">
                {{ message.attachments_name }}</a>
            </div>
            <div class="col-6 d-flex" style="align-items: center; justify-content: end;">
              <p style="margin-bottom: 0; text-align: left; font-size: 12px;" class="text-muted">{{convertToJalali(message.created_at)}}</p>
            </div>
          </div>
          </div>


          <div v-else class="bg-light p-3 rounded" style="width: 100%">
            <strong v-if="message.responding_user === null">کارشناس</strong>
            <strong v-else>{{ data.user.fname }} {{data.user.lname}}</strong>
            <p class="my-3">
              {{message.message}}
            </p><div class="row">
            <div class="col-6 d-flex" style="align-items: center;">
              <font-icon  v-if="message.attachments_name" color="black" class="" name="file" size="20" type="regular"/>
              <a  v-if="message.attachments_name" style="direction: ltr; margin-bottom: 0; text-align: left; font-size: 12px;" class="text-muted">
                {{ message.attachments_name }}</a>
            </div>
            <div class="col-6 d-flex" style="align-items: center; justify-content: end;">
              <p style="margin-bottom: 0; text-align: left; font-size: 12px;" class="text-muted">{{convertToJalali(message.created_at)}}</p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>

    <!-- بخش ارسال پیام -->
    <div class="row mt-4">
      <div class="col-12">
        <div class="d-flex justify-content-center">
            <textarea
                class="form-control mb-3"
                placeholder="متن پیام خود را بنویسید..."
                rows="4"
                v-model="formData.message"
            ></textarea>
        </div>
        <div class="row">
          <div class="col-sm-12">
            <button class="btn btn-link d-block text-center w-100">
              <font-icon color="#3022BB" name="paperclip" size="20" type="regular"></font-icon>

              <span class="small" @click="openModal">
                ارسال فایل‌های ضمیمه</span>
            </button>
          </div>
          <div class="col-sm-12">
            <div class="uploadAlert  alert alert-info border-0  d-flex align-items-center p-1"
                 role="alert">
              <font-icon color="#03A9F4" class="" name="info-circle" size="20" type="regular"/>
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
          <div class="col-sm-12">
            <button  @click="saveTicket" class="btn btn-primary d-block w-100 btn-lg rounded d-block w-25">ارسال</button>
          </div>
        </div>
      </div>
      <file-uploader
          :showModal="showModal"
          :closeModal="closeModal"
          :uploadData="uploadModalData"
          @filePath="uploadDone"
      />

    </div>
  </div>
</template>

<style scoped>

</style>

<script setup>
import fileUploader from "~/pages/account/ticket/create/includes/modal/fileUpload.vue";

import {ref} from "vue";
import moment from "moment-jalaali";

defineProps({
  data: Object,
});

const route = useRoute();
const ticketId = ref(route.query.id);
const config = useRuntimeConfig();
const auth = useAuthStore();
const token = auth.getToken();
const { data } = await useFetch(`/support/tickets/chat/${ticketId.value}`, {
  baseURL: config.public.apiBaseUrl,
  headers: { 'Authorization': `Bearer ${token}` }
})
const convertToJalali = (timestamp) => {
  return moment(timestamp).format('jYYYY/jMM/jDD ساعت HH:mm');
}


const formData = reactive({
  message : null,
  attachments : null
});

const response = ref();
const saveTicket = async () => {
  try {
    response.value = await useFetch('/support/tickets/chat/new', {
      method: 'POST',
      body: JSON.stringify({
        ticket_id: ticketId.value,
        message: formData.message,
        attachments: formData.attachments
      }),
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });

    //Check for successful response
    if (response.value.status) {
      fetchMessages();
    }
  } catch (err) {
    console.log(err);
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
  formData.attachments = data;
  closeModal();
  //Hide uploadAlert
  const alert = document.querySelector('.uploadAlert');
  alert.classList.add('d-none');

  //Show upload done alert
  const done = document.querySelector('.uploadDone');
  done.classList.remove('d-none');
}

const message = ref([]);
const fetchMessages = async () => {
  try {
    const response = await fetch(`${config.public.apiBaseUrl}/support/tickets/chat/${ticketId.value}`, {
      headers: { 'Authorization': 'Bearer ' + auth.getToken() },
    });
    message.value = await response.json();
    formData.message = null;
    formData.attachments = null;
    //Hide uploadAlert
    const alert = document.querySelector('.uploadAlert');
    alert.classList.remove('d-none');

    //Show upload done alert
    const done = document.querySelector('.uploadDone');
    done.classList.add('d-none');
  } catch (error) {
    console.error('There was an error fetching the vendors!', error);
  }
};

fetchMessages();


</script>
