<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Transactions - SendMonee',
});
</script>

<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <div class="w-100 d-flex mb-5">
      <h4 class="fw-semibold my-auto">Transactions</h4>
      <div class="ms-auto my-auto">
        <button class="btn btn-sm me-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="dropdown d-inline-block me-3">
          <button class="btn bg-cyan btn-sm px-3" data-bs-toggle="dropdown" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 10H15M2.5 5H17.5M7.5 15H12.5" stroke="#016D77" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-2 my-auto">Filters</span>
          </button>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">USD</a></li>
            <li><a class="dropdown-item" href="#">NGN</a></li>
            <li><a class="dropdown-item" href="#">CAD</a></li>
            <li><a class="dropdown-item" href="#">GBP</a></li>
          </ul>
        </div>
        <button class="btn border btn-sm px-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.66797 14.1667L10.0013 17.5M10.0013 17.5L13.3346 14.1667M10.0013 17.5V10M16.668 13.9524C17.6859 13.1117 18.3346 11.8399 18.3346 10.4167C18.3346 7.88536 16.2826 5.83333 13.7513 5.83333C13.5692 5.83333 13.3989 5.73833 13.3064 5.58145C12.2197 3.73736 10.2133 2.5 7.91797 2.5C4.46619 2.5 1.66797 5.29822 1.66797 8.75C1.66797 10.4718 2.36417 12.0309 3.49043 13.1613" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="ps-2 my-auto">Export</span>
        </button>
      </div>
    </div>

    <section class="w-100 mb-4">
      <div class="row mb-4">
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Transactions</small>
            <h4 class="fw-semibold m-0">2,420</h4>
          </div>
        </div>
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Volume</small>
            <h4 class="fw-semibold m-0">$10,210,000</h4>
          </div>
        </div>
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Revenue</small>
            <h4 class="fw-semibold m-0">$10,210,000</h4>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Completed transactions</small>
            <h4 class="fw-semibold m-0">2,420</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Pending transactions</small>
            <h4 class="fw-semibold m-0">1,210</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Failed transactions</small>
            <h4 class="fw-semibold m-0">316</h4>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-4">
      <div class="w-100 d-flex border-bottom py-2 mb-1">
        <div>
          <h6 class="my-auto fw-semibold">Recent transactions</h6>
          <small class="text-muted">View recent transactions details here.</small>
        </div>
        <div class="ms-auto my-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="w-100 border rounded-3 p-3">
        <table class="table small">
          <thead>
            <tr>
              <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Date</span></th>
              <th>Sender</th>
              <th>Recipient</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
              <td>Olamilekan Daniel</td>
              <td>Deji Smith</td>
              <td>₦350.74</td>
              <td><span class="bg-success-light text-success rounded px-1">Successful</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
              <td>Olamilekan Daniel</td>
              <td>Deji Smith</td>
              <td>₦350.74</td>
              <td><span class="bg-success-light text-success rounded px-1">Successful</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
              <td>Olamilekan Daniel</td>
              <td>Deji Smith</td>
              <td>₦350.74</td>
              <td><span class="bg-warning-light text-warning rounded px-1">pending</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
              <td>Olamilekan Daniel</td>
              <td>Deji Smith</td>
              <td>₦350.74</td>
              <td><span class="bg-success-light text-success rounded px-1">Successful</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
              <td>Olamilekan Daniel</td>
              <td>Deji Smith</td>
              <td>₦350.74</td>
              <td><span class="bg-success-light text-success rounded px-1">Successful</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
              <td>Olamilekan Daniel</td>
              <td>Deji Smith</td>
              <td>₦350.74</td>
              <td><span class="bg-warning-light text-warning rounded px-1">pending</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

  </div>
</template>

<style scoped>

</style>