<template>
  <div id="confirmModal" aria-hidden="true" aria-labelledby="confirmModalLabel" class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-md">
      <div class="modal-content border-0 shadow-sm">
        <div class="d-flex justify-content-between align-items-center mx-2 py-4">
          <h5 id="confirmModalLabel" class="modal-title mx-2">آیا از حذف وام درخواستی اطمینان دارید؟ </h5>
          <font-icon aria-label="بستن" class="mx-2" color="#837AD6" data-bs-dismiss="modal" name="times-circle"
                     size="35" type="regular"></font-icon>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-6 my-2">
              <button class="btn btn-outline-primary btn-lg d-block w-100 font-size-14" data-bs-target="#confirmModal"
                      data-bs-toggle="modal">
                حذف نکن
              </button>
            </div>
            <div class="col-sm-6 my-2">
              <button class="btn btn-danger btn-lg d-block w-100 font-size-14">
                <font-icon class="mb-3" color="#FFF" name="trash" size="20" type="regular"/>
                حذف کن
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>

</style>