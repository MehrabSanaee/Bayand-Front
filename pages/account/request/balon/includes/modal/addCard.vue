  <template>
  <div id="addCardModal" v-if="showModal" aria-hidden="true" aria-labelledby="addCardModalLabel" class="modal fade show" tabindex="1" style="display: block;">
    <div class="modal-dialog modal-dialog-centered modal-md" style="z-index: 9999;">
      <div class="modal-content border-0 shadow-sm">
        <div class="d-flex justify-content-between align-items-center mx-2 py-4">
          <h5 id="addCardModalLabel" class="modal-title mx-2">افزودن کارت جدید</h5>
          <font-icon aria-label="بستن" class="mx-2" color="#837AD6" @click="closeModal" name="times-circle" size="35" type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-12">
                  <div
                      class="alert alert-warning border-0 d-flex align-items-start justify-content-center p-4"
                      role="alert">
                    <font-icon color="#664d03" name="info-circle" size="25" type="regular" />
                    <span class="px-3 font-size-14" style="text-align: justify;">
                      لطفاً قبل از افزودن کارت، به نکات زیر توجه فرمایید:
                      <br><br>
                      <ul class="font-size-13" style="padding: 0;">
                      
                          <li>از کارت بانکی خودتان استفاده کنید.</li>
                        <li>کارتی که برای پرداخت انتخاب می کنید، باید با کد ملی و شماره تماسی که در هنگام ثبت نام در بایند وارد کرده اید، هماهنگ باشد.</li>
                      </ul>
                    </span>
                  </div>
                </div>
            <div class="col-sm-12 my-2">
              <div v-if="bankName" class="mt-2 text-primary">
                {{ bankName }}
              </div>
              <div class="input-group">
                <input 
                  type="text" 
                  dir="ltr"
                  class="form-control cardInput" 
                  v-model="cardNumber"
                  placeholder="شماره کارت را وارد کنید"
                  maxlength="19"
                  @input="formatCardNumber"
                >
              </div>
              
            </div>
            <div class="col-sm-12 my-2">
              <button 
                class="btn btn-primary btn-lg d-block w-100 font-size-14"
                @click="addCard"
                :disabled="!isValidCardNumber"
              >
                ثبت کارت
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAuthStore } from '~/stores/auth';

const props = defineProps({
  showModal: Boolean
});

const emit = defineEmits(['close-modal', 'card-added']);

const config = useRuntimeConfig();
const auth = useAuthStore();
const cardNumber = ref('');
const bankName = ref('');

const bankCodes = {
  '603799': 'بانک ملی ایران',
  '589210': 'بانک سپه',
  '627648': 'بانک توسعه صادرات',
  '207177': 'بانک توسعه صادرات',
  '627961': 'بانک صنعت و معدن',
  '603770': 'بانک کشاورزی',
  '639217': 'بانک کشاورزی',
  '628023': 'بانک مسکن',
  '627760': 'پست بانک ایران',
  '502908': 'بانک توسعه تعاون',
  '627412': 'بانک اقتصاد نوین',
  '622108': 'بانک پارسیان',
  '639194': 'بانک پارسیان',
  '627884': 'بانک پارسیان',
  '639347': 'بانک پاسارگاد',
  '502229': 'بانک پاسارگاد',
  '627488': 'بانک کارآفرین',
  '502910': 'بانک کارآفرین',
  '621986': 'بانک سامان',
  '639346': 'بانک سینا',
  '639607': 'بانک سرمایه',
  '636214': 'بانک تات',
  '502806': 'بانک شهر',
  '504706': 'بانک شهر',
  '502938': 'بانک دی',
  '603769': 'بانک صادرات',
  '610433': 'بانک ملت',
  '991975': 'بانک ملت',
  '627353': 'بانک تجارت',
  '589463': 'بانک رفاه',
  '627381': 'بانک انصار',
  '505785': 'بانک ایران زمین',
  '636795': 'بانک مرکزی',
  '636949': 'بانک حکمت ایرانیان',
  '505416': 'بانک گردشگری',
  '606373': 'بانک قرض الحسنه ایران',
  '628157': 'موسسه اعتباری توسعه',
  '505801': 'موسسه مالی اعتباری کوثر',
  '639370': 'موسسه مالی اعتباری مهر',
  '639599': 'بانک قوامین'
};

const isValidCardNumber = computed(() => {
  // Remove any non-digit characters
  const cleanNumber = cardNumber.value.replace(/\D/g, '');
  // Check if it's 16 digits
  return cleanNumber.length === 16;
});

const formatCardNumber = () => {
  // Remove any non-digit characters
  let cleanNumber = cardNumber.value.replace(/\D/g, '');
  
  // Format the number with spaces every 4 digits
  let formattedNumber = '';
  for (let i = 0; i < cleanNumber.length; i++) {
    if (i > 0 && i % 4 === 0) {
      formattedNumber += ' ';
    }
    formattedNumber += cleanNumber[i];
  }
  
  cardNumber.value = formattedNumber;

  // Check bank name when first 6 digits are entered
  if (cleanNumber.length >= 6) {
    const firstSixDigits = cleanNumber.substring(0, 6);
    bankName.value = bankCodes[firstSixDigits] || '';
  } else {
    bankName.value = '';
  }
};

const closeModal = () => {
  emit('close-modal');
};

const addCard = async () => {
  if (!isValidCardNumber.value) return;

  try {
    const { data } = await useFetch('/user/cards/add', {
      method: 'POST',
      body: {
        card_number: cardNumber.value.replace(/\s/g, ''),
        bank_name: bankName.value
      },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      }
    });
    
    if (data.value && data.value.status === 'success') {
      emit('card-added');
      closeModal();
    }
  } catch (error) {
    console.error('Error adding card:', error);
  }
};
</script> 

<style>
.cardInput::placeholder{
  text-align: right;
}
</style>