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
    <div class="w-100 d-flex mb-4">
      <h4 class="fw-semibold my-auto">Settings</h4>
      <div class="ms-auto my-forms mb-0 my-auto search-input">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="search" class="form-control" placeholder="Search">
      </div>
    </div>
    
    <nav class="w-100 d-flex mb-4 settings-tab">
      <ul class="nav nav-pills">
        <li class="nav-item">
          <a href="#" data-bs-toggle="tab" class="nav-link active">My details</a>
        </li>
        <li class="nav-item">
          <a href="#" data-bs-toggle="tab" class="nav-link">Password</a>
        </li>
        <li class="nav-item">
          <a href="#" data-bs-toggle="tab" class="nav-link">Team</a>
        </li>
        <li class="nav-item">
          <a href="#" data-bs-toggle="tab" class="nav-link">Permissiona</a>
        </li>
      </ul>
    </nav>

    <section class="mb-4">
      <div class="w-100 d-flex mb-3">
        <div>
          <h6 class="my-auto fw-semibold">Profile</h6>
          <small class="text-muted">Update your photo and personal details here.</small>
        </div>
        <div class="ms-auto my-auto">
          <button class="btn p-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.settings-tab .nav-link {
  color: #667085;
}
.settings-tab .nav-link.active {
  color: #FFF;
  background-color: var(--thm-primary);
}
</style>