<template>
  <div class="container">
    <div class="row">
      <div class="col-4 my-2">
        <button class="btn btn-light bg-light border-light d-blcok w-100">
          <div class="d-flex align-items-center justify-content-start">
            <font-icon name="filter" size="25" color="#222" type="regular" class="mx-2"/>
            فیلتر
          </div>
        </button>
      </div>
      <div class="col-8 my-2">
        <div class="input-group border border-1 border-light rounded mb-3">
          <input
              type="search"
              class="form-control bg-white font-size-12 border-0 py-2"
              style="border-radius: 0 .5rem .5rem 0"
              placeholder="عبارت مورد نظر را بنویسید."
          />
          <span class="input-group-text bg-white border-0" style="border-radius: .5rem 0 0 .5rem" id="basic-addon1">
                    <font-icon
                        color="#222"
                        class=""
                        name="search"
                        size="20"
                        type="regular"
                    />
                  </span>
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col d-flex align-items-center justify-content-between">
        <button class="btn btn-primary py-2 d-block w-100" type="button" data-bs-toggle="offcanvas" data-bs-target="#categoryModal" aria-controls="offcanvasBottom">
          انتخاب دسته بندی
        </button>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-3 my-3">
        <shop :show="false" image="/images/store.png" text="جین وست">
          <div class="row">
            <div class="col-sm-12">
              <p>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون
                بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
              </p>
            </div>
            <div class="col-sm-12">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-18 py-2">خرید</button>
            </div>
          </div>
        </shop>
      </div>
      <div class="col-sm-3 my-3">
        <shop :show="false" image="/images/store.png" text="جین وست">
          <div class="row">
            <div class="col-sm-12">
              <p>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون
                بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
              </p>
            </div>
            <div class="col-sm-12">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-18 py-2">خرید</button>
            </div>
          </div>
        </shop>
      </div>
    </div>
  </div>
  <modal-category />
</template>

<script setup>
import modalCategory from '~/pages/account/store/index/includes/offcanvas/category.vue'

defineProps({
  data: Object,
});

const router = useRouter();

</script>

