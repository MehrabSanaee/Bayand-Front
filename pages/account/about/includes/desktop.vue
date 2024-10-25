<template>
  <div class="container mt-5">
    <div class="row d-flex align-items-center justify-content-center">
      <div class="col-md-10">
        <div class="card p-4">
          <div class="row">
            <div class="col-md-6 d-flex flex-column justify-content-between">
              <h5 class="card-title">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ
              </h5>
              <p class="card-text ">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط
                فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.
              </p>
              <address class="mt-3">
                <p>
                  تهران، خیابان تهران، کوچه تهران، پلاک 5<br>
                  تلفن: 021-12345678<br>
                  ایمیل: lendtech@gmail.com<br>
                  اینستا: lendtech
                </p>
              </address>
            </div>
            <div class="col-md-6">
              <img src="/public/images/shapes/man.svg" alt="Image" class="img-fluid">
            </div>
          </div>
        </div>
      </div>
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
