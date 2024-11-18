<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Wallet Info - SendMonee',
});
</script>

<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <header class="w-100 pb-3 mb-4 border-bottom">
      <div class="w-100 d-flex">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold">Wallet info</h6>
          <small class="text-muted">View wallet info</small>
        </div>
        <div class="ms-auto">
          <a href="#deleteWalletModal" data-bs-toggle="modal" class="btn btn-sm btn-default me-3" >Delete</a>
          <a href="#editListedWalletModal" data-bs-toggle="modal" class="btn btn-sm btn-primary me-3">Edit</a>
        </div>
      </div>
    </header>
    
    <section class="w-100">
      <div class="row my-forms">
        <div class="col-3">
          <label>Listing ID</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary">#8789466</div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Date listed</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary">2/08/24</div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Listed by</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <img src="/public/img/dashboard/avatar-1.png" class="my-auto" width="24" />
            <span class="ps-2 my-auto">James Smith</span>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Email address</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <svg xmlns="http://www.w3.org/2000/svg" class="my-auto" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M1.66797 5.83301L8.47207 10.5959C9.02304 10.9816 9.29853 11.1744 9.59819 11.2491C9.86288 11.3151 10.1397 11.3151 10.4044 11.2491C10.7041 11.1744 10.9796 10.9816 11.5305 10.5959L18.3346 5.83301M5.66797 16.6663H14.3346C15.7348 16.6663 16.4348 16.6663 16.9696 16.3939C17.44 16.1542 17.8225 15.7717 18.0622 15.3013C18.3346 14.7665 18.3346 14.0665 18.3346 12.6663V7.33301C18.3346 5.93288 18.3346 5.23281 18.0622 4.69803C17.8225 4.22763 17.44 3.84517 16.9696 3.60549C16.4348 3.33301 15.7348 3.33301 14.3346 3.33301H5.66797C4.26784 3.33301 3.56777 3.33301 3.03299 3.60549C2.56259 3.84517 2.18014 4.22763 1.94045 4.69803C1.66797 5.23281 1.66797 5.93288 1.66797 7.33301V12.6663C1.66797 14.0665 1.66797 14.7665 1.94045 15.3013C2.18014 15.7717 2.56259 16.1542 3.03299 16.3939C3.56777 16.6663 4.26784 16.6663 5.66797 16.6663Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-2 my-auto">james@sendmonee.com</span>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Currency</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <img src="/public/img/flags/US.png" class="my-auto" width="24" />
            <span class="ps-2 my-auto">USD</span>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Marketplace</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <img src="/public/img/flags/NG.png" class="my-auto" width="24" />
            <span class="ps-2 my-auto">NGN</span>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Rate</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <span>$ 1.35</span>
            <div class="ps-2 my-auto ms-auto">
              <span class="pe-1">USD</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Rate</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <span>$ 1.35</span>
            <div class="ps-2 my-auto ms-auto">
              <span class="pe-1">USD</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Payment method</label>
        </div>
        <div class="col-6">
          <div class="form-control border-primary d-flex">
            <span>Bank Transfer</span>
            <div class="ps-2 my-auto ms-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <!-- Edit Listed Wallets Modal -->
    <div class="modal fade" id="editListedWalletModal" tabindex="-1" aria-labelledby="editListedWalletModalLabel" aria-hidden="true">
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
                <label for="ngn-wallet" class="currency">₦</label>
                <input type="text" id="ngn-wallet" class="form-control" value="1,000,000.00" required />
                <label for="ngn-wallet" class="currency-name">
                  <img src="/img/flags/NG.png" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">NGN</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Exchange rate</label>
              <div class="wallet-input">
                <label for="cad-wallet" class="currency">$</label>
                <input type="text" id="cad-wallet" class="form-control" value="1,000,000.00" required />
                <label for="cad-wallet" class="currency-name">
                  <img src="/img/flags/CA.png" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">CAD</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Minimum amount</label>
              <div class="wallet-input">
                <label class="currency">£</label>
                <input type="text" class="form-control" value="1,000,000.00" required />
                <label class="currency-name">
                  <img src="/img/flags/GB.png" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">GBP</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Payment method</label>
              <input type="text" value="Bank Transfer" class="form-control" required />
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
    <div class="modal fade" id="deleteWalletModal" tabindex="-1" aria-labelledby="deleteWalletModalLabel" aria-hidden="true">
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
                <button type="button" class="btn btn-danger w-100">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>