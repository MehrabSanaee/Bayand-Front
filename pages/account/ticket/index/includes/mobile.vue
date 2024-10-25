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
        <div v-for="(item,index) in data.items" :key="index" class="col-12 my-2">
          <div class="card border border-light border-dashed border-1">
            <div class="card-body">
              <div class="row">
                <div class="col-12 my-2 d-flex align-items-center justify-content-between">
                      <span>
                        <span class="mx-1">تاریخ:</span>
                        <span class="number-format mx-1 fw-bold">{{ item.date }}</span>
                      </span>
                  <span class="font-size-10 text-primary">
                    جزئیات
                    <i class="fa fa-chevron-left align-middle font-size-8"></i>
                  </span>
                </div>
                <div class="col-12 my-2">
                  <span class="mx-1">عنوان:</span>
                  <span class="number-format mx-1 fw-bold">{{ item.title }}</span>
                </div>
                <div class="col-12 my-2">
                  <span class="mx-1">شناسه تیکت: </span>
                  <span class="number-format mx-1 fw-bold">{{ item.code }}</span>
                </div>
                <div class="col-12 my-2">
                  <span class="mx-1">وضعیت تیکت: </span>
                  <template v-if="item.status.slug == 'wait'">
                    <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                  </template>

                  <template v-if="item.status.slug == 'pending'">
                    <span class="badge bg-warning-subtle border-warning text-warning fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                  </template>
                  <template v-if="item.status.slug == 'done'">
                    <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                  </template>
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
