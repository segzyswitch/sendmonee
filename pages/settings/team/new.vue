<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Add Team - SendMonee',
});
import { ref } from 'vue';

const formstep = ref('personal');
function changeStep(step: string) {
  formstep.value = step;
}
</script>


<template>
  <div class="page-wrapper bg-light p-4 pt-0 pb-5">
    <header class="w-100 pb-3 mb-4 sticky-top border-bottom bg-light pt-4">
      <h4 class="fw-semibold mb-4">Add Team</h4>
      <div class="w-100 d-flex" v-if="formstep=='personal'">
        <div class="my-auto">
          <div class="w-100">
            <h6 class="mb-1 fw-semibold">Personal info</h6>
            <small class="text-muted">Update your photo and personal details here.</small>
          </div>
        </div>
        <div class="ms-auto">
          <button class="btn btn-sm btn-primary px-3" v-if="formstep=='personal'" @click="changeStep('password')">Next</button>
        </div>
      </div>
      <div class="w-100 d-flex" v-else>
        <div class="my-auto">
          <div class="w-100">
            <h6 class="mb-1 fw-semibold">Password</h6>
            <small class="text-muted">Please enter the default user password to access their dashboard.</small>
          </div>
        </div>
      </div>
    </header>

    <form class="w-100" v-if="formstep=='personal'">
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Name</label>
        </div>
        <div class="col-6">
          <div class="row">
            <div class="col-6">
              <input type="text" class="form-control" placeholder="First Name" required />
            </div>
            <div class="col-6">
              <input type="text" class="form-control" placeholder="Last Name" required />
            </div>
          </div>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Email address</label>
        </div>
        <div class="col-6">
          <input type="email" class="form-control" placeholder="olivia@email.com" required />
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Phone number</label>
        </div>
        <div class="col-6">
          <input type="tel" class="form-control" placeholder="+1 (555) 000-0000" required />
        </div>
      </div>
      <div class="my-forms pb-3 border-bottom">
        <div class="row">
          <div class="col-3">
            <label class="d-block">Photo</label>
            <small class="text-muted">This will be displayed on user profile.</small>
          </div>
          <div class="col-6">
            <div class="w-100 d-flex">
              <img src="/img/dashboard/avatar-0.png" width="64" />
              <div class="w-100 text-end">
                <button class="btn btn-sm p-0 text-dark me-2">Delete</button>
                <button class="btn btn-sm p-0 text-warning">Update</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="w-100 d-flex py-4">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold">Role info</h6>
          <small class="text-muted">Update user roles and permissions here.</small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Role</label>
        </div>
        <div class="col-6">
          <div class="w-100 mb-3">
            <select class="form-control" required>
              <option value="male">Customer Success</option>
            </select>
          </div>
          <div class="w-100">
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">User Support</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Transaction Support</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Wallet Support</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Dispute Resolution</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Communication</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">User Management</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Transaction Management</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Wallet Management</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Dispute Resolution</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">Financial Management</small>
            </label>
            <label class="d-flex mb-2">
              <input type="checkbox" />
              <small class="ps-2">System Settings</small>
            </label>
          </div>
        </div>
      </div>
    </form>
    <form class="w-100" v-if="formstep=='password'">
      <div class="row my-forms">
        <div class="col-3">
          <label>Password</label>
        </div>
        <div class="col-6">
          <input type="password" class="form-control" placeholder="••••••••" required />
          <small class="text-muted">Your password must be more than 8 characters.</small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Confirm password</label>
        </div>
        <div class="col-6">
          <input type="password" class="form-control" placeholder="••••••••" required />
        </div>
      </div>
      <div class="row">
        <div class="col-sm-6 mx-auto text-end">
          <button type="button" class="btn btn-sm bg-white border me-3">Cancel</button>
          <button class="btn btn-sm btn-primary">Save password</button>
        </div>
      </div>

      <footer class="fixed-bottom p-4 text-end" style="right:0;left:auto;">
        <button class="btn btn-sm bg-white border me-3" @click="changeStep('personal')">Cancel</button>
        <a href="#newTeamModal" data-bs-toggle="modal" class="btn btn-sm btn-primary">Create user</a>
      </footer>
    </form>

    
    <!-- new Modal -->
    <div class="modal fade" id="newTeamModal" tabindex="-1" aria-labelledby="newTeamModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0 position-relative">
            <div class="w-100 text-center pt-3">
              <svg class="mb-3" width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_d_1209_9450)">
                <rect x="2" y="1" width="48" height="48" rx="10" fill="white"/>
                <rect x="2.5" y="1.5" width="47" height="47" rx="9.5" stroke="#EAECF0"/>
                <path d="M26 28.5H21.5C20.1044 28.5 19.4067 28.5 18.8389 28.6722C17.5605 29.06 16.56 30.0605 16.1722 31.3389C16 31.9067 16 32.6044 16 34M33 34V28M30 31H36M28.5 20.5C28.5 22.9853 26.4853 25 24 25C21.5147 25 19.5 22.9853 19.5 20.5C19.5 18.0147 21.5147 16 24 16C26.4853 16 28.5 18.0147 28.5 20.5Z" stroke="#344054" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                <filter id="filter0_d_1209_9450" x="0" y="0" width="52" height="52" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="1"/>
                <feGaussianBlur stdDeviation="1"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.05 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1209_9450"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1209_9450" result="shape"/>
                </filter>
                </defs>
              </svg>
              <h6 class="modal-title fw-semibold" id="newUserModalLabel">New team member added</h6>
              <small class="text-muted">You have added a new team member with Customer success role.</small>
            </div>
            <button type="button"
              class="btn-close position-absolute"
              data-bs-dismiss="modal" aria-label="Close"
              style="top:20px;right:20px">
            </button>
          </div>
          <div class="modal-body pb-2 pt-0">
            <div class="w-100 px-2 d-flex">
              <img src="/public/img/dashboard/avatar-0.png" class="my-auto" width="40" />
              <div class="w-100 ps-3 ">
                <span class="d-block fw-semibold">James Isaac</span>
                <small class="text-muted">Isaacjames@gmail.com</small>
              </div>
            </div>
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