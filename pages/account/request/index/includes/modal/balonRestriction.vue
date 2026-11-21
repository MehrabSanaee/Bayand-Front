<template>
  <!-- Modal -->
  <div id="balonRestrictionModal" v-if="showModal" @close="showModal = false" aria-hidden="true"
       aria-labelledby="balonRestrictionModalLabel"
       class="modal fade show"
       style="display: block;background: rgba(0, 0, 0, 0.1);"
       tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-sm border-0">
        <div class="modal-header border-0 d-flex align-items-center justify-content-between">
          <h6 id="balonRestrictionModalLabel" class="modal-title fw-bold">محدودیت موقت</h6>
          <font-icon aria-label="Close" color="#837AD6" @click="closeModal" name="times-circle" size="30"
                     data-bs-dismiss="modal"
                     type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-12 my-3 d-flex align-items-center justify-content-center">
              <font-icon color="#F57C00" name="triangle-exclamation" size="60" type="regular"/>
            </div>
            <div class="col-sm-12 my-2">
              <div class="alert alert-warning border-0 d-flex align-items-start justify-content-center"
                   role="alert">
                <span class="px-3 font-size-14">به دلیل محدودیت های اعمال شده از سمت بانک در حال حاظر امکان ثبت درخواست وجود ندارد و پس از رفع محدودیت ها امکان ثبت درخواست فراهم میگردد.</span>
              </div>
            </div>
            <div class="col-sm-12 my-2">
              <button class="btn btn-primary btn-lg d-block w-100 font-size-14" @click="closeModal">
                متوجه شدم
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  showModal: Boolean,
  closeModal: Function,
});
</script> 