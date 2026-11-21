<template>
  <footer>
    <template v-if="$windowSize?.widthCheck(['xs'])">
      <div class="w-100" style="margin-bottom: 100px;">
        <div class="card shadow border-0 fixed-bottom m-auto" style="background: #ECEDEF; width: 100%;bottom: 0;border-radius: 40px 40px 0 0;z-index: 1044;">
          <div class="card-body d-flex align-items-center justify-content-between py-2 px-4">
            <nuxt-link
                :class="[{'btn-primary w-200-px': route.path === '/account/request'},{'btn-link w-50-px px-0': route.path !== '/account/request'}]"
                class="btn text-center font-size-12 d-block rounded-pill"
                to="/account/request">
              <font-icon name="money-bill-plus" type="regular"
                         :color="route.path === '/account/request' ? '#FFF' : '#3022BB'" class="mx-2 align-middle"
                         size="25"/>
              <template v-if="route.path === '/account/request'">درخواست وام</template>
            </nuxt-link>
            <nuxt-link
                :class="[{'btn-primary w-180-px': route.path === '/account/store'},{'btn-link w-50-px px-0': route.path !== '/account/store'}]"
                class="btn text-center font-size-12 d-block rounded-pill" to="/account/store">
              <font-icon name="store" type="regular" :color="route.path === '/account/store' ? '#FFF' : '#3022BB'"
                         class="mx-2 align-middle" size="25"/>
              <template v-if="route.path === '/account/store'">فروشگاه ها</template>
            </nuxt-link>
            <!-- <nuxt-link :class="[{'btn-primary w-165-px': route.path === '/account/loan'},{'btn-link w-50-px px-0': route.path !== '/account/loan'}]"
                       class="btn text-center font-size-12 d-block rounded-pill"
                       to="/account/loan">
              <font-icon name="money-bills" type="regular" :color="route.path === '/account/loan' ? '#FFF' : '#3022BB'"
                         class="mx-2 align-middle" size="25"/>
              <template v-if="route.path === '/account/loan'">وام های من</template>
            </nuxt-link> -->
            <nuxt-link
                :class="[{'btn-primary w-120-px': route.path === '/account'},{'btn-link w-50-px px-0': route.path !== '/account'}]"
                class="btn text-center font-size-12 d-block rounded-pill"
                to="/account">
              <font-icon name="home" type="regular" :color="route.path === '/account' ? '#FFF' : '#3022BB'"
                         class="mx-2 align-middle" size="25"/>
              <template v-if="route.path === '/account'">خانه</template>
            </nuxt-link> 
            <nuxt-link
                :class="[{'btn-primary w-175-px': route.path === '/account/CPG'},{'btn-link w-50-px px-0': route.path !== '/account/CPG'}]"
                class="btn text-center font-size-12 d-block rounded-pill"
                to="/account/CPG">
              <font-icon name="money-bill-minus" type="regular"
                         :color="route.path === '/account/CPG' ? '#FFF' : '#3022BB'" class="mx-2 align-middle"
                         size="25"/>
              <template v-if="route.path === '/account/CPG'">فاکتورها</template>
            </nuxt-link>
            
            
            
          </div>
        </div>
      </div>
    </template>
    <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
      <div class="border-1 border-top border-bottom-0 border-left-0 border-right-0 border-light py-3">
        <div class="container-fluid">
          <div class="row d-flex align-items-center justify-content-between">
            
            <div class="col-sm-5 mr-2">

              <p class="mb-0 " style="margin-right: 30px;">بایند یک پلتفرم دیجیتال و هوشمند است که با راه اندازی یک بستر آنلاین موجب تسهیل در دریافت
                انواع خدمات اعتباری جهت خرید کالا و خدمات شده است.</p>
            </div>
            <div class="col-sm-5">
              <div class="row">
                <div class="col-sm-10 m-auto">
                  <div class="row">
                    <div class="col-6">
                      <nuxt-link to="/account/credit" class="my-2 d-block text-center text-sm-end text-dark fw-bold">
                        اعتبار سازمانی
                      </nuxt-link>
                      <nuxt-link to="/account/store/create"
                                 class="my-2 d-block text-center text-sm-end text-dark fw-bold">ثبت نام فروشگاه
                      </nuxt-link>
                    </div>
                    <div class="col-6">
                      <nuxt-link to="/account/about" class="my-2 d-block text-center text-sm-end text-dark fw-bold">
                        درباره ما
                      </nuxt-link>
                      <a href="https://bayand.ir/mag/" class="my-2 d-block text-center text-sm-end text-dark fw-bold">بلاگ</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-sm-2 d-flex align-items-center justify-content-center me-auto">
              <a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=589245&Code=Sm8yvpKPVTeGeGsk4L7nbH8SHLGdQ1dh'><img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=589245&Code=Sm8yvpKPVTeGeGsk4L7nbH8SHLGdQ1dh' alt='' style='cursor:pointer' code='Sm8yvpKPVTeGeGsk4L7nbH8SHLGdQ1dh'></a>
            </div>
          </div>

          <div class="row d-flex align-items-end justify-content-between">
            <div class="col-sm-5 offset-2 mb-3">
            </div>
            <div class="col-sm-2 d-flex align-items-end justify-content-around">
              <!--            <div-->
              <!--              class="border border-1 rounded p-2 w-100 h-110-px d-flex align-items-center justify-content-center mx-2">-->
              <!--              <img alt="" class="img-fluid" src="/images/kasbokar.png">-->
              <!--            </div>-->
              <!--            <div-->
              <!--              class="border border-1 rounded p-2 w-100 h-110-px d-flex align-items-center justify-content-center mx-2">-->
              <!--              <img alt="" class="img-fluid" src="/images/samandehi.png">-->
              <!--            </div>-->
              <!--            <div
                              class="border border-1 rounded p-2 w-100 h-110-px d-flex align-items-center justify-content-center mx-2">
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

const {$windowSize} = useNuxtApp();

const route = useRoute();

</script>
