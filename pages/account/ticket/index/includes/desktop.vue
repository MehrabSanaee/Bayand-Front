<template>
  <div class="row">
    <div class="col-sm-12 mb-4">
      <div class="row d-flex align-items-center justify-content-end">
        <div class="col-sm-2">
          <nuxt-link to="/account/ticket/create" class="btn btn-primary btn-lg py-3 d-block w-100 font-size-13">
            <span>ثبت تیکت جدید</span>
            <font-icon name="plus-circle" type="regular" color="#FFF" size="20" class="me-2" />
          </nuxt-link>
        </div>
      </div>
    </div>
    <div class="col-sm-12 my-2" v-if="data.items.length > 0">
      <div class="row">
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th scope="col" class="text-center align-middle bg-light rounded-end">شماره تیکت</th>
              <th scope="col" class="text-center align-middle bg-light">عنوان</th>
              <th scope="col" class="text-center align-middle bg-light">تاریخ آخرین پیام</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">وضعیت</th>
              <th scope="col" class="text-center align-middle bg-light rounded-start">جزئیات</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item,index) in data.items" :key="index">
              <td class="text-center align-middle py-3">{{ item.code }}</td>
              <td class="text-center align-middle py-3 number-format">{{ item.title }}</td>
              <td class="text-center align-middle py-3 number-format">{{ item.date }}</td>
              <td class="text-center align-middle">
                <template v-if="item.status.slug == 'wait'">
                  <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                </template>

                <template v-if="item.status.slug == 'pending'">
                  <span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                </template>
                <template v-if="item.status.slug == 'done'">
                  <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                </template>
              </td>
              <td class="text-center align-middle py-3">
                <nuxt-link to="/account/ticket/chat" class="btn btn-link">
                  <font-icon name="eye" type="regular" color="#837AD6" size="25" />
                </nuxt-link>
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
