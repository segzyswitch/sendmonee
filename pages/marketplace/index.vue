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
    <header class="w-100 d-flex mb-5">
      <h4 class="fw-semibold my-auto">Marketplace (P2P)</h4>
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
    </header>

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
          <RouterLink to="/marketplace/new" class="btn btn-sm btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10.0013 4.16699V15.8337M4.16797 10.0003H15.8346" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-1">Add</span>
          </RouterLink>
        </div>
      </div>
      <div class="w-100 d-flex mb-4">
        <ul class="nav nav-pills mp-pills">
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
      </div>
      <div class="w-100 bg-light d-flex p-2 mb-3 round-12">
        <div class="my-forms mb-0 my-auto search-input">
          <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input type="search" class="form-control" placeholder="Search">
        </div>
        <div class="ms-auto d-flex">
          <div class="my-forms mb-0 me-2">
            <button class="form-control btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M17.5 8.33366H2.5M13.3333 1.66699V5.00033M6.66667 1.66699V5.00033M6.5 18.3337H13.5C14.9001 18.3337 15.6002 18.3337 16.135 18.0612C16.6054 17.8215 16.9878 17.439 17.2275 16.9686C17.5 16.4339 17.5 15.7338 17.5 14.3337V7.33366C17.5 5.93353 17.5 5.23346 17.2275 4.69868C16.9878 4.22828 16.6054 3.84583 16.135 3.60614C15.6002 3.33366 14.9001 3.33366 13.5 3.33366H6.5C5.09987 3.33366 4.3998 3.33366 3.86502 3.60614C3.39462 3.84583 3.01217 4.22828 2.77248 4.69868C2.5 5.23346 2.5 5.93353 2.5 7.33366V14.3337C2.5 15.7338 2.5 16.4339 2.77248 16.9686C3.01217 17.439 3.39462 17.8215 3.86502 18.0612C4.3998 18.3337 5.09987 18.3337 6.5 18.3337Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="ps-1">Jan 6, 2022 – Jan 13, 2022</span>
            </button>
          </div>
          <div class="dropdown my-forms m-0">
            <button class="btn form-control btn-sm bg-white border d-flex" type="button"
              data-bs-toggle="dropdown" aria-expanded="false">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 10H15M2.5 5H17.5M7.5 15H12.5" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="ps-1">Filters</span>
            </button>
            <ul class="dropdown-menu w-100 shadow">
              <li><a class="dropdown-item">Active</a></li>
              <li><a class="dropdown-item">Offline</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="w-100 border rounded-3">
        <div class="p-3">
          <table class="table small">
            <thead>
              <tr>
                <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Wallets</span></th>
                <th>Rates</th>
                <th>Amount listed</th>
                <th>Date listed</th>
                <th>Listed by</th>
                <th colspan="2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="d-flex">
                  <input type="checkbox" style="scale:1.1">
                  <div class="ps-2 d-flex">
                    <img src="/img/flags/GB.png" width="30" />
                    <span class="ps-1 my-auto">GBP</span>
                  </div>
                </td>
                <td>$1.35</td>
                <td>$30,000</td>
                <td>Jan 13, 2022</td>
                <td>
                  <div class="w-100 d-flex">
                    <img src="/img/dashboard/avatar-1.png" class="my-auto" width="20" />
                    <div class="ps-2">
                      <span class="d-block">Olivia Rhye</span>
                      <small class="text-muted">olivia@sendmonee.com</small>
                    </div>
                  </div>
                </td>
                <td>Active</td>
                <td><RouterLink to="/marketplace/101" class="text-primary">View</RouterLink></td>
              </tr>
              <tr>
                <td class="d-flex">
                  <input type="checkbox" style="scale:1.1">
                  <div class="d-flex ps-2">
                    <img src="/img/flags/US.png" width="30" />
                    <span class="ps-1 my-auto">USD</span>
                  </div>
                </td>
                <td>$1.35</td>
                <td>$30,000</td>
                <td>Jan 13, 2022</td>
                <td>
                  <div class="w-100 d-flex">
                    <img src="/img/dashboard/avatar-1.png" class="my-auto" width="20" />
                    <div class="ps-2">
                      <span class="d-block">Phoenix Baker</span>
                      <small class="text-muted">phoenix@sendmonee.com</small>
                    </div>
                  </div>
                </td>
                <td>Active</td>
                <td><RouterLink to="/marketplace/101" class="text-primary">View</RouterLink></td>
              </tr>
              <tr>
                <td class="d-flex">
                  <input type="checkbox" style="scale:1.1">
                  <div class="d-flex ps-2">
                    <img src="/img/flags/GB.png" width="30" />
                    <span class="my-auto ps-1">GBP</span>
                  </div>
                </td>
                <td>$1.35</td>
                <td>$30,000</td>
                <td>Jan 13, 2022</td>
                <td>
                  <div class="w-100 d-flex">
                    <img src="/img/dashboard/avatar-1.png" class="my-auto" width="20" />
                    <div class="ps-2">
                      <span class="d-block">Olivia Rhye</span>
                      <small class="text-muted">olivia@sendmonee.com</small>
                    </div>
                  </div>
                </td>
                <td>Active</td>
                <td><RouterLink to="/marketplace/101" class="text-primary">View</RouterLink></td>
              </tr>
              <tr>
                <td class="d-flex">
                  <input type="checkbox" style="scale:1.1">
                  <div class="d-flex ps-2">
                    <img src="/img/flags/US.png" width="30" />
                    <span class="my-auto ps-1">USD</span>
                  </div>
                </td>
                <td>$1.35</td>
                <td>$30,000</td>
                <td>Jan 13, 2022</td>
                <td>
                  <div class="w-100 d-flex">
                    <img src="/img/dashboard/avatar-1.png" class="my-auto" width="20" />
                    <div class="ps-2">
                      <span class="d-block">Phoenix Baker</span>
                      <small class="text-muted">phoenix@sendmonee.com</small>
                    </div>
                  </div>
                </td>
                <td>Active</td>
                <td><RouterLink to="/marketplace/101" class="text-primary">View</RouterLink></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="w-100 d-flex p-2">
          <button class="btn btn-sm p-1 border px-2 me-auto">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.8346 10.0003H4.16797M4.16797 10.0003L10.0013 15.8337M4.16797 10.0003L10.0013 4.16699" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-1">Previous</span>
          </button>
          <div class="mx-auto text-center">
            <button class="btn btn-sm p-1 px-2 bg-light">1</button>
            <button class="btn btn-sm p-1 px-2">2</button>
            <button class="btn btn-sm p-1 px-2">3</button>
            <button class="btn btn-sm p-1 px-2">...</button>
            <button class="btn btn-sm p-1 px-2">8</button>
            <button class="btn btn-sm p-1 px-2">9</button>
            <button class="btn btn-sm p-1 px-2">10</button>
          </div>
          <button class="btn btn-sm p-1 border px-2 ms-auto">
            <span class="pe-1">Next</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4.16602 10.0003H15.8327M15.8327 10.0003L9.99935 4.16699M15.8327 10.0003L9.99935 15.8337" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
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