<template>
  <div class="row">
    <div class="col-sm-12" v-if="data.items.length > 0">
      <div class="row">
        <div class="col-sm-12 mb-5">
          <div class="row">
            <div class="col-sm-2 offset-1 d-flex align-items-center justify-content-end">
              <label for="number" class="font-size-14 fw-bold w-100-px">فیلتر وام:</label>
              <select class="form-select" id="number">
                <option value="all">همه</option>
                <option value="">اعتبار ها</option>
                <option value="">مهربانی ملت 2</option>
                <option value="">مهربانی ملت 3</option>
              </select>
            </div>
            <div class="col-sm-4 d-flex align-items-center justify-content-start">
              <label for="number" class="font-size-14 fw-bold w-100-px">نوع تراکنش:</label>
              <div class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">
                <font-icon class="mx-1" name="check-circle" type="filled" size="25" color="#3022BB"/>
                <span class="mx-1">واریز</span>
                <font-icon class="mx-1" name="times-circle" type="regular" size="25" color="#837AD6"/>
              </div>
              <div class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">
                <font-icon class="mx-1" name="check-circle" type="filled" size="25" color="#3022BB"/>
                <span class="mx-1">واریز</span>
                <font-icon class="mx-1" name="times-circle" type="regular" size="25" color="#837AD6"/>
              </div>
            </div>
            <div class="col-sm-5 d-flex align-items-center justify-content-end">
              <span class="font-size-14">انتخاب تاریخ از:</span>
              <div class="input-group border border-1 rounded mx-2 w-150-px">
                      <span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">
                        <font-icon name="calendar" size="25" type="regular" color="#DDD"></font-icon>
                      </span>
                <input type="text" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" aria-label="Username" aria-describedby="basic-addon1">
              </div>
              <span>تا</span>
              <div class="input-group border border-1 rounded mx-2 w-150-px">
                      <span class="input-group-text rounded-0 rounded-end border-0 bg-transparent" id="basic-addon1">
                        <font-icon name="calendar" size="25" type="regular" color="#DDD"></font-icon>
                      </span>
                <input type="text" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" id="check-number" aria-label="Username" aria-describedby="basic-addon1">
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12">
          <div class="table-responsive" style="max-height: 500px; overflow-y: auto;">
            <table class="table">
              <thead style="position: sticky; top: 0; background-color: white; z-index: 1;">
              <tr>
                <th scope="col" class="text-center align-middle bg-light rounded-end">شماره تراکنش</th>
                <th scope="col" class="text-center align-middle bg-light">نام وام</th>
                <th scope="col" class="text-center align-middle bg-light">تاریخ</th>
                <th scope="col" class="text-center align-middle bg-light">مبلغ (ریال)</th>
                <th scope="col" class="text-center align-middle bg-light">نوع تراکنش</th>
                <th scope="col" class="text-center align-middle bg-light">وضعیت</th>
                <th scope="col" class="text-center align-middle bg-light">شناسه پرداخت بانکی</th>
                <th scope="col" class="text-center align-middle bg-light rounded-start">شرح</th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="(item, index) in data.items" :key="index">
                <td class="text-center align-middle py-3">{{ item.code }}</td>
                <td class="text-center align-middle py-3">{{ item.name }}</td>
                <td class="text-center align-middle py-3 number-format">{{ item.date }}</td>
                <td class="text-center align-middle py-3">{{ $helper.getCurrency(item.price) }}</td>
                <td class="text-center align-middle py-3">
                  <span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">{{ item.type.title }}</span>
                </td>
                <td class="text-center align-middle py-3">
                  <template v-if="item.status.slug == 'success'">
                    <span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                  </template>
                  <template v-if="item.status.slug == 'error'">
                    <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{ item.status.title }}</span>
                  </template>
                </td>
                <td class="text-center align-middle py-3">{{ item.ref }}</td>
                <td class="text-center align-middle py-3">{{ item.description }}</td>
              </tr>
              </tbody>
            </table>
          </div>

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
              <font-icon class="mx-1" name="angle-right-circle" type="regular" size="25" color="#837AD6"/>
              <font-icon class="mx-1" name="angle-left-circle" type="regular" size="25" color="#837AD6"/>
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
