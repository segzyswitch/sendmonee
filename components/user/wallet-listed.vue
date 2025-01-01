<script setup lang="ts">
const props = defineProps<{
  userId: any;
}>();
const userId = props.userId;

// Import API
import Request from '~/services/api';
// Import Notyf
import { Notyf } from 'notyf';
const notyf = new Notyf();

const Filters:any = ref({
  'userId': userId,
  'currency': 'NGN'
})

// Encapsulated Pagination Object
const Pagination = ref({
  page: 0,
  size: 10,
  totalCount: 0,
  hasNext: false,
});
const listedWallets:any = ref([]);
const loadData = ref(true);
// Get Recent Activities
async function getUserWalletListing() {
  loadData.value = true;
  const sendFilters = Filters.value;
  sendFilters.page = Pagination.value.page;
  sendFilters.size = Pagination.value.size;
  try {
    // return alert(Filters.value.currency);
    const response = await Request.userWalletListing(sendFilters);
    listedWallets.value = response.data.data;
    Pagination.value.totalCount = response.data.total_count;
    Pagination.value.page = response.data.current_page; // API uses 0-indexed pages
    Pagination.value.hasNext = response.data.has_next;
    loadData.value = false;
    // console.log(response.data);
  } catch (err: any) {
    notyf.error(err.message);
    loadData.value = false;
    console.log(err);
  }
}
const activeCurrency = ref('₦');
const filterOptions = [
  {id:'₦', name:'NGN', icon:'NG.png'},
  {id:'$' ,name:'USD', icon:'US.png'},
  {id:'$' ,name:'CAD', icon:'CA.png'},
  {id:'£', name:'GBP', icon:'GB.png'}
];
// Filter by currency/country
function changeFilter(filter:any) {
  const Filter = Filters.value;
  Filter.currency = filter.name;
  activeCurrency.value = filter.id;
  // return console.log(Filters.value);
  getUserWalletListing();
}
// return icon
function getIcon(name:string) {
  const option = filterOptions.find(option => option.name === name);
  return option ? option.icon : null;
}
// return icon
function getCurrency(name:string) {
  const option = filterOptions.find(option => option.name === name);
  return option ? option.id : null;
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
  getUserWalletListing();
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

// Delist wallet
const loadDelete = ref(false);
async function delistWallet(listingId:string) {
  loadDelete.value = true;
  console.log({'userId':userId, 'listingId':listingId});
  try {
    const response:any = await Request.delistWallet(userId, listingId);
    notyf.success(response.message);
    loadDelete.value = false;
    getUserWalletListing();
  } catch (err:any) {
    notyf.error(err.message);
    loadDelete.value = false;
    console.log(err);
  }
}

onMounted( () =>{
  getUserWalletListing();
})
</script>

<template>
  <section class="mb-4">
    <div class="w-100 d-flex border-bottom py-3">
      <h6 class="my-auto fw-semibold">Wallet listed</h6>
      <div class="ms-auto">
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
              <a @click="changeFilter(filter)" class="dropdown-item d-flex" href="javascript:void(0)">
                <img :src="`/img/flags/${filter.icon}`" class="my-auto" width="18" alt="" />
                <span class="ps-2 my-auto">{{filter.name}}</span>
              </a>
            </li>
          </ul>
        </div>
        <button class="btn btn-sm btn-default me-3">Download</button>
        <button class="btn btn-sm btn-primary">View all</button>
      </div>
    </div>
    <div class="row py-3 d-none">
      <div class="col-4">
        <div class="w-100 shadow round-12 p-3">
          <small class="text-muted d-block mb-1">Wallet Balance</small>
          <h4 class="fw-semibold m-0">$500</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow round-12 p-3">
          <small class="text-muted d-block mb-1">Completed transaction</small>
          <h4 class="fw-semibold m-0">3</h4>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 shadow round-12 p-3">
          <small class="text-muted d-block mb-1">Failed transactions</small>
          <h4 class="fw-semibold m-0">2</h4>
        </div>
      </div>
    </div>
    <div class="w-100 border rounded-3">
      <div class="w-100 p-3">
        <table class="table small">
          <thead>
            <tr>
              <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Wallets</span></th>
              <th>Rates</th>
              <th>Amount listed</th>
              <th>Date listed</th>
              <th colspan="2">Status</th>
            </tr>
          </thead>
          <tbody v-if="loadData==true">
            <tr>
              <td colspan="6" class="text-center py-5">
                <i class="spinner-border text-primary"></i>
              </td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr v-for="wallet in listedWallets" :key="wallet.id">
              <td>
                <div class="w-100 d-flex">
                  <input type="checkbox" style="scale:1.1">
                  <div class="ps-2">
                    <img :src="`/img/flags/${getIcon(wallet.currency)}`" width="30" />
                    <span class="ps-2 my-auto">{{wallet.currency}}</span>
                  </div>
                </div>
              </td>
              <td>{{`${activeCurrency}${wallet.exchange_rate}`}}</td>
              <td>{{`${activeCurrency}${wallet.amount}`}}</td>
              <td>{{ formatDate(wallet.created_at) }}</td>
              <td>
                <span v-if="wallet.enabled==true">Active</span>
                <span v-else>Inactive</span>
              </td>
              <td><a :href="`#listedWalletsModal${wallet.id}`" data-bs-toggle="modal" class="text-warning">Manage</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="w-100 d-flex p-2">
        <button class="btn btn-sm p-1 border px-2 me-auto"
          :disabled="Pagination.page === 0"
          @click="goToPage(Pagination.page - 1)">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M15.8346 10.0003H4.16797M4.16797 10.0003L10.0013 15.8337M4.16797 10.0003L10.0013 4.16699" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="ps-1">Previous</span>
        </button>
        <div class="mx-auto text-center" v-if="paginationRange.length > 1">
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
    </div>
  </section>

    <!-- Listed Wallets Modal -->
    <div class="modal fade" v-for="wallet in listedWallets" :key="wallet.id" :id="`listedWalletsModal${wallet.id}`" tabindex="-1" aria-labelledby="listedWalletsModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content m-auto">
          <div class="modal-header border-0">
            <div class="w-100 text-center">
              <h1 class="modal-title fs-5" id="listedWalletsModalLabel">Listed Wallet</h1>
              <small class="text-muted">Manage user listed wallet</small>
            </div>
            <button type="button" class="btn-close mb-auto" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body px-4">
            <div class="my-forms">
              <label>Amount</label>
              <div class="wallet-input">
                <label class="currency">{{ activeCurrency }}</label>
                <div class="form-control border-primary">{{String(wallet.amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}}</div>
                <label class="currency-name">
                  <img :src="`/img/flags/${getIcon(wallet.currency)}`" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">{{ wallet.currency }}</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Exchange rate</label>
              <div class="wallet-input">
                <label class="currency">{{ getCurrency(wallet.currency_needed) }}</label>
                <div class="form-control border-primary">{{ wallet.exchange_rate }}</div>
                <label class="currency-name">
                  <img :src="`/img/flags/${getIcon(wallet.currency_needed)}`" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">{{ wallet.currency_needed }}</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Minimum amount</label>
              <div class="wallet-input">
                <label class="currency">{{ activeCurrency }}</label>
                <div class="form-control border-primary">{{ String(wallet.minimum_amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }}</div>
                <label class="currency-name">
                  <img :src="`/img/flags/${getIcon(wallet.currency)}`" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">{{ wallet.currency }}</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Payment method</label>
              <div class="form-control border-primary">{{ wallet.payment_method }}</div>
            </div>
            <div class="my-forms m-0">
              <label>Status</label>
              <div class="form-control border-primary">
                <span v-if="wallet.enabled==true">Active</span>
                <span v-else>Inactive</span>
              </div>
            </div>
          </div>
          <div class="modal-footer d-block px-2 border-0">
            <div class="row mb-3">
              <div class="col-6">
                <a data-bs-dismiss="modal"
                  data-bs-toggle="modal" :href="`#editListedWalletModal${wallet.id}`"
                  class="btn border w-100">
                  Edit wallet
                </a>
              </div>
              <div class="col-6">
                <a data-bs-dismiss="modal"
                  data-bs-toggle="modal"
                  :href="`#deleteWalletModal${wallet.id}`"
                  class="btn btn-primary w-100">
                  Delete wallet
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Edit Listed Wallets Modal -->
    <div class="modal fade" :id="`editListedWalletModal${wallet.id}`"
      v-for="wallet in listedWallets" :key="wallet.id"
      tabindex="-1" aria-labelledby="editListedWalletModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content m-auto">
          <div class="modal-header border-0">
            <div class="w-100 text-center">
              <h1 class="modal-title fs-5" id="editListedWalletModalLabel">Edit Listed Wallet</h1>
              <small class="text-muted">Manage user listed wallet</small>
            </div>
            <button type="button" class="btn-close mb-auto" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body px-4">
            <div class="my-forms">
              <label>Amount</label>
              <div class="wallet-input">
                <label for="ngn-wallet" class="currency">{{ activeCurrency }}</label>
                <input type="text" id="ngn-wallet" class="form-control" :value="wallet.amount" required />
                <label for="ngn-wallet" class="currency-name">
                  <img :src="`/img/flags/${getIcon(wallet.currency)}`" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">{{ wallet.currency }}</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Exchange rate</label>
              <div class="wallet-input">
                <label for="cad-wallet" class="currency">{{ getCurrency(wallet.currency_needed) }}</label>
                <input type="text" id="cad-wallet" class="form-control" :value="wallet.exchange_rate" required />
                <label for="cad-wallet" class="currency-name">
                  <img :src="`/img/flags/${getIcon(wallet.currency_needed)}`" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">{{ wallet.currency_needed }}</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Minimum amount</label>
              <div class="wallet-input">
                <label class="currency">{{ activeCurrency }}</label>
                <input type="text" class="form-control" :value="wallet.minimum_amount" required />
                <label class="currency-name">
                  <img :src="`/img/flags/${getIcon(wallet.currency)}`" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">{{ wallet.currency }}</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Payment method</label>
              <input type="text" :value="wallet.payment_method" class="form-control" required />
            </div>
            <div class="my-forms m-0">
              <label>Status</label>
              <select class="form-control">
                <option>Active</option>
              </select>
            </div>
          </div>
          <div class="modal-footer d-block px-2 border-0">
            <div class="row mb-3">
              <div class="col-6">
                <button type="button" class="btn border w-100" data-bs-dismiss="modal">Cancel</button>
              </div>
              <div class="col-6">
                <button type="button" class="btn btn-primary w-100">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Delete wallet Modal -->
    <div class="modal fade" v-for="wallet in listedWallets" :key="wallet.id" :id="`deleteWalletModal${wallet.id}`" tabindex="-1" aria-labelledby="deleteWalletModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0 position-relative">
            <div class="w-100 text-center">
              <svg class="mb-3" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="48" height="48" rx="24" fill="#FEE4E2"/>
                <rect x="4" y="4" width="48" height="48" rx="24" stroke="#FEF3F2" stroke-width="8"/>
                <path d="M32 22V21.2C32 20.0799 32 19.5198 31.782 19.092C31.5903 18.7157 31.2843 18.4097 30.908 18.218C30.4802 18 29.9201 18 28.8 18H27.2C26.0799 18 25.5198 18 25.092 18.218C24.7157 18.4097 24.4097 18.7157 24.218 19.092C24 19.5198 24 20.0799 24 21.2V22M26 27.5V32.5M30 27.5V32.5M19 22H37M35 22V33.2C35 34.8802 35 35.7202 34.673 36.362C34.3854 36.9265 33.9265 37.3854 33.362 37.673C32.7202 38 31.8802 38 30.2 38H25.8C24.1198 38 23.2798 38 22.638 37.673C22.0735 37.3854 21.6146 36.9265 21.327 36.362C21 35.7202 21 34.8802 21 33.2V22" stroke="#D92D20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <h6 class="modal-title fw-semibold" id="deleteWalletModalLabel">Delete user wallet</h6>
              <small class="text-muted">Are you sure you want to delete this user’s wallet? This action cannot be undone.</small>
            </div>
            <button type="button"
              class="btn-close position-absolute"
              data-bs-dismiss="modal" aria-label="Close"
              style="top:20px;right:20px">
            </button>
          </div>
          <div class="modal-footer d-block px-2 border-0">
            <div class="row mb-2">
              <div class="col-6">
                <button type="button" class="btn border w-100" data-bs-dismiss="modal">Close</button>
              </div>
              <div class="col-6">
                <button @click="delistWallet(wallet.id)" :disabled="loadDelete==true" type="button" class="btn btn-danger w-100">
                  <span class="spinner-border spinner-border-sm text-white" v-if="loadDelete==true"></span>
                  <span v-else>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>