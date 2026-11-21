<template>
  <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
    <div>
      <header class="account">
        <div class="container-fluid">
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
                  <a class="nav-link header-nav-item d-flex align-items-center text-dark"
                     href="#" role="button"
                     @click="toggleDropdown">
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
                  <ul class="dropdown-menu dropdown-menu-end" :class="{ 'show': isDropdownOpen }">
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
                      class="text-white d-flex align-items-center justify-content-center w-50-px menu-btn"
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
        <div class="offcanvas-body px-3">
          <div class="row" style="overflow-y: scroll;">
            <div class="col-12 my-2">
              <a class="d-flex align-items-center text-dark" href="#">
                <font-icon class="mx-3" color="#837AD6" name="user-circle" size="50" type="regular"/>

                <div class="d-flex align-items-start justify-content-center flex-column">
                  <p class="mb-2">
                        <span>
                                              {{user.fname}} عزیز خوش آمدی
                        </span>
                  </p>
                  <p class="m-0 number-format">{{user.phone}}</p>
                </div>
              </a>
            </div>
            <!--            <div class="col-12 px-2 my-2">-->
            <!--              <div-->
            <!--                  class="alert alert-info border border-2 border-info border-dashed bg-info-subtle d-flex align-items-start justify-content-center"-->
            <!--                  role="alert">-->
            <!--                <div class="row">-->
            <!--                  <div class="col-12 mb-2 d-flex align-items-center justify-content-between">-->
            <!--                    <span class="font-size-15 text-primary fw-bold">اعتبار خرید بدون بهره</span>-->
            <!--                    <span class="font-size-10 text-primary">-->
            <!--                    استفاده کنید-->
            <!--                    <i class="fa fa-chevron-left align-middle font-size-8"></i>-->
            <!--                  </span>-->
            <!--                  </div>-->
            <!--                  <div class="col-12 d-flex align-items-center justify-content-center">-->
            <!--                  <span class="font-size-20 fw-bold text-dark">-->
            <!--                    {{ $helper.getCurrency(100000000) }}-->
            <!--                    ریال-->
            <!--                  </span>-->
            <!--                  </div>-->
            <!--                </div>-->
            <!--              </div>-->
            <!--            </div>-->
            <!--            <div class="col-12 px-2 my-2">-->
            <!--              <div-->
            <!--                  class="alert alert-success border border-2 border-success border-dashed bg-success-subtle d-flex align-items-start justify-content-center"-->
            <!--                  role="alert">-->
            <!--                <div class="row">-->
            <!--                  <div class="col-12 mb-2 d-flex align-items-center justify-content-between">-->
            <!--                    <span class="font-size-15 text-primary fw-bold">اعتبار وام</span>-->
            <!--                    <span class="font-size-10 text-primary">-->
            <!--                    استفاده کنید-->
            <!--                    <i class="fa fa-chevron-left align-middle font-size-8"></i>-->
            <!--                  </span>-->
            <!--                  </div>-->
            <!--                  <div class="col-12 d-flex align-items-center justify-content-center">-->
            <!--                  <span class="font-size-20 fw-bold text-dark">-->
            <!--                    ریال-->
            <!--                  </span>-->
            <!--                  </div>-->
            <!--                </div>-->
            <!--              </div>-->
            <!--            </div>-->
            <div class="col-12 my-2">
              <ul class="list-group p-0 w-100">
                <li
                    v-for="(item,index) in data.navItems" :key="index"
                    class="list-group-item fw-bold border-0 rounded-0 px-2 p-0"
                    style="cursor: pointer;">
                  <nuxt-link :class="[{'btn-link': !item.routes.includes(route.path)},{'btn-primary': item.routes.includes(route.path)}]"
                             :to="item.path"
                             class="btn d-block w-100 text-end"
                             @click="changeMenu">
                    <font-icon :color="item.routes.includes(route.path) ? '#FFF' : '#837AD6'" :name="item.icon"
                               class="align-middle"
                               size="30" type="regular"/>
                    <span
                        :class="[{ 'text-white': item.routes.includes(route.path) },{ 'text-primary': !item.routes.includes(route.path)  }]"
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
    </div>
  </template>
</template>

<script setup>
import {onMounted, ref} from 'vue';
import {useAuthStore} from '~/stores/auth'; // Pinia auth store
const auth = useAuthStore();
const user = computed(() => auth.fetchUser() || { fname: '', phone: '' });
const {$helper, $windowSize} = useNuxtApp();
const isDropdownOpen = ref(false);

const route = useRoute();

const data = reactive({
  loaded: false,
  modalShow: false,
  menu: false,
  navItems: [
    {
      path: '/account',
      title: 'خانه',
      icon: 'home',
      routes: ['/account']
    },
    {
      path: '/account/edit',
      title: 'حساب کاربری',
      icon: 'user',
      routes: ['/account/edit']
    },
    {
      path: '/account/request',
      title: 'درخواست وام',
      icon: 'money-bill-plus',
      routes: ['/account/request','/account/request/create' , '/account/request/balon']
    },
    {
      path: '/account/loan',
      title: 'وام های من',
      icon: 'money-bills',
      routes: ['/account/loan']
    },
    {
      path: '/account/install',
      title: 'قسط های من',
      icon: 'money-bill-minus',
      routes: ['/account/install']
    },
    {
      path: '/account/wallet',
      title: 'اعتبار',
      icon: 'briefcase-money',
      routes: ['/account/wallet']
    },
    {
      path: '/account/CPG',
      title: 'فاکتور ها',
      icon: 'briefcase-money',
      routes: ['/account/CPG']
    },
    {
      path: '/account/store',
      title: 'فروشگاه ها',
      icon: 'store',
      routes: ['/account/store']
    },
    // {
    //   path: '/account/transaction',
    //   title: 'تراکنش های من',
    //   icon: 'coin-card-transfer',
    //   routes: ['/account/transaction']
    // },
    {
      path: '/account/ticket',
      title: 'پشتیبانی',
      icon: 'chats-dots',
      routes: ['/account/ticket']
    },
    {
      path: '/account/about',
      title: 'درباره ما',
      icon: 'check-circle',
      routes: ['/account/about'],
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

onMounted(() => {
  if (document.querySelector('body').classList.contains('bg-light')) {
    document.querySelector('body').classList.remove("bg-light")
  }

  // Close dropdown when clicking outside
  document.addEventListener('click', (event) => {
    const dropdown = document.querySelector('.dropdown');
    if (dropdown && !dropdown.contains(event.target)) {
      isDropdownOpen.value = false;
    }
  });
});
const changeMenu = () => {
  let btn = document.getElementsByClassName('menu-btn');
  btn[0].click();
}
const router = useRouter();
// Logout method
const logoutAccount = () => {
  auth.logout(); // Use Pinia store action for logout
  router.push('/auth/login');
};

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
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

.dropdown-menu {
  display: none;
  position: absolute;
  right: 0;
  background: white;
  border: 1px solid rgba(0,0,0,.15);
  border-radius: 0.25rem;
  box-shadow: 0 0.5rem 1rem rgba(0,0,0,.175);
  z-index: 1000;
}

.dropdown-menu.show {
  display: block;
}
</style>
