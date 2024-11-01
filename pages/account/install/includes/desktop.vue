<template>
  <div class="row">
    <div class="col-sm-12" v-if="data.items.length > 0">
      <div class="row">
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th scope="col" class="text-center align-middle bg-light rounded-end">نام وام</th>
              <th scope="col" class="text-center align-middle bg-light">شماره قسط</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ قسط (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light">موعد قسط</th>
              <th scope="col" class="text-center align-middle bg-light">پاداش / جریمه</th>
              <th scope="col" class="text-center align-middle bg-light">مبلغ قابل پرداخت (ریال)</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">وضعیت</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item,index) in data.items" :key="index">
              <td class="text-center align-middle">{{ item.name }}</td>
              <td class="text-center align-middle number-format">{{ item.number }}</td>
              <td class="text-center align-middle">{{ $helper.getCurrency(item.per) }}</td>
              <td class="text-center align-middle number-format">{{ item.date }}</td>
              <td class="text-center align-middle" :class="[{'text-success': item.penalty.type},{'text-danger': !item.penalty.type}]">{{ item.penalty.value !== '-' ? $helper.getCurrency(item.penalty.value) + ' ریال ' : '-' }}</td>
              <td class="py-3">
                <span class="font-size-22 fw-bold d-block text-center">{{ $helper.getCurrency(item.price) }}</span>
                <span class="font-size-12 fw-bold d-block text-center">{{ $helper.numberToWords(item.price / 10) }} تومان</span>
              </td>
              <td class="text-center align-middle">
                <template v-if="item.status.slug == 'complete'">
                  <span class="text-success">{{ item.status.title }}</span>
                </template>

                <template v-if="item.status.slug == 'pending'">
                  <button class="btn btn-outline-info btn-lg py-2 bg-info-subtle font-size-12">
                    پرداخت کنید
                    <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#0287C3" size="18"/>
                  </button>
                </template>
                <template v-if="item.status.slug == 'error'">
                  <button class="btn btn-outline-danger btn-lg py-2 bg-danger-subtle font-size-12">
                    پرداخت کنید
                    <font-icon name="arrow-up-left-circle" class="me-2" type="regular" color="#A92626" size="18"/>
                  </button>
                </template>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12">
          <div class="row">
            <div class="col-sm-2 d-flex align-items-center justify-content-between">
              <label for="number" class="font-size-12 w-200-px">تعداد در صفحه</label>
              <select class="form-select" id="number">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
            <div class="col-sm-1 d-flex align-items-center justify-content-start">
              <font-icon class="mx-1" name="angle-right-circle" type="regular" size="25" color="#837AD6"></font-icon>
              <font-icon class="mx-1" name="angle-left-circle" type="regular" size="25" color="#837AD6"></font-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-12 d-flex align-items-center justify-content-center h-100" v-else>
        <div class="row w-100">
          <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
            <img src="/images/shapes/empty.svg" alt="">
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
          </div>
          <div class="col-sm-12 d-flex align-items-center justify-content-center">
            <button class="btn btn-primary btn-lg font-size-14">مشاهده طرح های اعتباری</button>
          </div>
        </div>
    </div>
  </div>
</template>

<script setup>

defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();

const router = useRouter();

</script>
