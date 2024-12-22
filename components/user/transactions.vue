<script setup lang="ts">
// Inport router
import { useRoute } from 'vue-router';
// Use the router instance
const route = useRoute();
// Userid from route
const sendmoneeTag = route.params.userid;

// Import API
import Request from '~/services/api';
// Import Notyf
import { Notyf } from 'notyf';
const notyf = new Notyf();

const overviewStat:any = ref({});
const activeCurrency:string = 'NGN';
const Filters:any = ref({
  'sendmoneeTag': sendmoneeTag,
  'currency': 'NGN',
})
// Overview Stat
async function getOverview() {
  // overviewStat.value = {};
  try {
    const response = await Request.userTransactionStat(Filters.value);
    overviewStat.value = response.data.data;
  } catch (err: any) {
    notyf.error(err.message);
    console.log(err);
  }
}

// Encapsulated Pagination Object
const Pagination = ref({
  page: 0,
  size: 10,
  totalCount: 0,
  hasNext: false,
});
const Transactions:any = ref([]);
const loadTrans = ref(true);
// Get Recent Activities
async function getUserTransactions() {
  loadTrans.value = true;
  const sendFilters = Filters.value;
  sendFilters.page = Pagination.value.page;
  sendFilters.size = Pagination.value.size;
  try {
    // return alert(Filters.value.currency);
    const response = await Request.userTransactionHistory(sendFilters);
    Transactions.value = response.data.data;
    Pagination.value.totalCount = response.data.total_count;
    Pagination.value.page = response.data.current_page; // API uses 0-indexed pages
    Pagination.value.hasNext = response.data.has_next;
    loadTrans.value = false;
    // console.log(response.data);
  } catch (err: any) {
    notyf.error(err.message);
    loadTrans.value = false;
    console.log(err);
  }
}

// Generate pagination range
const paginationRange = computed(() => {
  const totalPages = Math.ceil(Pagination.value.totalCount / Pagination.value.size);
  const range = [];
  for (let i = 1; i <= totalPages; i++) {
    range.push(i);
  }
  return range;
});
// Navigation function
const goToPage = (page: number) => {
  // if (page == 0 || page > paginationRange.value.length) return;
  Pagination.value.page = page;
  getUserTransactions();
};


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

onMounted( () =>{
  getOverview();
  getUserTransactions();
})
</script>

<template>

  <section class="mb-4">
    <div class="w-100 d-flex border-bottom py-2">
      <h6 class="my-auto fw-semibold">Transactions</h6>
      <div class="ms-auto">
        <button class="btn btn-sm btn-default me-3">Download</button>
        <button class="btn btn-sm btn-primary">View all</button>
      </div>
    </div>
    <div class="row py-3">
      <div class="col-4">
        <div class="w-100 shadow round-12 p-3">
          <small class="text-muted d-block mb-1">Total Balance</small>
          <h4 class="fw-semibold m-0">${{ overviewStat?.total_revenue??'...' }}</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow round-12 p-3">
          <small class="text-muted d-block mb-1">Completed transaction</small>
          <h4 class="fw-semibold m-0">{{ overviewStat?.total_transactions??'...' }}</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow round-12 p-3">
          <small class="text-muted d-block mb-1">Failed transactions</small>
          <h4 class="fw-semibold m-0">{{ overviewStat?.total_pending_transactions??'...' }}</h4>
        </div>
      </div>
    </div>
    <div class="w-100 border rounded-3 p-3">
      <div class="w-100 py-5 text-center" v-if="loadTrans==true">
        <i class="spinner-border text-primary"></i>
      </div>
      <table class="table small" v-else>
        <thead>
          <tr>
            <th><input type="checkbox" style="scale:1.1"> <span class="ps-1 text-primary">Transaction ID</span></th>
            <th>Date</th>
            <th>Currency</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, idx) in Transactions" :key="idx">
            <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">TXN{{ item.id }}</span></td>
            <td>{{ formatDate(item.transactionDate) }}</td>
            <td>{{ item.currency }}</td>
            <td>{{ String(item.amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }}</td>
            <td>
              <span v-if="item.transactionStatus=='Successful'" class="bg-success-light text-success rounded px-1">Successful</span>
              <span v-else class="bg-warning-light text-warning rounded px-1">{{ item.transactionStatus }}</span>
            </td>
            <td><a href="javascript:void(0)" class="text-warning">Manage</a></td>
          </tr>
          <tr v-if="Transactions.length==0">
            <td colspan="6">
              <p class="h4 text-center py-5">No data found!</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="w-100 d-flex py-2 px-4">
      <button class="btn btn-sm p-1 border px-2 me-auto"
        :disabled="Pagination.page === 0"
        @click="goToPage(Pagination.page - 1)">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M15.8346 10.0003H4.16797M4.16797 10.0003L10.0013 15.8337M4.16797 10.0003L10.0013 4.16699" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="ps-1">Previous</span>
      </button>
      <div class="mx-auto text-center">
        <button class="btn btn-sm p-1 px-2"
          v-for="page in paginationRange"
          :key="page"
          :class="{ 'bg-light': page === (Pagination.page +1) }"
          :disabled="page === (Pagination.page +1)"
          @click="goToPage(page - 1)">
          {{ page }}
        </button>
      </div>
      <button class="btn btn-sm p-1 border px-2 ms-auto"
        :disabled="!Pagination.hasNext"
        @click="goToPage(Pagination.page + 1)">
        <span class="pe-1">Next</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4.16602 10.0003H15.8327M15.8327 10.0003L9.99935 4.16699M15.8327 10.0003L9.99935 15.8337" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  </section>

</template>