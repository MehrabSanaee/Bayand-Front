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
        <button
            :class="{
          'btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle' : loanFilter.all ,
          'btn border-1 mx-1 btn-outline-light btn-sm font-size-14 bg-white' : !loanFilter.all
            }"
            @click="selectAll">
          <font-icon v-if="loanFilter.all" color="#3022BB" name="check-circle" size="20"/>
          همه
        </button>
      </div>
      <div class="px-2">
        <button
            :class="{
              'btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle' : loanFilter.CW === true ,
              'btn border-1 mx-1 btn-outline-light btn-sm font-size-14 bg-white' : !loanFilter.CW === true
            }"
            @click="toggleFilter('CW')">
          <font-icon v-if="loanFilter.CW === true" color="#3022BB" name="check-circle" size="20"/>
          اعتبار خرید بدون بهره
        </button>
        <button
            :class="{
              'btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle' : loanFilter.BL ,
              'btn border-1 mx-1 btn-outline-light btn-sm font-size-14 bg-white' : !loanFilter.BL
            }"
            @click="toggleFilter('BL')">
          <font-icon v-if="loanFilter.BL" color="#3022BB" name="check-circle" size="20"/>
          وام بانکی
        </button>
        <button
            :class="{
              'btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle' : loanFilter.VL ,
              'btn border-1 mx-1 btn-outline-light btn-sm font-size-14 bg-white' : !loanFilter.VL
            }"
            @click="toggleFilter('VL')">
          <font-icon v-if="loanFilter.VL" color="#3022BB" name="check-circle" size="20"/>
          وام فروشگاهی
        </button>
      </div>
    </div>
    <div class="col-sm-12 my-2">
      <div class="row">
        <div v-for="(loan , index) in filteredData" :key="index" class="col-sm-3" >
          <loan-item :show="false" image="/images/melat.svg" :price="loan.credit_limit" :text=loan.name>

            <div class="row">
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">حداکثر دروه بازپرداخت:</span>
                <span class="mx-1">{{ loan.payback_period }} ماهه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">میزان بهره:</span>
                <span class="mx-1">{{ loan.interest_rate }} درصد سالیانه</span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-14 fw-bold justify-content-center">
                <span class="mx-1">هزینه زیرساخت:</span>
                <span class="mx-1">{{  $helper.getCurrency(loan.Infrastructure_cost) }} ریال </span>
              </div>
              <div class="col-sm-12 my-2 d-flex align-items-center font-size-13 justify-content-center">
                <span class="mx-1 text-center">
                  {{loan.info}}
                </span>
              </div>
              <div class="col-sm-12 my-2">
                <nuxt-link :to="{path : '/account/request/create' , query : {id : loan.id}}" class="btn btn-primary btn-lg d-block w-100 font-size-13">انتخاب طرح</nuxt-link>
              </div>
            </div>
          </loan-item>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup>
const {$helper , $api} = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();        //Use nuxt.config for get base URL

defineProps({
  data: Object,
});

//? Loan filters type
const loanFilter = reactive({
  all: true,
  BL: false,
  VL: false,
  CW: false
});

//? Get loan data from DB
const { data, pending, error } = await useFetch('/loan/loanList' , {baseURL : config.public.apiBaseUrl});

//? Filter loans functions
const selectAll = () => {
  loanFilter.all = true;
  loanFilter.BL = false;
  loanFilter.VL = false;
  loanFilter.CW = false;
};

const toggleFilter = (filter) => {
  loanFilter.all = false;
  loanFilter[filter] = !loanFilter[filter];

  if (loanFilter.BL === false && loanFilter.CW === false && loanFilter.VL === false){
    loanFilter.all = true;
  }
};

const filteredData = computed(() => {
  if (loanFilter.all) {
    return data.value;
  }

  return data.value.filter((loan) => {
    if (loanFilter.BL && loan.type === 'BL') return true;
    if (loanFilter.VL && loan.type === 'VL') return true;
    if (loanFilter.CW && loan.type === 'CW') return true;
    return false;
  });
});
</script>
