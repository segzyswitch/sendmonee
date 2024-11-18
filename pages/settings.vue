<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Settings - SendMonee',
});
</script>

<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <div class="w-100 d-flex mb-5">
      <h4 class="fw-semibold my-auto">Settings</h4>
      <div class="ms-auto my-forms mb-0 my-auto search-input">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="search" class="form-control" placeholder="Search">
      </div>
    </div>

    <section class="mb-4">
      <div class="w-100 d-flex mb-3">
        <div>
          <h6 class="my-auto fw-semibold">Wallet history</h6>
          <small class="text-muted">View wallets listed on the marketplace.</small>
        </div>
        <div class="ms-auto my-auto">
          <button class="btn btn-sm btn-default me-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M6.66797 14.1667L10.0013 17.5M10.0013 17.5L13.3346 14.1667M10.0013 17.5V10M16.668 13.9524C17.6859 13.1117 18.3346 11.8399 18.3346 10.4167C18.3346 7.88536 16.2826 5.83333 13.7513 5.83333C13.5692 5.83333 13.3989 5.73833 13.3064 5.58145C12.2197 3.73736 10.2133 2.5 7.91797 2.5C4.46619 2.5 1.66797 5.29822 1.66797 8.75C1.66797 10.4718 2.36417 12.0309 3.49043 13.1613" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-1">Download CSV</span>
          </button>
          <RouterLink to="/marketplace/new" class="btn btn-sm btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10.0013 4.16699V15.8337M4.16797 10.0003H15.8346" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-1">Add</span>
          </RouterLink>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.mp-pills {
  border: 1px solid #D0D5DD;
  border-radius: 8px;
  overflow: auto;
}
.mp-pills .nav-link {
  background-color: #FFF;
  color: #344054;
  border-radius: 0;
}
.mp-pills .nav-item:not(:last-child) .nav-link { border-right:1px solid #D0D5DD!important; }
.mp-pills .nav-link.active {background-color: var(--thm-light);}
</style>