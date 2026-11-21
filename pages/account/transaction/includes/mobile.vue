<template>
  <div class="row">
    <div class="col-sm-12" v-if="data.items.length > 0">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="row">
            <div class="col-4 my-2">
              <button class="btn btn-light bg-light border-light d-block w-100" data-bs-toggle="offcanvas" data-bs-target="#filter" aria-controls="offcanvasBottom">
                <div class="d-flex align-items-center justify-content-start">
                  <font-icon name="filter" size="25" color="#222" type="regular" class="mx-2"/>
                  فیلتر
                </div>
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="row">
            <div v-for="(item,index) in data.items" :key="index" class="col-12 my-2">
              <div class="card border border-light border-dashed border-2">
                <div class="card-body">
                  <div class="row">
                    <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                      <span>
                        <span class="mx-1">تاریخ:</span>
                        <span class="number-format mx-1 fw-bold">{{ $helper.numberEnToPer(item.date) }}</span>
                      </span>
                      <span class="font-size-10 text-primary" data-bs-toggle="offcanvas" data-bs-target="#detail" aria-controls="offcanvasBottom">
                    اطلاعات بیشتر
                    <i class="fa fa-chevron-left align-middle font-size-8"></i>
                  </span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">وام:</span>
                      <span class="number-format mx-1 fw-bold">{{ item.name }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">شناسه تیکت: </span>
                      <span class="number-format mx-1 fw-bold">{{ item.code }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">مبلغ:</span>
                      <span class="number-format mx-1 fw-bold">{{ $helper.getCurrency(item.price) }} ریال</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">نوع تراکنش: </span>
                      <span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">{{ item.type.title }}</span>
                    </div>
                    <div class="col-12 my-2">
                      <span class="mx-1">وضعیت: </span>
                      <template v-if="item.status.slug == 'success'">
                        <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                      </template>
                      <template v-if="item.status.slug == 'error'">
                        <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                      </template>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-12 d-flex align-items-center justify-content-center h-100" v-else>
      <div class="row w-100">
        <div class="col-sm-12 d-flex align-items-center justify-content-center mb-4">
          <img src="/images/shapes/empty.webp" style="width: 400px;"  alt="">
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p>
        </div>
        <div class="col-sm-12 d-flex align-items-center justify-content-center">
          <nuxt-link to="/account/request" class="btn btn-primary btn-lg font-size-13">
            مشاهده طرح های اعتباری
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
  <detail />
  <filter-box />
</template>

<script setup>
import detail from '~/pages/account/transaction/includes/offcanvas/detail.vue'
import filterBox from '~/pages/account/transaction/includes/offcanvas/filter.vue'

defineProps({
  data: Object,
});

const {$helper} = useNuxtApp();

const router = useRouter();

</script>
