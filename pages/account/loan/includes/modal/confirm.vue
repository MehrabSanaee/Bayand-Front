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
              <button class="btn btn-danger btn-lg d-block w-100 font-size-14" @click="onConfirmDelete" :disabled="isLoading">
                <font-icon class="mb-3" color="#FFF" name="trash" size="20" type="regular"/>
                <span v-if="!isLoading">حذف کن</span>
                <span v-else>در حال حذف...</span>
              </button>
            </div>
            <div class="col-sm-12 my-2">
              <div class="alert alert-warning border-0 d-flex align-items-start justify-content-between"
                   role="alert">
                <font-icon color="#FFC107" class="mt-1" name="info-circle" size="25" type="regular"/>
                <span class="px-3 font-size-12">در صورت حذف وام ، هزینه‌های پرداختی به استثنای هزینه زیرساخت قابل بازگشت نیست.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['deleted']);
const config = useRuntimeConfig();
const auth = useAuthStore();
const router = useRouter();
const isLoading = ref(false);

const onConfirmDelete = async () => {
  try {
    if (isLoading.value) return;
    isLoading.value = true;
    await $fetch('/balon/deleteRequest', {
      baseURL: config.public.apiBaseUrl,
      method: 'POST',
      headers: { 'Authorization': `Bearer ${auth.getToken()}` }
    });
    // Close modal and notify parent to refresh specific sections
    if (process.client) {
      const modalEl = document.getElementById('confirmModal');
      // @ts-ignore - bootstrap may be globally available
      const ModalCtor = window.bootstrap?.Modal;
      if (modalEl && ModalCtor) {
        // @ts-ignore
        const instance = ModalCtor.getInstance(modalEl) || new ModalCtor(modalEl);
        instance?.hide?.();
      } else if (modalEl) {
        modalEl.setAttribute('aria-hidden', 'true');
        modalEl.classList.remove('show');
      }
      // Ensure lingering backdrop/body state is cleaned up
      document.querySelectorAll('.modal-backdrop').forEach((el) => el.parentNode?.removeChild(el));
      document.body.classList.remove('modal-open');
      document.body.style.removeProperty('paddingRight');
    }
    emit('deleted');
  } catch (e) {
    // optional: show a simple alert
    if (process.client) {
      alert('خطا در حذف درخواست. لطفا دوباره تلاش کنید.');
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>

</style>