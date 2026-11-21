<template>
  <div class="row">
    <div class="col-md-12 my-2">
      <div class="row">
        <div class="col-12 my-3">
          <h5 class="card-title">
            درباره ما
          </h5>
        </div>
        <div class="col-12 my-3">
          <p class="card-text ">
            بایند یک پلتفرم دیجیتال و هوشمند است که با راه اندازی یک بستر آنلاین موجب تسهیل در دریافت انواع خدمات اعتباری جهت خرید کالا و خدمات شده است. ما در مجموعه بایند در تلاش هستیم تا با ارائه راهکار های نوآورانه در زمینه خدمات مالی و اعتباری نیاز های مالی مخاطبین را با شرایط انعطاف پذیر برآورده سازیم. همچنین بایند متعهد به ارائه بهترین خدمات و با کیفیت بالا می باشد. ما در مجموعه بایند بر این باور هستیم که تمام هموطنان عزیز می بایست قادر به خرید انواع کالا و خدمات با کمترین میزان صرف وقت و دغدغه در مورد ضمانت های دریافت اعتبار باشند.

پلتفرم اعتباری بایند یکی از زیر مجموعه های شرکت ﺧﺪﻣﺎﺕ ﻣﺴﺎﻓﺮﺕ ﻫﻮایی ﻭ گردشگری طاق کسری گشت در راستای ارائه خدمات اعتباری به مشتریان می باشد.
          </p>
        </div>
        <div class="col-12 my-3">
          <address class="mt-3">
            <p>
              <font-icon class="align-middle ms-1" color="#837AD6" name="location-pin" size="25"
                         type="regular"></font-icon>
                         تهران، خیابان شریعتی، خیابان مطهری، پلاک 15، واحد 8
            </p>
            <p>
              <font-icon class="align-middle ms-1" color="#837AD6" name="phone" size="25"
                         type="regular"></font-icon>
              021-88442567
            </p>
            <p>
              <font-icon class="align-middle ms-1" color="#837AD6" name="envelope" size="25"
                         type="regular"></font-icon>
                         bayand.info@gmail.com
            </p>
            <p>
              <font-icon class="align-middle ms-1" color="#837AD6" name="instagram" size="25"
                         type="regular"></font-icon>
                         bayand.ir@
            </p>
          </address>
        </div>
      </div>
    </div>
    <div class="col-md-12">
      <img src="/public/images/shapes/man.svg" alt="Image" class="img-fluid">
    </div>
  </div>

</template>


<script setup>

defineProps({
  data: Object,
});

const router = useRouter();

</script>

<style scoped>
.card {
  border-radius: 10px;
  background-color: #fff;
  border: 1px solid #e0e0e0;
}

.card-title {
  font-weight: bold;
  font-size: 1.25rem;
  color: #333;
}

.card-text {
  font-size: 0.9rem;
  color: #666;
}

address {
  font-style: normal;
  font-size: 0.9rem;
  color: #555;
}
</style>
