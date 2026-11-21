<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">
          <div class="card-body text-center">
            <div class="success-checkmark">
              <div class="check-icon">
                <font-icon name="check-circle" size="64" color="#28a745"/>
              </div>
            </div>
            <h4 class="mt-4 mb-3">پرداخت با موفقیت انجام شد</h4>
            <p class="text-muted mb-4">هزینه اعتبارسنجی با موفقیت پرداخت شد.</p>
            <div class="payment-details">
              <p><strong>شماره پیگیری:</strong> {{ refId || '-' }}</p>
              <p><strong>شماره کارت:</strong> {{ cardPan || '-' }}</p>
              <p><strong>مبلغ پرداختی:</strong> {{ fee ? fee + ' ریال' : '-' }}</p>
            </div>
            <button @click="continueProcess" class="btn btn-primary mt-4">
              ادامه فرآیند
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  refId: {
    type: String,
    default: ''
  },
  cardPan: {
    type: String,
    default: ''
  },
  fee: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['continue']);

const continueProcess = () => {
  emit('continue');
};
</script>

<style scoped>
.success-checkmark {
  margin: 0 auto;
  width: 80px;
  height: 80px;
  position: relative;
}

.payment-details {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.payment-details p {
  margin-bottom: 10px;
}
</style> 