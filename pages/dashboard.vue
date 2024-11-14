<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Dashboard - SendMonee',
});
</script>


<template>
<<<<<<< HEAD
  <div class="bg-white h-100 page-wrapper px-4 py-5">
=======
  <div class="bg-white page-wrapper px-4 py-5">
>>>>>>> 74ab1abf4afd94e853bfa167f77bfbd085e669f7
    <div class="w-100 d-flex mb-5">
      <h2 class="fw-semibold my-auto">Welcome, Admin</h2>
      <div class="my-forms mb-0 ms-auto my-auto search-input">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="search" class="form-control" placeholder="Search">
      </div>
    </div>

<<<<<<< HEAD
    <div class="row mb-4">
      <div class="col-4">
        <div class="w-100 shadow-sm border round-12 p-3">
          <small class="text-muted d-block mb-1">Total Users</small>
          <h4 class="fw-semibold m-0">2,420</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow-sm border round-12 p-3">
          <small class="text-muted d-block mb-1">Active Users</small>
          <h4 class="fw-semibold m-0">1,210</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow-sm border round-12 p-3">
          <small class="text-muted d-block mb-1">New sign-ups</small>
          <h4 class="fw-semibold m-0">316</h4>
        </div>
      </div>
    </div>
    <div class="row mb-5">
      <div class="col-4">
        <div class="w-100 shadow-sm border round-12 p-3">
          <small class="text-muted d-block mb-1">Total Transactions</small>
          <h4 class="fw-semibold m-0">20,420</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow-sm border round-12 p-3">
          <small class="text-muted d-block mb-1">Pending Transactions</small>
          <h4 class="fw-semibold m-0">50</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow-sm border round-12 p-3">
          <small class="text-muted d-block mb-1">Total Revenue</small>
          <h4 class="fw-semibold m-0">$100,000</h4>
        </div>
      </div>
    </div>

    <div class="w-100 d-flex border-bottom py-2 mb-1">
      <h6 class="my-auto fw-semibold">Recent transactions</h6>
      <div class="ms-auto">
        <button class="btn btn-sm btn-default me-3">Download</button>
        <button class="btn btn-sm btn-primary">View all</button>
      </div>
    </div>
    <div class="w-100 border rounded-3 p-3 mb-4">
      <table class="table">
        <thead>
          <tr>
            <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Date</span></th>
            <th>Buyer</th>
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
            <td><span class="bg-success-light text-success">Successful</span></td>
            <td><a href="javascript:void(0)" class="text-warning">View</a></td>
          </tr>
          <tr>
            <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">May 5, 4:20 PM</span></td>
            <td>Olamilekan Daniel</td>
            <td>Deji Smith</td>
            <td>₦350.74</td>
            <td><span class="bg-warning-light text-warning">pending</span></td>
            <td><a href="javascript:void(0)" class="text-warning">View</a></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="w-100 d-flex border-bottom py-2 mb-3">
      <h6 class="my-auto fw-semibold">Recent activity</h6>
      <div class="ms-auto">
        <button class="btn btn-sm btn-default me-3">Download</button>
        <button class="btn btn-sm btn-primary">View all</button>
      </div>
    </div>
    <div class="row">
      <div class="col-6">
        <div class="w-100 activity-item px-5 d-flex">
          <div class="img">
            <img src="/img/dashboard/avatar-1.png" alt="avatar" />
            <span class="indicator"></span>
          </div>
          <div class="w-100 ps-2">
            <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
            <span>Logged in</span>
          </div>
        </div>
        <div class="w-100 activity-item px-5 d-flex">
          <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
          <div class="w-100 ps-2">
            <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
            <span>Logged in</span>
          </div>
        </div>
        <div class="w-100 activity-item px-5 d-flex">
          <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
          <div class="w-100 ps-2">
            <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
            <span>Logged in</span>
          </div>
        </div>
      </div>
      <div class="col-6">
        <div class="w-100 activity-item px-5 d-flex">
          <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
          <div class="w-100 ps-2">
            <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
            <span>Logged in</span>
          </div>
        </div>
        <div class="w-100 activity-item px-5 d-flex">
          <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
          <div class="w-100 ps-2">
            <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
            <span>Logged in</span>
          </div>
        </div>
        <div class="w-100 activity-item px-5 d-flex">
          <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
          <div class="w-100 ps-2">
            <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
            <span>Logged in</span>
          </div>
        </div>
      </div>
    </div>
=======
    <section class="mb-5">
      <div class="row mb-4">
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Users</small>
            <h4 class="fw-semibold m-0">2,420</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Active Users</small>
            <h4 class="fw-semibold m-0">1,210</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">New sign-ups</small>
            <h4 class="fw-semibold m-0">316</h4>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Transactions</small>
            <h4 class="fw-semibold m-0">20,420</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Pending Transactions</small>
            <h4 class="fw-semibold m-0">50</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Revenue</small>
            <h4 class="fw-semibold m-0">$100,000</h4>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-4">
      <div class="w-100 d-flex border-bottom py-2 mb-1">
        <h6 class="my-auto fw-semibold">Recent transactions</h6>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="w-100 border rounded-3 p-3">
        <table class="table small">
          <thead>
            <tr>
              <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Date</span></th>
              <th>Buyer</th>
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
              <td><span class="bg-warning-light text-warning rounded px-1">pending</span></td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section>
      <div class="w-100 d-flex border-bottom py-2 mb-3">
        <h6 class="my-auto fw-semibold">Recent activity</h6>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="row">
        <div class="col-6">
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img">
              <img src="/img/dashboard/avatar-1.png" alt="avatar" />
              <span class="indicator"></span>
            </div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
        </div>
      </div>
    </section>
>>>>>>> 74ab1abf4afd94e853bfa167f77bfbd085e669f7
  </div>
</template>

<style scoped>
.activity-item {
  font-size: 14px;
  margin-bottom: 20px;
}
.activity-item .img {
  position: relative;
}
.activity-item .img:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 2px;
  background-color: #EAECF0;
  left: 20px;
  z-index: 0;
  top: 100%;
}
.activity-item .indicator {
  width: 8px;
  height: 8px;
  display: block;
  position: absolute;
  background-color: green;
  border-radius: 50%;
  right: 0;
  bottom: 5px;
}
</style>