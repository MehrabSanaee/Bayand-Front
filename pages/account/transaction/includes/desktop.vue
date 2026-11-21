<template>
  <div class="row">
    <div class="col-sm-12" v-if="data.items.length > 0">
      <div class="row">
        <div class="col-sm-12 mb-5">
          <div class="row">
            <div class="col-sm-3 offset-1 d-flex align-items-center justify-content-end">
              <label class="font-size-14 fw-bold w-100-px" for="number">فیلتر وام:</label>
              <form-dropdown v-model="meta.filter" :items="[{title: 'همه',value: 'all'},{title: 'اعتبار ها',value: '1'},{title: 'مهربانی ملت 2',value: '2'},{title: 'مهربانی ملت 3',value: '3'}]" label="فیلتر وام"
                             size="sm"
                             style="width: 250px;"/>
            </div>
            <div class="col-sm-4 d-flex align-items-center justify-content-start">
              <label class="font-size-14 fw-bold w-100-px" for="number">نوع تراکنش:</label>
              <div
                  class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">
                <font-icon class="mx-1" color="#3022BB" name="check-circle" size="25" type="filled"/>
                <span class="mx-1">واریز</span>
                <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
              </div>
              <div
                  class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-flex align-items-center justify-content-between">
                <font-icon class="mx-1" color="#3022BB" name="check-circle" size="25" type="filled"/>
                <span class="mx-1">واریز</span>
                <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
              </div>
            </div>
            <div class="col-sm-4 d-flex align-items-center justify-content-end">
              <span class="font-size-14">انتخاب تاریخ از:</span>
              <div class="input-group border border-1 rounded mx-2 w-200-px" style="padding: 2px;">
                      <span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">
                        <font-icon color="#DDD" name="calendar" size="25" type="regular"></font-icon>
                      </span>

                <input id="date-from"  v-model="meta.date.from" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">

                <date-picker
                    v-model="meta.date.from"
                    :display-format="'jYYYY/jMM/jDD'"
                    custom-input="#date-from"
                    color="#3022BB"
                />
              </div>
              <span>تا</span>
              <div class="input-group border border-1 rounded mx-2 w-200-px" style="padding: 2px;">
                      <span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">
                        <font-icon color="#DDD" name="calendar" size="25" type="regular"></font-icon>
                      </span>
                <input id="date-to"  v-model="meta.date.to" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">

                <date-picker
                    v-model="meta.date.to"
                    :display-format="'jYYYY/jMM/jDD'"
                    custom-input="#date-to"
                    color="#3022BB"
                />
              </div>
            </div>

          </div>
        </div>
        <div class="col-sm-12">
          <table class="table">
            <thead style="transform: translateY(-20px)">
            <tr>
              <th class="text-center align-middle bg-light rounded-end" scope="col">شماره تراکنش</th>
              <th class="text-center align-middle bg-light" scope="col">نام وام</th>
              <th class="text-center align-middle bg-light" scope="col">تاریخ</th>
              <th class="text-center align-middle bg-light" scope="col">مبلغ (ریال)</th>
              <th class="text-center align-middle bg-light" scope="col">نوع تراکنش</th>
              <th class="text-center align-middle bg-light" scope="col">وضعیت</th>
              <th class="text-center align-middle bg-light" scope="col">شناسه پرداخت بانکی</th>
              <th class="text-center align-middle bg-light rounded-start" scope="col">شرح</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item,index) in data.items" :key="index">
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">{{ item.code }}
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">{{ item.name }}
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3 number-format">{{ item.date }}
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">{{ $helper.getCurrency(item.price) }}
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">
                <span class="badge bg-white border-light text-light fw-light rounded-pill border-1 border">{{
                    item.type.title
                  }}</span>
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">
                <template v-if="item.status.slug == 'success'">
                  <span
                      class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">{{
                      item.status.title
                    }}</span>
                </template>
                <template v-if="item.status.slug == 'error'">
                  <span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">{{
                      item.status.title
                    }}</span>
                </template>
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">{{ item.ref }}
              </td>
              <td :class="{'border-0 border-bottom border-2': index === data.items.length - 1 }"
                  class="text-center align-middle py-3">{{ item.description }}
              </td>
            </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12 my-2">
          <div class="row">
            <div class="col-sm-2 d-flex align-items-center justify-content-between">
              <label class="font-size-12 w-200-px" for="number">تعداد در صفحه</label>
              <select id="number" class="form-select">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
            <div class="col-sm-1 d-flex align-items-center justify-content-start">
              <button
                  class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px  d-flex align-items-center justify-content-center mx-1">
                <i class="fa fa-chevron-right" style="font-size: 12px;"></i>
              </button>
              <button
                  class="btn btn-outline-primary text-center rounded-circle w-30-px h-30-px  d-flex align-items-center justify-content-center mx-1">
                <i class="fa fa-chevron-left" style="font-size: 12px;"></i>
              </button>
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
            <h4>تراکنشی برای شما ثبت نشده است.</h4>
          </div>

        </div>
    </div>
  </div>
</template>

<script setup>

defineProps({
  data: Object,
});

const meta = reactive({
  filter: 'all',
  date: {
    from: '',
    to: ''
  }
});
const {$helper} = useNuxtApp();

const router = useRouter();

</script>
