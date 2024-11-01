<template>
  <div class="row">
    <div class="col-sm-4">
      <div class="row">
        <div class="col-sm-11 my-2 mx-auto">
          <div class="row">
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
                1- درخواست وام
              </button>
            </div>
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 2},{'btn-outline-light bg-white': meta.step != 2}]" @click="changeStep(2)">
                <font-icon v-if="meta.step == 2" color="#3022BB" name="check-circle" size="20"/>
                2 - اعتبارسنجی
              </button>
            </div>
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]" @click="changeStep(3)">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
                3 - ارسال مدارک
              </button>
            </div>
            <div class="col px-1">
              <button class="btn border-1 mx-1 btn-sm font-size-8 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" @click="changeStep(4)">
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
                4 - ثبت درخواست
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-warning border-0 d-flex align-items-start justify-content-center p-4"
              role="alert"
          >
            <font-icon color="#FFC107" name="info-circle" size="25" type="regular" />
            <span class="px-3 font-size-10"
            >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span
            >
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div
              class="alert alert-warning border-0 d-flex align-items-center justify-content-between p-4"
              role="alert"
          >
            <div>
              <font-icon color="#FFC107" name="info-circle" size="25" type="regular" />
              <span class="px-3 font-size-10">برای دریافت این وام ، ارتقا به احراز هویت سطح یک لازم است.</span>
            </div>
            <div>
              <button class="btn btn-primary btn-sm py-1 font-size-12">احراز هویت</button>
            </div>
          </div>
        </div>

        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">مدارک مورد نیاز</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-12">
                  <ul class="list-group p-0">
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>احراز هویت</span>
                      <span class="fw-bold">سطح یک</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>حداقل رتبه اعتباری مورد نیاز</span>
                      <span class="fw-bold">A</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>چک صیادی</span>
                      <span class="fw-bold">به نام خود شخص باشد</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0">
                      <span>ضامن</span>
                      <span class="fw-bold">نیاز ندارد</span>
                    </li>
                    <li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-0 rounded-0">
                      <span>مستندات درآمدی</span>
                      <span class="fw-bold">فیش حقوقی و گواهی اشتغال به کار / گواهی کسر از حقوق</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-8">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">محاسبه گر وام</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="income" class="mb-1 fw-bold font-size-15">
                      <span>مجموع خالص درامد ماهیانه</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="search"
                          class="form-control bg-white border-0 "
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="income"
                          placeholder="مجموع خالص درآمد ماهیانه خود را وارد کنید."
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 my-2">
                  <div class="form-group">
                    <label for="warranty" class="mb-1 fw-bold font-size-15">
                      <span>مجموع اقساط ماهیانه و ضمانت در حال حاضر</span>
                      <span class="text-danger mx-1">*</span>
                    </label>
                    <div class="input-group border border-1 border-light rounded mb-3">
                      <input
                          type="search"
                          class="form-control bg-white border-0 "
                          style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                          id="warranty"
                          placeholder="مجموع اقساط ماهیانه و ضمانت خود را وارد کنید."
                      />
                      <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    ریال
                  </span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <div class="alert alert-info border-0 d-flex align-items-start justify-content-between"
                       role="alert">
                    <span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>
                    <span class="text-info fw-bold font-size-18">
                    {{ $helper.getCurrency(100000000) }}
                    ریال
                  </span>
                  </div>
                </div>
                <div class="col-sm-11 mx-auto my-2 border border-top border-1"></div>
                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-6">
                      <div class="form-group d-flex align-items-center justify-content-between">
                        <label for="income" class="mb-1 fw-bold font-size-15">
                          <span>مبلغ درخواستی اعتبار</span>
                          <span class="text-danger mx-1">*</span>
                        </label>
                        <div class="input-group border border-1 border-light rounded mb-3">
                          <input
                              type="search"
                              class="form-control bg-white w-50 border-0"
                              style="border-radius: 0 .5rem .5rem 0;padding-top: 10px;padding-bottom: 10px;"
                              id="income"
                              placeholder="500.000.000"
                          />
                          <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                             ریال
                            </span>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6">
                      <div class="row">
                        <div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">
                          <form-range v-model="data.form.range" :step="1000" :min="0" :max="5000000" />
                        </div>
                        <div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">
                            <span class="font-size-18 fw-bold">
                              {{ $helper.getCurrency(data.form.range) }}
                              ریال
                            </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 my-2 d-flex align-items-center justify-content-start">
                  <label for="income" class="fw-bold font-size-15">
                    <span>مدت بازپرداخت</span>
                    <span class="text-danger mx-1">*</span>
                  </label>
                  <div>
                    <button class="btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle">
                      <font-icon color="#3022BB" name="check-circle" size="20"/>
                      3 ماهه
                    </button>
                    <button class="btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14 bg-white">6 ماهه</button>
                    <button class="btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14 bg-white">9 ماهه</button>
                    <button class="btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14 bg-white">12 ماهه</button>
                  </div>
                </div>
                <div class="col-sm-12 my-2">
                  <button class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14">رفتن به مرحله اعتبار سنجی</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <div class="card">
            <div class="card-header bg-info-subtle py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">بازپرداخت</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-sm-6">
                  <div class="row">
                    <div class="col-sm-12 py-2 border-1 border-bottom d-flex align-items-center justify-content-between">
                      <span class="font-size-14 fw-bold">مبلغ اقساط ماهیانه</span>
                      <span class="font-size-14 fw-bold">10,000,000 ریال</span>
                    </div>
                    <div class="col-sm-12 py-2 d-flex align-items-center justify-content-between">
                      <span class="font-size-14 fw-bold">هزینه زیرساخت</span>
                      <span class="font-size-14 fw-bold">10,000,000 ریال</span>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6">
                  <div class="row">
                    <div class="col-sm-12 py-2 d-flex align-items-center justify-content-between">
                      <span class="font-size-14 fw-bold">مبلغ کل تعهدات</span>
                      <span class="font-size-14 fw-bold">10,000,000 ریال</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

defineProps({
  data: Object,
  meta: Object,
});
const emit = defineEmits(['changeStep']);

const changeStep = (step) => {
  emit('changeStep',step);
}

</script>

<style scoped>

</style>