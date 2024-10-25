<template>
  <!-- Modal -->
  <div id="imageModal" aria-hidden="true" aria-labelledby="imageModalLabel" class="modal fade"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="imageModalLabel" class="modal-title fw-bold">ارسال تصویر رو و پشت کارت ملی</h6>
          <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="modal" name="times-circle" size="30"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-6">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="card">
                    <div class="card-body py-4 d-flex align-items-center justify-content-center">
                      <font-icon name="plus-circle" color="#837AD6" type="regular" size="25"/>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-center my-1">
                  <span class="font-size-10">تصویر روی کارت ملی به صورت کامل</span>
                </div>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="row">
                <div class="col-sm-12 my-2">
                  <div class="card">
                    <div class="card-body py-4 d-flex align-items-center justify-content-center">
                      <font-icon name="plus-circle" color="#837AD6" type="regular" size="25"/>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 d-flex align-items-center justify-content-center my-1">
                  <span class="font-size-10">تصویر پشت کارت ملی به صورت کامل</span>
                </div>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-14">ارسال</button>
            </div>
            <div class="col-sm-12 my-2">
              <div class="alert alert-warning border-0 shadow-sm d-flex align-items-start justify-content-center"
                   role="alert">
                <font-icon color="#F57C00" class="mt-1" name="info-circle" size="25" type="regular"/>
                <span class="px-3 font-size-14">تصاویر به صورت واضح و با کیفیت مطلوب ارسال شوند. حداکثر حجم عکس ها 5Mb باشد.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>
