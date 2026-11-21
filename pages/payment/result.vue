<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <!-- Success Message -->
        <div v-if="success" class="message-box _success">
          <i class="fa fa-check-circle" aria-hidden="true"></i>
          <h3 class="mt-3">پرداخت شما با موفقیت انجام شد</h3>
          <p>
            کد رهیگیری: {{ refId }}<br>
            مبلغ پرداختی: {{ $helper.getCurrency(paymentAmount) }} ریال<br>
          </p>
          <button
          
            class="btn btn-success mt-4"
            style="background-color: #28a745; border: none; padding: 10px 20px; border-radius: 5px; color: white; cursor: pointer;"
          >
            ادامه ({{ countdown }})
          </button>
        </div>

        <!-- Error Message -->
        <div v-else class="message-box _success _failed">
          <i class="fa fa-times-circle" aria-hidden="true"></i>
          <h2>پرداخت ناموفق</h2>
          <p>{{ errorMessage }}</p>
          <button
            @click="goToDashboard"
            class="btn btn-danger mt-4"
            style="background-color: #dc3545; border: none; padding: 10px 20px; border-radius: 5px; color: white; cursor: pointer;"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

const route = useRoute()
const router = useRouter()

const success = ref(route.query.success === 'true')
const errorMessage = ref(route.query.message || 'An error occurred during payment. Please try again.')
const refId = ref(route.query.ref_id || '')
const paymentType = ref(route.query.payment_type || '')
const paymentAmount = ref(route.query.pay_amount || '')
const loanId = ref(route.query.loan_id || '')
const userId = ref(route.query.user_id || '')
const countdown = ref(5)

const startCountdown = () => {
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value === 0) {
      clearInterval(timer)
      if (paymentType.value === 'Validation Cost') {
        if(userId.value){
          router.push(`/account/request/balon?id=${userId.value}&complete=true`)
        }else{
          router.push(`/account/request/create?id=${loanId.value}&complete=true`)
        }
        
      } else if (paymentType.value === 'Infrastructure Cost') {
        router.push(`/account/request/balon?step=7`)
        
      }
       else {
        goToDashboard()
      }
    }
  }, 1000)
}

const goToDashboard = () => {
  router.push('/dashboard')
}

onMounted(() => {
  if (success.value) {
    startCountdown()
  }
})
</script>

<style scoped>
._failed {
  border-bottom: solid 4px red !important;
}

._failed i {
  color: red !important;
}

._success {
  box-shadow: 0 15px 25px #00000019;
  padding: 45px;
  width: 100%;
  text-align: center;
  margin: 40px auto;
  border-bottom: solid 4px #28a745;
}

._success i {
  font-size: 55px;
  color: #28a745;
}

._success h2 {
  margin-bottom: 12px;
  font-size: 40px;
  font-weight: 500;
  line-height: 1.2;
  margin-top: 10px;
}

._success p {
    margin-bottom: 20px;
    margin-top: 60px;
    font-size: 15px;
    color: #495057c2;
    font-weight: 500;
    line-height: 2;
}

.btn {
  transition: all 0.3s ease;
  font-weight: 500;
  font-size: 16px;
  min-width: 120px;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.mt-4 {
  margin-top: 1.5rem;
}

/* Add Font Awesome */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');

/* Container responsive styles */
.container {
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
  display: flex;
  align-items: center;
}

.row {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
}

.justify-content-center {
  justify-content: center;
}

.col-md-5 {
  width: 100%;
  padding: 0 15px;
}

@media (min-width: 768px) {
  .col-md-5 {
    flex: 0 0 41.666667%;
    max-width: 41.666667%;
  }
}
</style>
