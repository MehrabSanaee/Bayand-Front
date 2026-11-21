<template>
  <footer>
    <div class="rounded-top bg-light py-5">
      <div class="container">
        <div class="row d-flex align-items-center justify-content-between">
          <div class="col-sm-3">
            <nuxt-link to="/" class="mb-3 d-block">
              <img alt="" src="/images/logo-text.jpg" style="height: 40px;">
            </nuxt-link>
            <p>بایند یک پلتفرم دیجیتال و هوشمند است که با راه اندازی یک بستر آنلاین موجب تسهیل در دریافت انواع خدمات اعتباری جهت خرید کالا و خدمات شده است.</p>
          </div>
          <div class="col-sm-5">
            <div class="row">
              <div class="col-sm-12">
                <div class="row">
                  <div class="col-sm-6">
                    <nuxt-link to="/" class="my-2 d-block text-center text-sm-end text-black">خانه</nuxt-link>
                    <a href="https://bayand.ir/mag/" class="my-2 d-block text-center text-sm-end text-black">مجله</a>
                    <nuxt-link to="/condition" class="my-2 d-block text-center text-sm-end text-black">قوانین و مقررات</nuxt-link>
                  </div>
                  <div class="col-sm-6">
                    <nuxt-link to="/contact" class="my-2 d-block text-center text-sm-end text-black">تماس با ما</nuxt-link>
                    <nuxt-link to="/account/about" class="my-2 d-block text-center text-sm-end text-black">درباره ما</nuxt-link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-sm-2">
            <h5 class="fw-bold text-primary-dark">همراه ما باشید</h5>
            <ul class="list-group p-0 list-group-horizontal">
              <li class="list-group-item bg-transparent border-0 text-white px-1 pe-0">
                <font-icon name="instagram" color="#3022BB" type="regular" size="30"/>
              </li>
              <li class="list-group-item bg-transparent border-0 text-white px-1">
                <font-icon name="telegram" color="#3022BB" type="regular" size="30"/>
              </li>
              <li class="list-group-item bg-transparent border-0 text-white px-1">
                <font-icon name="linkedin" color="#3022BB" type="regular" size="30"/>
              </li>
            </ul>
          </div>
          <div class="col-sm-2 d-flex align-items-center justify-content-center me-auto">
            <img src="/images/enemad.png" class="h-120-px" alt="">
          </div>
          <div class="col-sm-12 mt-4">
            <h5 class="fw-bold text-primary-dark">بایند</h5>
          </div>
          <div class="col-sm-12 my-2">
            <p class="font-size-12">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
            </p>
          </div>
        </div>
        <div class="col-sm-12">
          <p class="heading-with-lines font-size-10">تمامی حقوق ، متعلق به شرکت بایند است.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>

const { $windowSize } = useNuxtApp();

const route = useRoute();

</script>
