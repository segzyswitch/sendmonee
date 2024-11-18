<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Marketplace (P2P) - SendMonee',
});
</script>

<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <div class="w-100 d-flex mb-5">
      <h4 class="fw-semibold my-auto">Marketplace (P2P)</h4>
    </div>

    <section class="w-100 mb-5">
      <div class="row">
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total wallets</small>
            <h4 class="fw-semibold m-0">2,420</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Active wallets</small>
            <h4 class="fw-semibold m-0">1,210</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Inactive wallets</small>
            <h4 class="fw-semibold m-0">316</h4>
          </div>
        </div>
      </div>
    </section>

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
          <button class="btn btn-sm btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10.0013 4.16699V15.8337M4.16797 10.0003H15.8346" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-1">Add</span>
          </button>
        </div>
      </div>
      <ul class="nav nav-pills mp-pills mb-3">
        <li class="nav-item">
          <a href="#" class="nav-link active">All trades</a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">Active</a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">Inactive</a>
        </li>
      </ul>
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
.mp-pills .nav-link {
  background-color: #FFF;
  color: #344054;
}
.mp-pills .nav-link.active {background-color: var(--thm-light);}
</style>