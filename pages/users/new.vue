<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Add New User - SendMonee',
});
import { ref } from 'vue';

const formstep = ref('personal');
function changeStep(step: string) {
  formstep.value = step;
}

const file = ref<File | null>(null); // Store a single file
const isDragging = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

const handleDrop = (event: DragEvent) => {
  isDragging.value = false;
  if (event.dataTransfer && event.dataTransfer.files.length > 0) {
    processFile(event.dataTransfer.files[0]); // Take only the first file
  }
};

const handleFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    processFile(input.files[0]); // Take only the first file
  }
};

const processFile = (selectedFile: File) => {
  file.value = selectedFile; // Replace the file
};

const triggerFileInput = () => {
  fileInput.value?.click();
};
</script>


<template>
  <div class="page-wrapper bg-light p-4 pt-0 pb-5">
    <header class="w-100 pb-3 mb-4 sticky-top border-bottom bg-light pt-4">
      <h4 class="fw-semibold mb-4">Add User</h4>
      <div class="w-100 d-flex">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold" v-if="formstep=='personal'">Personal info</h6>
          <h6 class="mb-1 fw-semibold" v-else>Upload identification</h6>
          <small class="text-muted" v-if="formstep=='personal'">Update personal details here.</small>
        </div>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3" v-if="formstep=='personal'">Cancel</button>
          <button class="btn btn-sm btn-default me-3" @click="changeStep('personal')" v-else>Back</button>
          <button class="btn btn-sm btn-primary px-3" v-if="formstep=='personal'" @click="changeStep('others')">Next</button>
          <a href="#newUserModal" data-bs-toggle="modal" class="btn btn-sm btn-primary px-3" v-else>Save</a>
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
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Date of Birth</label>
        </div>
        <div class="col-6">
          <input type="date" class="form-control" placeholder="2/08/1994" required />
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Gender</label>
        </div>
        <div class="col-6">
          <select class="form-control" placeholder="2/08/1994" required>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>
      
      <div class="w-100 d-flex py-4">
        <div class="my-auto">
          <h6 class="mb-1 fw-semibold">Address info</h6>
          <small class="text-muted">Update address details here.</small>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Country</label>
        </div>
        <div class="col-6">
          <select class="form-control" placeholder="2/08/1994" required>
            <option value="male">United States</option>
          </select>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>State</label>
        </div>
        <div class="col-6">
          <select class="form-control" placeholder="2/08/1994" required>
            <option value="male">Florida</option>
          </select>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>City</label>
        </div>
        <div class="col-6">
          <select class="form-control" placeholder="2/08/1994" required>
            <option value="male">Texas</option>
          </select>
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3 my-auto">
          <label>Zipcode/Postcode</label>
        </div>
        <div class="col-6">
          <input type="text" class="form-control" required />
        </div>
      </div>
      <div class="row my-forms">
        <div class="col-3">
          <label>Address</label>
        </div>
        <div class="col-6">
          <textarea class="form-control" required></textarea>
        </div>
      </div>
    </form>
    <form class="w-100" v-if="formstep=='others'">
      <div class="row my-forms mb-5">
        <div class="col-3 my-auto">
          <label class="d-block">Documents</label>
          <small class="text-muted">Upload identification documents</small>
        </div>
        <div class="col-6">
          <button type="button"
            class="form-control round-12 p-0 upload-container"
            @dragover.prevent="isDragging = true"
            @dragenter.prevent="isDragging = true"
            @drop.prevent="handleDrop"
            @dragleave="isDragging = false"
            @click="triggerFileInput"
            :class="{ 'is-dragging': isDragging }">
            <input type="file"
              class="d-none"
              ref="fileInput"
              @change="handleFileChange"
              placeholder="First Name" 
              required
            />
            <label class="d-block w-100 text-center p-3">
              <svg class="mb-2" width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="40" height="40" rx="20" fill="#F2F4F7"/>
                <rect x="3" y="3" width="40" height="40" rx="20" stroke="#F9FAFB" stroke-width="6"/>
                <path d="M19.666 26.3333L22.9993 23M22.9993 23L26.3327 26.3333M22.9993 23V30.5M29.666 26.9524C30.6839 26.1117 31.3327 24.8399 31.3327 23.4167C31.3327 20.8854 29.2807 18.8333 26.7493 18.8333C26.5673 18.8333 26.3969 18.7383 26.3044 18.5814C25.2177 16.7374 23.2114 15.5 20.916 15.5C17.4642 15.5 14.666 18.2982 14.666 21.75C14.666 23.4718 15.3622 25.0309 16.4885 26.1613" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="d-block" v-if="file">{{ file.name }}</span>
              <div class="d-block">
                <small v-if="file"><span class="fw-semibold">Click to change</span> or drag and drop</small>
                <small v-else><span class="fw-semibold">Click to upload</span> or drag and drop</small>
              </div>
              <small class="text-muted" v-if="!file">SVG, PNG, JPG or GIF (max. 800x400px)</small>
            </label>
          </button>
        </div>
      </div>
      <h6 class="fw-semibold">Password</h6>
      <small class="text-muted d-block mb-3 border-bottom pb-3">Please enter your current password to change your password.</small>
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
    </form>

    
    
    <!-- new Modal -->
    <div class="modal fade" id="newUserModal" tabindex="-1" aria-labelledby="newUserModalLabel" aria-hidden="true">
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
              <h6 class="modal-title fw-semibold" id="newUserModalLabel">Add new user</h6>
              <small class="text-muted">You have added a new user.</small>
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