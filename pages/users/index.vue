<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'User Management - SendMonee',
});

import { defineComponent, h, reactive } from 'vue';
import type { PropType } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
// Register the necessary chart.js components
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)
// Define a BarChart component using the `Bar` component from vue-chartjs directly
const BarChart = defineComponent({
  name: 'BarChart',
  props: {
    chartData: {
      type: Object as PropType<any>,
      required: true
    },
    chartOptions: {
      type: Object as PropType<any>,
      required: true
    }
  },
  setup(props) {
    return () => h(Bar, { data: props.chartData, options: props.chartOptions })
  }
})
// Reactive chart data and options
const chartData = reactive({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Canada',
      backgroundColor: '#FFD700',
      data: [200, 300, 250, 400, 350, 450, 420, 370, 330, 400, 390, 340]
    },
    {
      label: 'Nigeria',
      backgroundColor: '#006400',
      data: [250, 200, 300, 280, 290, 310, 270, 320, 300, 310, 330, 280]
    },
    {
      label: 'United States',
      backgroundColor: '#87CEEB',
      data: [150, 180, 160, 190, 170, 200, 180, 210, 200, 220, 210, 180]
    },
    {
      label: 'United Kingdom',
      backgroundColor: '#C0C0C0',
      data: [100, 120, 110, 130, 120, 150, 140, 160, 150, 160, 170, 140]
    }
  ]
})

const chartOptions = reactive({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      stacked: true
    },
    y: {
      stacked: true,
      beginAtZero: true,
      max: 1000
    }
  },
  plugins: {
    legend: {
      position: 'top'
    },
    tooltip: {
      enabled: true
    }
  }
})
</script>


<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <header class="w-100 d-flex mb-5">
      <h4 class="fw-semibold my-auto">User Management</h4>
      <RouterLink to="/users/new" class="btn btn-sm btn-primary my-auto ms-auto">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10.0013 12.9167H6.25131C5.08833 12.9167 4.50685 12.9167 4.03368 13.0602C2.96835 13.3834 2.13467 14.217 1.8115 15.2824C1.66797 15.7555 1.66797 16.337 1.66797 17.5M15.8346 17.5V12.5M13.3346 15H18.3346M12.0846 6.25C12.0846 8.32107 10.4057 10 8.33464 10C6.26357 10 4.58464 8.32107 4.58464 6.25C4.58464 4.17893 6.26357 2.5 8.33464 2.5C10.4057 2.5 12.0846 4.17893 12.0846 6.25Z" stroke="#EAEEF0" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="ps-1">Add user</span>
      </RouterLink>
    </header>

    <section class="row mb-4">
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
    </section>

    <section class="row mb-4 pt-2">
      <div class="col-8">
        <div class="w-100">
          <h6 class="mb-2 fw-semibold">Active Users</h6>
          <small class="text-muted d-block w-50 pb-3 border-bottom mb-3">Active users per country in a month.</small>
          <div class="py-3" style="height:250px;">
            <BarChart :chartData="chartData" :chartOptions="chartOptions" />
          </div>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 mb-4">
          <h6 class="mb-2 fw-semibold">Locations</h6>
          <small class="text-muted d-block pb-3 border-bottom">User Demographics based on location</small>
        </div>
        <h3 class="fw-semibold">10.8k</h3>
        <div class="w-100 locations">
          <div class="w-100 d-flex">
            <img src="/public/img/flags/US.png" class="my-auto" alt="US" />
            <div class="w-100 ps-3">
              <p class="mb-0">United States</p>
              <div class="w-100 d-flex">
                <div class="bg-light w-100 my-auto">
                  <div class="p-1 rounded bg-primary w-50"></div>
                </div>
                <span class="ps-2">50%</span>
              </div>
            </div>
          </div>
          <div class="w-100 d-flex">
            <img src="/public/img/flags/NG.png" class="my-auto" alt="NG" />
            <div class="w-100 ps-3">
              <p class="mb-0">Nigeria</p>
              <div class="w-100 d-flex">
                <div class="bg-light w-100 my-auto">
                  <div class="p-1 rounded bg-primary" style="width:30%;"></div>
                </div>
                <span class="ps-2">30%</span>
              </div>
            </div>
          </div>
          <div class="w-100 d-flex">
            <img src="/public/img/flags/GB.png" class="my-auto" alt="GB" />
            <div class="w-100 ps-3">
              <p class="mb-0">United Kingdom</p>
              <div class="w-100 d-flex">
                <div class="bg-light w-100 my-auto">
                  <div class="p-1 rounded bg-primary" style="width:20%;"></div>
                </div>
                <span class="ps-2">20%</span>
              </div>
            </div>
          </div>
          <div class="w-100 d-flex">
            <img src="/public/img/flags/CA.png" class="my-auto" alt="CA" />
            <div class="w-100 ps-3">
              <p class="mb-0">Canada</p>
              <div class="w-100 d-flex">
                <div class="bg-light w-100 my-auto">
                  <div class="p-1 rounded bg-primary" style="width:10%;"></div>
                </div>
                <span class="ps-2">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="w-100">
      <div class="w-100 d-flex border-bottom py-2 mb-3">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold">Users</h6>
          <small class="text-muted">View all users and details</small>
        </div>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="w-100">
        <div class="w-100 bg-light d-flex p-2 mb-2">
          <div class="my-forms mb-0 my-auto search-input">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <input type="search" class="form-control" placeholder="Search">
          </div>
          <div class="dropdown my-forms m-0 ms-auto">
            <button class="btn form-control bg-white border d-flex" type="button"
              data-bs-toggle="dropdown" aria-expanded="false"
              style="min-width:200px;">
              <span>All</span>
              <svg class="ms-auto my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <ul class="dropdown-menu w-100 shadow">
              <li><a class="dropdown-item">Active</a></li>
              <li><a class="dropdown-item">Offline</a></li>
            </ul>
          </div>
        </div>
        <div class="w-100 px-3">
          <table class="table small table-responsive">
            <thead>
              <tr>
                <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Name</span></th>
                <th>Email</th>
                <th>Date joined</th>
                <th>Status</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="d-block">
                  <div class="w-100 d-flex">
                    <input type="checkbox" style="scale:1.1">
                    <div class="w-100 d-flex ps-2">
                      <img src="/public/img/dashboard/avatar-1.png" class="my-auto" alt="user" />
                      <div class="w-100 small ps-2">
                        <span class="d-block">Olamilekan Daniel</span>
                        <span class="text-muted">#001</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td>olamilek@gmail.com</td>
                <td>2024-01-01</td>
                <td>Active</td>
                <td>Nigeria</td>
                <td><router-link to="/users/101" class="text-warning">View</router-link></td>
              </tr>
              <tr>
                <td class="d-flex">
                  <input type="checkbox" style="scale:1.1">
                  <div class="w-100 d-flex ps-2">
                    <img src="/public/img/dashboard/avatar-1.png" class="my-auto" alt="user" />
                    <div class="w-100 small ps-2">
                      <span class="d-block">Olamilekan Daniel</span>
                      <span class="text-muted">#001</span>
                    </div>
                  </div>
                </td>
                <td>olamilek@gmail.com</td>
                <td>2024-01-01</td>
                <td>Active</td>
                <td>Nigeria</td>
                <td><router-link to="/users/101" class="text-warning">View</router-link></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="w-100 table-pagination text-center">
          <button class="btn btn-sm p-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M9.3871 6.2097L9.29289 6.29289L4.29289 11.2929C3.93241 11.6534 3.90468 12.2206 4.2097 12.6129L4.29289 12.7071L9.29289 17.7071C9.68342 18.0976 10.3166 18.0976 10.7071 17.7071C11.0676 17.3466 11.0953 16.7794 10.7903 16.3871L10.7071 16.2929L7.414 12.999L18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11L7.416 10.999L10.7071 7.70711C11.0676 7.34662 11.0953 6.77939 10.7903 6.3871L10.7071 6.29289C10.3466 5.93241 9.77939 5.90468 9.3871 6.2097Z" fill="#7E84A3"/>
            </svg>
          </button>
          <button class="btn btn-sm p-1 px-2">1</button>
          <button class="btn btn-sm p-1 btn-primary px-2">2</button>
          <button class="btn btn-sm p-1 px-2">3</button>
          <button class="btn btn-sm p-1 px-2">4</button>
          <span class="btn btn-sm p-1 px-2">...</span>
          <button class="btn btn-sm p-1 px-2">24</button>
          <button class="btn btn-sm p-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M13.6129 6.2097C13.2206 5.90468 12.6534 5.93241 12.2929 6.29289L12.2097 6.3871C11.9047 6.77939 11.9324 7.34662 12.2929 7.70711L15.5852 11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H15.5852L12.2929 16.2929L12.2097 16.3871C11.9047 16.7794 11.9324 17.3466 12.2929 17.7071C12.6834 18.0976 13.3166 18.0976 13.7071 17.7071L18.7071 12.7071L18.7903 12.6129C19.0953 12.2206 19.0676 11.6534 18.7071 11.2929L13.7071 6.29289L13.6129 6.2097Z" fill="#7E84A3"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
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