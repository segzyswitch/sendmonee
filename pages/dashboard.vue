<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Dashboard - SendMonee',
});

// Import API
import Request from '~/services/api';
// Import Notyf
import { Notyf } from 'notyf';
const notyf = new Notyf();
// Inport router
import { useRouter } from 'vue-router';
// Use the router instance
const router = useRouter();

// Set active currency
const activeCurrency = ref('₦');
const overviewStat = ref({
  total_active_users: "...",
  total_revenue: "...",
  total_transactions: "...",
  total_users: "...",
  total_pending_transactions: '...',
  total_newly_signup_users: "..."
});
const loadTrans = ref(false);
const loadAct = ref(false);
const Filters:any = ref({
  currency: ''
});
const filterOptions = [
  {id:'₦', name:'NGN'},
  {id:'$' ,name:'USD'},
  {id:'$' ,name:'CAD'},
  {id:'£', name:'GBP'}
];

const recentTransactions:any = ref([]);
const recentActivities:any = ref([]);

function changeFilter(filter:any) {
  const Filter = Filters.value;
  Filter.currency = filter.name;
  activeCurrency.value = filter.id;
  // return console.log(Filters.value);
  getOverview();
  getWalletTransactions();
}

// Force Logout
function forceLogout() {
  notyf.error('Session expired, please login');
  sessionStorage.removeItem('access_token');
  sessionStorage.removeItem('user_data');
  router.push('/');
}

async function getOverview() {
  overviewStat.value = {
    total_active_users: "...",
    total_revenue: "...",
    total_transactions: "...",
    total_users: "...",
    total_pending_transactions: '...',
    total_newly_signup_users: "..."
  };
  try {
    const response = await Request.overviewStat(Filters.value);
    overviewStat.value = response.data.data;
    // console.log(response)
  } catch (err: any) {
    if (err.status == 401) {
      forceLogout();
      return false;
    }
    notyf.error(err.message);
    console.log(err);
  }
}
async function getWalletTransactions() {
  loadTrans.value = true;
  try {
    const response = await Request.allWalletTransactions(Filters.value);
    recentTransactions.value = response.data.data;
    loadTrans.value = false;
    // console.log(response)
  } catch (err: any) {
    loadTrans.value = false;
    notyf.error(err.message);
    console.log(err);
  }
}
async function getRecentActivities() {
  loadAct.value = true;
  try {
    const response = await Request.recentActivities(Filters.value);
    recentActivities.value = response.data.data;
    loadAct.value = false;
    // console.log(response)
  } catch (err: any) {
    loadAct.value = false;
    notyf.error(err.message);
    console.log(err);
  }
}

function formatDate(input: string): string {
  const date = new Date(input); // Create a Date object from the input string
  // Array of month names
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  // Get the parts of the date
  const month = months[date.getMonth()]; // Get the month name
  const day = date.getDate(); // Get the day of the month
  const hours = date.getHours(); // Get the hours (24-hour format)
  const minutes = date.getMinutes(); // Get the minutes
  const ampm = hours >= 12 ? 'PM' : 'AM'; // Determine if it's AM or PM
  // Convert to 12-hour format
  const hours12 = hours % 12;
  const displayHours = hours12 === 0 ? 12 : hours12; // Handle 12:00 PM/AM case
  const displayMinutes = minutes < 10 ? '0' + minutes : minutes; // Add leading zero for single-digit minutes
  // Format and return the string
  return `${month} ${day}, ${displayHours}:${displayMinutes}${ampm}`;
}

// Fetch data on mount
onMounted(() => {
  getOverview();
  getWalletTransactions();
  getRecentActivities();
});
</script>


<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <header class="w-100 d-flex mb-5">
      <h2 class="fw-semibold my-auto">Welcome, Admin</h2>
      <div class="ms-auto my-auto">
        <div class="my-forms mb-0 search-input me-3 d-inline-block">
          <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input type="search" class="form-control" placeholder="Search">
        </div>
        <div class="dropdown d-inline-block me-3">
          <button class="btn bg-cyan btn-sm px-3" data-bs-toggle="dropdown" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 10H15M2.5 5H17.5M7.5 15H12.5" stroke="#016D77" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-2 my-auto" v-if="Filters.currency">{{ Filters.currency }}</span>
            <span class="ps-2 my-auto" v-else>Filters</span>
          </button>
          <ul class="dropdown-menu">
            <li v-for="filter in filterOptions">
              <a @click="changeFilter(filter)" class="dropdown-item" href="#">{{filter.name}}</a>
            </li>
          </ul>
        </div>
      </div>
    </header>

    <section class="mb-5">
      <div class="row mb-4">
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Users</small>
            <h4 class="fw-semibold m-0">{{ overviewStat.total_users }}</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Active Users</small>
            <h4 class="fw-semibold m-0">{{ overviewStat.total_active_users }}</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">New sign-ups</small>
            <h4 class="fw-semibold m-0">{{ overviewStat.total_newly_signup_users }}</h4>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Transactions</small>
            <h4 class="fw-semibold m-0">{{ overviewStat.total_transactions }}</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Pending Transactions</small>
            <h4 class="fw-semibold m-0">{{ overviewStat.total_pending_transactions }}</h4>
          </div>
        </div>
        <div class="col-4">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Total Revenue</small>
            <h4 class="fw-semibold m-0">{{ overviewStat.total_revenue.replace(/\B(?=(\d{3})+(?!\d))/g, ',') }}</h4>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-4">
      <div class="w-100 d-flex border-bottom py-2 mb-1">
        <h6 class="my-auto fw-semibold">Recent transactions</h6>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <RouterLink to="/transactions" class="btn btn-sm btn-primary">View all</RouterLink>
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
          <tbody v-if="loadTrans==true">
            <tr>
              <td colspan="6" class="py-4 text-center">
                <i class="spinner-border text-primary"></i>
              </td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr v-for="(item, idx) in recentTransactions" :key="idx">
              <td>
                <input type="checkbox" style="scale:1.1">
                <span class="ps-1">{{ formatDate(item.transactionDate) }}</span>
              </td>
              <td>{{item.receiver}}</td>
              <td>{{item.sender}}</td>
              <td>{{ activeCurrency +''+ String(item.amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }}</td>
              <td>
                <span v-if="item?.transactionStatus?.trim()=='Successful'" class="bg-success-light text-success rounded px-1">Successful</span>
                <span v-else class="bg-warning-light text-warning rounded px-1">pending</span>
              </td>
              <td><a href="javascript:void(0)" class="text-warning">View</a></td>
            </tr>
            <tr v-if="recentTransactions.length==0">
              <td colspan="6" class="py-4 text-center">
                <span class="h4">No data found!</span>
              </td>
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
      <div class="w-100 text-center py-5" v-if="loadAct==true">
        <i class="spinner-border text-primary"></i>
      </div>
      <div class="row" v-else>
        <div class="col-6" v-for="(item, idx) in recentActivities" :key="idx">
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img">
              <img src="/img/dashboard/avatar-0.png" width="42" alt="avatar" />
              <span class="indicator" v-if="item.logStatus=='Online'"></span>
            </div>
            <div class="w-100 ps-2 my-auto">
              <p class="m-0">
                <span class="text-capitalize">{{`${item.first_name.toLowerCase()} ${item.last_name.toLowerCase()}`}}</span>
                <small class="text-muted ps-2">{{item.logTimer}}</small>
              </p>
              <small class="d-block text-truncate text-muted" style="max-width:80%;">{{ item.logMessage }}</small>
            </div>
          </div>
        </div>
      </div>
      <div class="w-100 py-4 text-center" v-if="loadAct==false && recentActivities.length==0">
        <span class="h4">No data found!</span>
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