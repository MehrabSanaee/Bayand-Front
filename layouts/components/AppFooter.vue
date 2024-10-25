<template>
  <footer>
    <template v-if="$windowSize?.widthCheck(['xs'])">
      <div class="w-100" style="margin-bottom: 100px;">
        <div class="card shadow border-0 fixed-bottom m-auto" style="width: 100%;bottom: 0;border-radius: 40px 40px 0 0;z-index: 1044;">
          <div class="card-body d-flex align-items-center justify-content-between py-2 px-4">
            <nuxt-link :class="[{'btn-primary': route.path === '/account/loan'},{'btn-link': route.path !== '/account/loan'}]"
                       class="btn text-center font-size-16 d-flex align-items-center"
                       to="/account/loan">
              <font-icon name="money-bills" type="regular" :color="route.path === '/account/loan' ? '#FFF' : '#3022BB'" size="40" />
            </nuxt-link>
            <nuxt-link :class="[{'btn-primary': route.path === '/account/install'},{'btn-link': route.path !== '/account/install'}]"
                       class="btn text-center font-size-16 d-flex align-items-center"
                       to="/account/install">
              <font-icon name="money-bill-minus" type="regular" :color="route.path === '/account/install' ? '#FFF' : '#3022BB'" size="40" />
            </nuxt-link>
            <nuxt-link :class="[{'btn-primary': route.path === '/account'},{'btn-link': route.path !== '/account'}]"
                       class="btn text-center font-size-15 d-flex align-items-center"
                       to="/account">
              <font-icon name="home" type="regular" :color="route.path === '/account' ? '#FFF' : '#3022BB'" class="mx-2" size="40" />
              <template v-if="route.path === '/account'">خانه</template>
            </nuxt-link>
            <nuxt-link :class="[{'btn-primary': route.path === '/account/request'},{'btn-link': route.path !== '/account/request'}]"
                       class="btn text-center font-size-16 d-flex align-items-center"
                       to="/account/request">
              <font-icon name="money-bill-plus" type="regular" :color="route.path === '/account/request' ? '#FFF' : '#3022BB'" size="40" />
            </nuxt-link>
            <nuxt-link :class="[{'btn-primary': route.path === '/account/store'},{'btn-link': route.path !== '/account/store'}]"
                       class="btn text-center font-size-16 d-flex align-items-center" to="/account/store">
              <font-icon name="store" type="regular" :color="route.path === '/account/store' ? '#FFF' : '#3022BB'" size="40" />
            </nuxt-link>
          </div>
        </div>
      </div>
    </template>
    <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
      <div class="border-1 border-top border-bottom-0 border-left-0 border-right-0 border-light py-5">
        <div class="container">
          <div class="row d-flex align-items-center justify-content-between">
            <div class="col-sm-4">
              <nuxt-link to="/" class="mb-3 d-block">
                <img alt="" src="/images/logo-dark.png" style="height: 90px;">
              </nuxt-link>
              <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،</p>
            </div>
            <div class="col-sm-3">
              <div class="row">
                <div class="col-sm-10 m-auto">
                  <div class="row">
                    <div class="col-6">
                      <nuxt-link to="/account/credit" class="my-2 d-block text-center text-sm-end text-dark fw-bold">اعتبار سازمانی</nuxt-link>
                      <nuxt-link to="/account/store/create" class="my-2 d-block text-center text-sm-end text-dark fw-bold">ثبت نام فروشگاه</nuxt-link>
                    </div>
                    <div class="col-6">
                      <nuxt-link to="/account/about" class="my-2 d-block text-center text-sm-end text-dark fw-bold">درباره ما</nuxt-link>
                      <nuxt-link to="/mag" class="my-2 d-block text-center text-sm-end text-dark fw-bold">بلاگ</nuxt-link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-sm-2 d-flex align-items-center justify-content-center me-auto">
              <img src="/images/enemad.png" alt="">
            </div>
          </div>

          <div class="row d-flex align-items-end justify-content-between">
            <div class="col-sm-5 offset-2 mb-3">
            </div>
            <div class="col-sm-2 d-flex align-items-end justify-content-around">
              <!--            <div-->
              <!--              class="border border-2 rounded p-2 w-100 h-110-px d-flex align-items-center justify-content-center mx-2">-->
              <!--              <img alt="" class="img-fluid" src="/images/kasbokar.png">-->
              <!--            </div>-->
              <!--            <div-->
              <!--              class="border border-2 rounded p-2 w-100 h-110-px d-flex align-items-center justify-content-center mx-2">-->
              <!--              <img alt="" class="img-fluid" src="/images/samandehi.png">-->
              <!--            </div>-->
              <!--            <div
                              class="border border-2 rounded p-2 w-100 h-110-px d-flex align-items-center justify-content-center mx-2">
                            <a href="https://trustseal.enamad.ir/?id=439969&Code=SMjidUB2AYwzO01GgiNnXnRzBbrbpgle">
                              <img alt="" class="img-fluid" src="/images/enemad.png" style="height: 90px;">
                            </a>
                          </div>-->
            </div>
          </div>
        </div>
      </div>
    </template>
  </footer>
</template>

<script setup>

const { $windowSize } = useNuxtApp();

const route = useRoute();

</script>
