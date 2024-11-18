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
    </div>

    <section class="w-100 mb-4">
      <div class="row mb-4">
        <div class="col-sm-6">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Transactions</small>
            <h4 class="fw-semibold m-0">2,420</h4>
          </div>
        </div>
        <div class="col-sm-6">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Volume</small>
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