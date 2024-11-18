<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Add Wallet - SendMonee',
});
</script>


<template>
  <div class="page-wrapper bg-light p-4 pt-0 pb-5">
    <header class="w-100 pb-3 mb-4 sticky-top border-bottom bg-light pt-4">
      <h4 class="fw-semibold mb-4">Add Wallet</h4>
      <div class="w-100 d-flex">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold">Wallet info</h6>
          <small class="text-muted">Enter the wallet info and amount</small>
        </div>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Cancel</button>
          <a href="#newWalletModal" data-bs-toggle="modal" class="btn btn-sm btn-primary px-3">Add wallet</a>
        </div>
      </div>
    </header>

    <form class="w-100">
      <div class="row my-forms">
        <div class="col-3">
          <label>Wallet balance</label>
        </div>
        <div class="col-6">
          <div class="wallet-input">
            <label for="ngn-wallet" class="currency">$</label>
            <input type="text" id="ngn-wallet" class="form-control" value="1,000.00" required />
            <label for="ngn-wallet" class="currency-name">
              <img src="/img/flags/US.png" class="my-auto" width="18" />
              <span class="px-1 my-auto">USD</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </label>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Amount to send</label>
        </div>
        <div class="col-6">
          <div class="wallet-input m-0">
            <label for="amount-to-send" class="currency">$</label>
            <input type="text" id="amount-to-send" class="form-control" value="1,000.00" required />
            <label for="amount-to-send" class="currency-name">
              <img src="/img/flags/US.png" class="my-auto" width="18" />
              <span class="px-1 my-auto">USD</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </label>
          </div>
          <small class="text-muted">Amount to trade</small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Set exchange rate</label>
        </div>
        <div class="col-6">
          <div class="wallet-input m-0">
            <label for="exchange-rate" class="currency">₦</label>
            <input type="text" id="exchange-rate" class="form-control" value="1,230.00" required />
            <label for="exchange-rate" class="currency-name">
              <img src="/img/flags/NG.png" class="my-auto" width="18" />
              <span class="px-1 my-auto">NGN</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </label>
          </div>
          <small class="text-muted">Set price between ₦ 1230-₦ 1240 </small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Set Minimum amount</label>
        </div>
        <div class="col-6">
          <div class="wallet-input m-0">
            <label for="minimum-amount" class="currency">₦</label>
            <input type="text" id="minimum-amount" class="form-control" value="1,230.00" required />
            <label for="minimum-amount" class="currency-name">
              <img src="/img/flags/NG.png" class="my-auto" width="18" />
              <span class="px-1 my-auto">NGN</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </label>
          </div>
          <small class="text-muted">Set minimum amount receivable</small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Set Marketplace</label>
        </div>
        <div class="col-6">
          <div class="wallet-input m-0">
            <label for="set-marketplace" class="currency">₦</label>
            <input type="text" id="set-marketplace" class="form-control" value="1,230.00" required />
            <label for="set-marketplace" class="currency-name">
              <img src="/img/flags/NG.png" class="my-auto" width="18" />
              <span class="px-1 my-auto">NGN</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </label>
          </div>
          <small class="text-muted">Set which currency marketplace you want to list on.</small>
        </div>
      </div>
      
      <div class="w-100 d-flex py-4">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold">Payment info</h6>
          <small class="text-muted">Update payment details here.</small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Payment method</label>
        </div>
        <div class="col-6">
          <select class="form-control" placeholder="2/08/1994" required>
            <option value="male">Bank Transfer</option>
          </select>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Bank Name</label>
        </div>
        <div class="col-6">
          <select class="form-control" placeholder="2/08/1994" required>
            <option value="male">Zenith Bank</option>
          </select>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Account number</label>
        </div>
        <div class="col-6">
          <input type="text" value="09786543" class="form-control" required />
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Account name</label>
        </div>
        <div class="col-6">
          <input type="text" value="Isaac Omokuagbe" class="form-control" required />
        </div>
      </div>
    </form>
   
    
    <!-- new Modal -->
    <div class="modal fade" id="newWalletModal" tabindex="-1" aria-labelledby="newWalletModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0 position-relative">
            <div class="w-100 text-center pt-3">
              <svg class="mb-3" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="24" fill="#ABF4B2" fill-opacity="0.36"/>
                <path d="M24 14C18.49 14 14 18.49 14 24C14 29.51 18.49 34 24 34C29.51 34 34 29.51 34 24C34 18.49 29.51 14 24 14ZM23.25 20C23.25 19.59 23.59 19.25 24 19.25C24.41 19.25 24.75 19.59 24.75 20V25C24.75 25.41 24.41 25.75 24 25.75C23.59 25.75 23.25 25.41 23.25 25V20ZM24.92 28.38C24.87 28.51 24.8 28.61 24.71 28.71C24.61 28.8 24.5 28.87 24.38 28.92C24.26 28.97 24.13 29 24 29C23.87 29 23.74 28.97 23.62 28.92C23.5 28.87 23.39 28.8 23.29 28.71C23.2 28.61 23.13 28.51 23.08 28.38C23.03 28.26 23 28.13 23 28C23 27.87 23.03 27.74 23.08 27.62C23.13 27.5 23.2 27.39 23.29 27.29C23.39 27.2 23.5 27.13 23.62 27.08C23.86 26.98 24.14 26.98 24.38 27.08C24.5 27.13 24.61 27.2 24.71 27.29C24.8 27.39 24.87 27.5 24.92 27.62C24.97 27.74 25 27.87 25 28C25 28.13 24.97 28.26 24.92 28.38Z" fill="#4FEE85" fill-opacity="0.75"/>
              </svg>
              <h6 class="modal-title fw-semibold" id="newUserModalLabel">Add wallet to marketplace</h6>
              <small class="text-muted">Are you sure you want to add this wallet? This action cannot be undone.</small>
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
                <button type="button" class="btn border w-100" data-bs-dismiss="modal">Cancel</button>
              </div>
              <div class="col-6">
                <button type="button" class="btn btn-primary w-100">Confirm</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  border-radius: 0;
  min-height: 100vh;
}

.upload-container.is-dragging {
  border-color: var(--thm-primary);
  box-shadow: 0 0 5px inset var(--thm-primary);
}
</style>