<template>
  <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
    <div>
      <header class="account">
        <div class="container">
          <div class="row d-flex align-items-center justify-content-between">
            <!-- Left side: Logo and Menu -->
            <div class="col d-flex align-items-center justify-content-start">
              <nav class="navbar">
                <div class="navbar-brand ms-5">
                  <nuxt-link to="/">
                    <img alt="Logo" src="/images/logo-text.jpg" style="height: 40px;">
                  </nuxt-link>
                </div>
              </nav>
            </div>

            <!-- Right side: Auth and Province Select -->
            <div class="col d-flex align-items-center justify-content-end">
              <nav class="navbar">
                <div class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle header-nav-item d-flex align-items-center text-dark"
                     data-bs-toggle="dropdown"
                     href="#" role="button">
                    <font-icon class="mx-3" color="#837AD6" name="user-circle" size="50" type="regular"/>

                    <div class="d-flex align-items-start justify-content-center flex-column">
                      <p class="mb-2">
                        <span>
                                               {{user.fname}} عزیز خوش آمدی
                        </span>

                        <font-icon class="mx-1" name="angle-down" size="20" type="filled"/>
                      </p>
                      <p class="m-0 number-format">{{user.phone}}</p>
                    </div>
                  </a>
                  <ul class="dropdown-menu dropdown-menu-end">
                    <li class="my-2">
                      <nuxt-link class="dropdown-item text-end text-dark" to="/account/edit">
                        <font-icon color="#837AD6" name="user-square" size="25" type="regular"></font-icon>
                        حساب کاربری
                      </nuxt-link>
                    </li>
                    <li class="my-4">
                      <button class="btn btn-outline-danger d-block w-100" @click="logoutAccount">
                        <font-icon color="#D32F2F" name="door-closed" size="25" type="regular"></font-icon>
                        خروج از حساب
                      </button>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </div>
  </template>
  <template v-if="$windowSize?.widthCheck(['xs'])">
    <div>
      <div class="container">
        <div class="row fixed-top" style="z-index: 1000;">
          <div class="col-12" style="z-index: 103;">
            <div class="card border-bottom bg-primary "
                 style="border-radius: 0 0 1rem 1rem !important;">
              <div class="card-body d-flex align-items-center justify-content-start py-4">
                <span aria-controls="offcanvasRight"
                      class="text-white d-flex align-items-center justify-content-center w-50-px"
                      data-bs-target="#offcanvasRight" data-bs-toggle="offcanvas">
                  <font-icon color="#FFF" name="menu-right" size="30" type="regular"></font-icon>
                </span>
                <span class="text-white font-size-18 fw-bold px-1">{{ props.title }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="offcanvasRight" aria-labelledby="offcanvasRightLabel" class="offcanvas offcanvas-end shadow-sm"
           tabindex="-1">
        <div class="offcanvas-body">
          <div class="row">
            <div class="col-12 my-2">
              <a class="d-flex align-items-center text-dark" href="#">
                <font-icon class="mx-3" color="#837AD6" name="user-circle" size="50" type="regular"/>

                <div class="d-flex align-items-start justify-content-center flex-column">
                  <p class="mb-2">
                        <span>
                                                   عزیز خوش آمدی.{{user.fname}}
                        </span>
                  </p>
                  <p class="m-0 number-format">09121234567</p>
                </div>
              </a>
            </div>
          </div>
          <div class="col-12 px-2 my-2">
            <div
                class="alert alert-info border border-1 border-info border-dashed bg-info-subtle d-flex align-items-start justify-content-center"
                role="alert">
              <div class="row">
                <div class="col-12 mb-2 d-flex align-items-center justify-content-between">
                  <span class="font-size-15 text-primary fw-bold">اعتبار خرید بدون بهره</span>
                  <span class="font-size-10 text-primary">
                    استفاده کنید
                    <i class="fa fa-chevron-left align-middle font-size-8"></i>
                  </span>
                </div>
                <div class="col-12 d-flex align-items-center justify-content-center">
                  <span class="font-size-20 fw-bold text-dark">
                    {{ $helper.getCurrency(100000000) }}
                    ریال
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 px-2 my-2">
            <div
                class="alert alert-success border border-1 border-success border-dashed bg-success-subtle d-flex align-items-start justify-content-center"
                role="alert">
              <div class="row">
                <div class="col-12 mb-2 d-flex align-items-center justify-content-between">
                  <span class="font-size-15 text-primary fw-bold">اعتبار وام</span>
                  <span class="font-size-10 text-primary">
                    استفاده کنید
                    <i class="fa fa-chevron-left align-middle font-size-8"></i>
                  </span>
                </div>
                <div class="col-12 d-flex align-items-center justify-content-center">
                  <span class="font-size-20 fw-bold text-dark">
                    {{ $helper.getCurrency(100000000) }}
                    ریال
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 my-2">
            <ul class="list-group p-0 w-100">
              <li
                  v-for="(item,index) in data.navItems" :key="index"
                  class="list-group-item fw-bold border-0 rounded-0 px-2"
                  style="cursor: pointer;">
                <nuxt-link :class="[{'btn-link': route.path !== item.path},{'btn-primary': route.path === item.path}]"
                           :to="item.path"
                           class="btn d-block w-100 text-end"
                           @click="changeMenu">
                  <font-icon :color="route.path === item.path ? '#FFF' : '#837AD6'" :name="item.icon"
                             class="align-middle"
                             size="30" type="regular"/>
                  <span
                      :class="[{ 'text-white': route.path === item.path },{ 'text-primary': route.path !== item.path }]"
                      class="me-1 font-size-14">{{ item.title }}</span>
                </nuxt-link>
              </li>
              <li class="list-group-item border-0">
                <button class="btn btn-outline-danger d-block w-100" @click="logoutAccount">
                  <font-icon color="#D32F2F" name="door-closed" size="25" type="regular"></font-icon>
                  خروج از حساب
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </template>
</template>

<script setup>
import {onMounted} from 'vue';
import {useAuthStore} from '~/stores/auth'; // Pinia auth store

const {$helper, $windowSize} = useNuxtApp();

const route = useRoute();

const data = reactive({
  loaded: false,
  modalShow: false,
  menu: false,
  navItems: [
    {
      path: '/account/edit',
      title: 'حساب کاربری',
      icon: 'home'
    },
    {
      path: '/account/wallet',
      title: 'اعتبار',
      icon: 'briefcase-money'
    },
    {
      path: '/account/store',
      title: 'فروشگاه ها',
      icon: 'store'
    },
    {
      path: '/account/transaction',
      title: 'تراکنش های من',
      icon: 'coin-card-transfer'
    },
    {
      path: '/account/ticket',
      title: 'پشتیبانی',
      icon: 'chats-dots'
    },
    {
      path: '/account/about',
      title: 'درباره ما',
      icon: 'check-circle'
    },
  ]
});

const props = defineProps({
  title: {
    type: String,
    default: 'خانه'
  },
  back: {
    type: String,
    default: ''
  }
});
// Auth store
const auth = useAuthStore();
const authStore = useAuthStore();
const user = authStore.getUser();
onMounted(async () => {
  if (document.querySelector('body').classList.contains('bg-light')) {
    document.querySelector('body').classList.remove("bg-light")
  }
});

const changeMenu = () => {
  data.menu = !data.menu;
}

// Logout method
const logoutAccount = () => {
  auth.logout(); // Use Pinia store action for logout
};
</script>

<style scoped>
.header-nav-item {
  padding-left: 25px;
  font-size: 16px;
  cursor: pointer;
}

header.main .header-nav-item .nav-link {
  color: #222 !important;
}

</style>
