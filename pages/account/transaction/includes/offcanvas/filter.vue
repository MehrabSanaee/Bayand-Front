<template>
  <div class="offcanvas offcanvas-bottom offcanvas-item fade" id="filter" tabindex="-1" aria-labelledby="filterLabel" style="width: 100% !important;">
    <div class="d-flex justify-content-between align-items-center mx-2 px-2 py-4">
      <h6 class="offcanvas-title mx-2" id="filterLabel">فیلتر ها</h6>
      <font-icon aria-label="Close" color="#837AD6" data-bs-dismiss="offcanvas" name="times-circle" size="30"
                 type="regular"></font-icon>
    </div>
    <div class="offcanvas-body py-3 px-3">
      <div class="row">
        <div class="col-sm-12 my-3">
          <label class="font-size-14 fw-bold d-block w-100" for="number">نوع وام:</label>
          <div
              class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-inline-flex my-2 align-items-center justify-content-between">
            <font-icon class="mx-1" color="#3022BB" name="check-circle" size="25" type="filled"/>
            <span class="mx-1">طرح مهربانی</span>
            <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
          </div>
          <div
              class="badge disabled mx-2 bg-white border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-inline-flex my-2 align-items-center justify-content-between">
            <span class="mx-1"> طرح مهربانی</span>
            <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
          </div>
          <div
              class="badge disabled mx-2 bg-white border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-inline-flex my-2 align-items-center justify-content-between">
            <span class="mx-1"> طرح مهربانی ملت 1</span>
            <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
          </div>
        </div>
        <div class="col-sm-12 my-3 d-flex align-items-center justify-content-start">
          <label class="font-size-14 fw-bold w-100-px" for="number">نوع تراکنش:</label>
          <div
              class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-inline-flex my-2 align-items-center justify-content-between">
            <font-icon class="mx-1" color="#3022BB" name="check-circle" size="25" type="filled"/>
            <span class="mx-1">واریز</span>
            <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
          </div>
          <div
              class="badge mx-2 bg-light border border-1 text-dark rounded-pill fw-bold border-primary-subtle d-inline-flex my-2 align-items-center justify-content-between">
            <font-icon class="mx-1" color="#3022BB" name="check-circle" size="25" type="filled"/>
            <span class="mx-1">برداشت </span>
            <font-icon class="mx-1" color="#837AD6" name="times-circle" size="25" type="regular"/>
          </div>
        </div>
        <div class="col-sm-12 my-3">
          <div class="row">
            <div class="col-sm-12">
              <h6>انتخاب تاریخ:</h6>
            </div>
            <div class="col-sm-12 px-3 d-flex align-items-center justify-content-end">
              <span class="font-size-14">از:</span>
              <div class="input-group border border-1 rounded mx-2 w-200-px" style="padding: 2px;">
                      <span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">
                        <font-icon color="#DDD" name="calendar" size="25" type="regular"></font-icon>
                      </span>

                <input id="date-from"  v-model="meta.date.from" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">

                <date-picker
                    v-model="meta.date.from"
                    :display-format="'jYYYY/jMM/jDD'"
                    custom-input="#date-from"
                    color="#3022BB"
                />
              </div>
              <span>تا</span>
              <div class="input-group border border-1 rounded mx-2 w-200-px" style="padding: 2px;">
                      <span id="basic-addon1" class="input-group-text rounded-0 rounded-end border-0 bg-transparent">
                        <font-icon color="#DDD" name="calendar" size="25" type="regular"></font-icon>
                      </span>
                <input id="date-to"  v-model="meta.date.to" class="form-control form-control-lg font-size-14 rounded-0 rounded-start border-0" type="text">

                <date-picker
                    v-model="meta.date.to"
                    :display-format="'jYYYY/jMM/jDD'"
                    custom-input="#date-to"
                    color="#3022BB"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-3">
          <button class="btn btn-primary py-2 d-block w-100" type="button">اعمال فیلتر</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const meta = reactive({
  filter: '',
  date: {
    from: '',
    to: ''
  }
})
</script>

<style scoped>

</style>