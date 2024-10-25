<template>
  <div class="row">
    <div class="col-sm-12 my-2">
      <div class="alert alert-info border-0 shadow-sm m-0"
           role="alert">
        <font-icon class="mt-1" color="#03A9F4" name="info-circle" size="25" type="regular"/>
        <span class="px-3 font-size-13">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیازلورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیازلورم ایپسوم متن ساختگی و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیازلورم ایپسوم متن ساختگی</span>
      </div>
    </div>
    <div class="col-sm-12 d-flex align-items-center justify-content-start my-2">
      <div class="px-2 border-start border-2">
        <button class="btn border-1 mx-1 btn-outline-light btn-sm font-size-14 bg-white">همه</button>
      </div>
      <div class="px-2">
        <button class="btn border-1 mx-1 btn-outline-light btn-sm font-size-14 bg-white">اعتبار خرید بدون بهره</button>
        <button class="btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle">
          <font-icon color="#3022BB" name="check-circle" size="20"/>
          وام بانکی
        </button>
        <button class="btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle">
          <font-icon color="#3022BB" name="check-circle" size="20"/>
          وام فروشگاهی
        </button>
      </div>
    </div>
    <div class="col-sm-12 my-2">
      <div class="row">
        <div class="col-sm-3">
          <loan-item :show="false" image="/images/melat.svg" price="1000000000" text="طرح مهربانی بانک ملت">
            <div class="row">
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">حداکثر دروه بازپرداخت:</span>
                <span class="mx-1">24 ماهه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">میزان بهره:</span>
                <span class="mx-1">23 درصد سالیانه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">هزینه زیرساخت:</span>
                <span class="mx-1">{{  $helper.getCurrency(5000000) }} ریال </span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center">
                <span class="mx-1 text-center">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است</span>
              </div>
              <div class="col-sm-12 my-2">
                <nuxt-link to="/account/request/create" class="btn btn-primary btn-lg d-block w-100 font-size-13">انتخاب طرح</nuxt-link>
              </div>
            </div>
          </loan-item>
        </div>
        <div class="col-sm-3">
          <loan-item :show="false" image="/images/melat.svg" price="1000000000" text="طرح مهربانی بانک ملت">
            <div class="row">
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">حداکثر دروه بازپرداخت:</span>
                <span class="mx-1">24 ماهه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">میزان بهره:</span>
                <span class="mx-1">23 درصد سالیانه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">هزینه زیرساخت:</span>
                <span class="mx-1">{{  $helper.getCurrency(5000000) }} ریال </span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center">
                <span class="mx-1 text-center">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است</span>
              </div>
              <div class="col-sm-12 my-2">
                <nuxt-link to="/account/request/create" class="btn btn-primary btn-lg d-block w-100 font-size-13">انتخاب طرح</nuxt-link>
              </div>
            </div>
          </loan-item>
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
