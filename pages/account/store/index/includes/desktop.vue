<template>
  <div class="container">
    <div class="row">
      <div class="col-sm-12">
        <div
            class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4"
            role="alert"
        >
          <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
          <span class="px-3 font-size-14"
          >لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز</span
          >
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-12  d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center justify-content-around">
          <label for="number" class="font-size-14 fw-bold w-50-px"> نوع:</label>
          <button class="btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle">
            <font-icon color="#3022BB" name="check-circle" size="20"/>
            آنلاین
          </button>
          <button class="btn border-1 mx-1 btn-outline-primary btn-sm font-size-14 bg-primary-subtle ms-4">
            <font-icon color="#3022BB" name="check-circle" size="20"/>
            حضوری
          </button>
          <label for="number" class="font-size-14 fw-bold w-150-px">پذیرنده وام های فعال :</label>
          <select class="w-70-px rounded py-2 text-center" id="number">
            <option value="all">همه</option>
            <option value="">اعتبار ها</option>
            <option value="">مهربانی ملت 2</option>
            <option value="">مهربانی ملت 3</option>
          </select>
        </div>
        <div class="input-group border border-1 border-light rounded mb-3 w-25">
          <input
              type="search"
              class="form-control bg-white border-0 py-3"
              style="border-radius: 0 .5rem .5rem 0"
              placeholder="فروشگاه مورد نظر را جستجو کنید."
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
        <button class="btn btn-primary h-75 w-100" type="button" data-bs-toggle="modal" data-bs-target="#categoryModal">
          انتخاب دسته بندی
        </button>
      </div>
      <div class="col d-flex align-items-center justify-content-between border border-1 rounded mx-2">
        <h6 class="fw-bold mt-2">گردشگری</h6>
        <img src="/public/images/account-store/1.png" alt="">
      </div>
      <div class="col d-flex align-items-center justify-content-between border border-1 rounded mx-2">
        <h6 class="fw-bold mt-2">گردشگری</h6>
        <img src="/public/images/account-store/2.png" alt="">
      </div>
      <div class="col d-flex align-items-center justify-content-between border border-1 rounded mx-2">
        <h6 class="fw-bold mt-2">گردشگری</h6>
        <img src="/public/images/account-store/3.png" alt="">
      </div>
      <div class="col d-flex align-items-center justify-content-between border border-1 rounded mx-2">
        <h6 class="fw-bold mt-2">گردشگری</h6>
        <img src="/public/images/account-store/4.png" alt="">
      </div>
      <div class="col d-flex align-items-center justify-content-between border border-1 rounded mx-2">
        <h6 class="fw-bold mt-2">گردشگری</h6>
        <img src="/public/images/account-store/5.png" alt="">
      </div>
      <div class="col d-flex align-items-center justify-content-between border border-1 rounded mx-2">
        <h6 class="fw-bold mt-2">گردشگری</h6>
        <img src="/public/images/account-store/6.png" alt="">
      </div>
    </div>
    <div class="row">
      <div class="col-sm-3">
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
      <div class="col-sm-3">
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
import modalCategory from '~/pages/account/store/index/includes/modal/category.vue'
defineProps({
  data: Object,
});

const router = useRouter();

</script>

