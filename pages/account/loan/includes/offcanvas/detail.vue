<template>
  <div class="offcanvas offcanvas-bottom offcanvas-item fade" id="detail" tabindex="-1" aria-labelledby="detailLabel" style="width: 100% !important;">
    <div class="d-flex justify-content-between align-items-center mx-2 px-2 py-4">
      <h6 class="offcanvas-title mx-2" id="detailLabel">جزئیات تراکنش</h6>
      <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="offcanvas" name="times-circle" size="30"
                 type="regular"></font-icon>
    </div>
    <div class="offcanvas-body py-3">
      <div class="row my-3 mx-3 gap-3 d-flex align-items-center justify-content-center">
        <div class="col-12 my-1">
          <span class="mx-1">وام:</span>
          <span class="number-format mx-1 fw-bold">{{ item.name }}</span>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">شماره تراکنش</span>
          <span class="number-format mx-1 fw-bold">{{ item.code }}</span>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">مبلغ:</span>
          <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency(item.price) }} ریال</span>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">نوع تراکنش: </span>
          <span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">{{ item.type.title }}</span>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">وضعیت: </span>
          <template v-if="item.status.slug == 'success'">
            <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
          </template>
          <template v-if="item.status.slug == 'error'">
            <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
          </template>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">وام:</span>
          <span class="number-format mx-1 fw-bold">{{ item.name }}</span>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">شماره تراکنش</span>
          <span class="number-format mx-1 fw-bold">{{ item.code }}</span>
        </div>
        <div class="col-12 my-1">
          <span class="mx-1">مبلغ:</span>
          <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency(item.price) }} ریال</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const item = reactive({
    code: 'X123',
    name: 'مهربانی بانک ملت',
    price: 10000000,
    date: '1403/02/02',
    ref: '123456789123456',
    description: 'هزینه اعتبارسنجی',
    type: {
      id: 1,
      title: 'واریز',
      slug: 'send'
    },
    status: {
      id: 1,
      title: 'موفق',
      slug: 'success'
    },
  })
</script>

<style scoped>

</style>