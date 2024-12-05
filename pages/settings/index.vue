<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Settings - SendMonee',
});
</script>

<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <div class="w-100 d-flex mb-4">
      <h4 class="fw-semibold my-auto">Settings</h4>
      <div class="ms-auto my-forms mb-0 my-auto search-input">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="search" class="form-control" placeholder="Search">
      </div>
    </div>
    
    <nav class="w-100 d-flex mb-4 settings-tab">
      <ul class="nav nav-pills">
        <li class="nav-item">
          <a href="#myDetailsTab" data-bs-toggle="tab" class="nav-link active">My details</a>
        </li>
        <li class="nav-item">
          <a href="#passwordSettingsTab" data-bs-toggle="tab" class="nav-link">Password</a>
        </li>
        <li class="nav-item">
          <a href="#teamManagementTab" data-bs-toggle="tab" class="nav-link">Team</a>
        </li>
        <li class="nav-item">
          <a href="#permissionsTab" data-bs-toggle="tab" class="nav-link">Permissiona</a>
        </li>
      </ul>
    </nav>

    <section class="mb-4 tab-content">
      <!-- Details Tab -->
      <div class="tab-pane in active" id="myDetailsTab">
        <div class="w-100 d-flex mb-3 border-bottom pb-3">
          <div>
            <h6 class="my-auto fw-semibold">Profile</h6>
            <small class="text-muted">Update your photo and personal details here.</small>
          </div>
          <div class="ms-auto">
            <button class="btn p-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="w-100">
          <div class="my-forms pb-3 border-bottom">
            <div class="row">
              <div class="col-3">
                <label>Name</label>
              </div>
              <div class="col-6">
                <input type="text" value="Deji Adesanwo" class="form-control" required />
              </div>
            </div>
          </div>
          <div class="my-forms pb-3 border-bottom">
            <div class="row">
              <div class="col-3">
                <label>Email</label>
              </div>
              <div class="col-6">
                <input type="email" value="Deji@sendmonee.com" class="form-control" required />
              </div>
            </div>
          </div>
          <div class="my-forms pb-3 border-bottom">
            <div class="row">
              <div class="col-3">
                <label class="d-block">Your photo</label>
                <small class="text-muted">This will be displayed on your profile.</small>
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
          <div class="my-forms pt-3 border-top">
            <div class="row">
              <div class="col-3">
                <label>Role</label>
              </div>
              <div class="col-6">
                <input type="email" value="Admin" class="form-control" required />
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Password settings Tab -->
      <div class="tab-pane" id="passwordSettingsTab">
        <div class="row">
          <div class="col-sm-7">
            <div class="w-100 mb-3 border-bottom pb-3">
              <h6 class="my-auto fw-semibold">Password</h6>
              <small class="text-muted">Please enter your current password to change your password.</small>
            </div>
            <form action="javascript:void(0)" class="w-100">
              <div class="my-forms">
                <label>Current password</label>
                <input type="text" class="form-control" placeholder="••••••••" required />
              </div>
              <div class="my-forms">
                <label>New password</label>
                <input type="text" class="form-control" placeholder="••••••••" required />
                <small class="text-muted">Your new password must be more than 8 characters.</small>
              </div>
              <div class="my-forms">
                <label>Confirm new password</label>
                <input type="text" class="form-control" placeholder="••••••••" required />
              </div>
              <div class="w-100 py-3 border-top text-end">
                <button type="button" class="btn border btn-sm me-3">Cancel</button>
                <button class="btn btn-primary btn-sm">Update password</button>
              </div>
            </form>
          </div>
          <div class="col-sm-5">
            <div class="w-100 d-flex mb-3 border-bottom pb-3">
              <div>
                <h6 class="my-auto fw-semibold mb-2">Where you’re logged in</h6>
                <small class="text-muted d-block" style="line-height:20px;">We’ll alert you via olivia@sendmonee.com if there is any unusual activity on your account.</small>
              </div>
              <div class="ms-auto">
                <button class="btn p-2">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#98A2B3" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="w-100">
              <div class="w-100 d-flex p-2 border-bottom mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 17V21H9V17M5.2 17H18.8C19.9201 17 20.4802 17 20.908 16.782C21.2843 16.5903 21.5903 16.2843 21.782 15.908C22 15.4802 22 14.9201 22 13.8V6.2C22 5.0799 22 4.51984 21.782 4.09202C21.5903 3.71569 21.2843 3.40973 20.908 3.21799C20.4802 3 19.9201 3 18.8 3H5.2C4.07989 3 3.51984 3 3.09202 3.21799C2.71569 3.40973 2.40973 3.71569 2.21799 4.09202C2 4.51984 2 5.07989 2 6.2V13.8C2 14.9201 2 15.4802 2.21799 15.908C2.40973 16.2843 2.71569 16.5903 3.09202 16.782C3.51984 17 4.0799 17 5.2 17Z" stroke="#667085" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div class="w-100 ps-2">
                  <p class="d-flex w-100 m-0">
                    <span>2018 Macbook Pro 15-inch</span>
                    <span class="ms-auto my-auto px-2 round-12 text-success border border-success" style="min-width:75px;">
                      <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <circle cx="4" cy="4" r="3" fill="#039855"/>
                      </svg>
                      <small class="ps-1">Active now</small>
                    </span>
                  </p>
                  <small class="text-muted">Melbourne, Australia • 22 Jan at 10:40am</small>
                </div>
              </div>
              <div class="w-100 d-flex p-2 border-bottom mb-2" v-for="item in [1,2,3,4,5,6,7]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 17V21H9V17M5.2 17H18.8C19.9201 17 20.4802 17 20.908 16.782C21.2843 16.5903 21.5903 16.2843 21.782 15.908C22 15.4802 22 14.9201 22 13.8V6.2C22 5.0799 22 4.51984 21.782 4.09202C21.5903 3.71569 21.2843 3.40973 20.908 3.21799C20.4802 3 19.9201 3 18.8 3H5.2C4.07989 3 3.51984 3 3.09202 3.21799C2.71569 3.40973 2.40973 3.71569 2.21799 4.09202C2 4.51984 2 5.07989 2 6.2V13.8C2 14.9201 2 15.4802 2.21799 15.908C2.40973 16.2843 2.71569 16.5903 3.09202 16.782C3.51984 17 4.0799 17 5.2 17Z" stroke="#667085" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div class="w-100 ps-2">
                  <p class="d-flex w-100 m-0">
                    <span>2018 Macbook Pro 15-inch</span>
                  </p>
                  <small class="text-muted">Melbourne, Australia • 22 Jan at 10:40am</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Team Management Tab -->
      <div class="tab-pane" id="teamManagementTab">
        <div class="w-100 d-flex mb-4">
          <div>
            <h6 class="my-auto fw-semibold">Team management</h6>
            <small class="text-muted">Manage your team members and their account permissions here.</small>
          </div>
          <div class="ms-auto">
            <RouterLink to="/settings/team/new" class="btn btn-sm btn-primary d-flex">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M9.99935 4.16602V15.8327M4.16602 9.99935H15.8327" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="ps-1">Add team</span>
            </RouterLink>
          </div>
        </div>
        <div class="w-100 border rounded-3">
          <table class="table team-table small table-striped">
            <thead>
              <tr>
                <th><input type="checkbox" style="scale:1.1"> <span class="ps-1">Name</span></th>
                <th class="d-flex">
                  <span class="pe-1">Status</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8.00065 3.33398V12.6673M8.00065 12.6673L12.6673 8.00065M8.00065 12.6673L3.33398 8.00065" stroke="#475467" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </th>
                <th>Email address</th>
                <th colspan="2">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div class="d-flex">
                    <input type="checkbox" style="scale:1.1">
                    <div class="ps-2 d-flex">
                      <img src="/img/dashboard/avatar-0.png" class="p3-1" width="30" />
                      <span class="ps-2 my-auto">Olivia Rhye</span>
                    </div>
                  </div>
                </td>
                <td>
                  <small class="px-1 round-12 bg-success-light text-success">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <circle cx="4" cy="4" r="3" fill="#12B76A"/>
                    </svg>
                    <span class="ps-1">Active</span>
                  </small>
                </td>
                <td>olivia@untitledui.com</td>
                <td><span class="bg-info text-info px-1 round-12">Customer success</span></td>
                <td>
                  <button class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M13.3333 4.99935V4.33268C13.3333 3.39926 13.3333 2.93255 13.1517 2.57603C12.9919 2.26243 12.7369 2.00746 12.4233 1.84767C12.0668 1.66602 11.6001 1.66602 10.6667 1.66602H9.33333C8.39991 1.66602 7.9332 1.66602 7.57668 1.84767C7.26308 2.00746 7.00811 2.26243 6.84832 2.57603C6.66667 2.93255 6.66667 3.39926 6.66667 4.33268V4.99935M8.33333 9.58268V13.7493M11.6667 9.58268V13.7493M2.5 4.99935H17.5M15.8333 4.99935V14.3327C15.8333 15.7328 15.8333 16.4329 15.5608 16.9677C15.3212 17.4381 14.9387 17.8205 14.4683 18.0602C13.9335 18.3327 13.2335 18.3327 11.8333 18.3327H8.16667C6.76654 18.3327 6.06647 18.3327 5.53169 18.0602C5.06129 17.8205 4.67883 17.4381 4.43915 16.9677C4.16667 16.4329 4.16667 15.7328 4.16667 14.3327V4.99935" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <RouterLink to="/settings/team/2930" class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M2.39735 15.0973C2.43564 14.7527 2.45478 14.5804 2.50691 14.4194C2.55316 14.2765 2.61851 14.1405 2.70118 14.0152C2.79436 13.8739 2.91694 13.7513 3.16209 13.5061L14.1673 2.5009C15.0878 1.58043 16.5802 1.58043 17.5007 2.5009C18.4211 3.42138 18.4211 4.91376 17.5007 5.83424L6.49542 16.8395C6.25027 17.0846 6.1277 17.2072 5.98639 17.3004C5.86102 17.383 5.72506 17.4484 5.58219 17.4946C5.42115 17.5468 5.24887 17.5659 4.90429 17.6042L2.08398 17.9176L2.39735 15.0973Z" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </RouterLink>
                </td>
              </tr>
              <tr>
                <td>
                  <div class="d-flex">
                    <input type="checkbox" style="scale:1.1">
                    <div class="ps-2 d-flex">
                      <img src="/img/dashboard/avatar-0.png" class="p3-1" width="30" />
                      <span class="ps-2 my-auto">Phoenix Baker</span>
                    </div>
                  </div>
                </td>
                <td>
                  <small class="px-1 round-12 text-dark bg-light">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <circle cx="4" cy="4" r="3" fill="#667085"/>
                    </svg>
                    <span class="ps-1">Offline</span>
                  </small>
                </td>
                <td>olivia@untitledui.com</td>
                <td><span class="bg-success-light text-success px-1 round-12">Admin</span></td>
                <td>
                  <button class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M13.3333 4.99935V4.33268C13.3333 3.39926 13.3333 2.93255 13.1517 2.57603C12.9919 2.26243 12.7369 2.00746 12.4233 1.84767C12.0668 1.66602 11.6001 1.66602 10.6667 1.66602H9.33333C8.39991 1.66602 7.9332 1.66602 7.57668 1.84767C7.26308 2.00746 7.00811 2.26243 6.84832 2.57603C6.66667 2.93255 6.66667 3.39926 6.66667 4.33268V4.99935M8.33333 9.58268V13.7493M11.6667 9.58268V13.7493M2.5 4.99935H17.5M15.8333 4.99935V14.3327C15.8333 15.7328 15.8333 16.4329 15.5608 16.9677C15.3212 17.4381 14.9387 17.8205 14.4683 18.0602C13.9335 18.3327 13.2335 18.3327 11.8333 18.3327H8.16667C6.76654 18.3327 6.06647 18.3327 5.53169 18.0602C5.06129 17.8205 4.67883 17.4381 4.43915 16.9677C4.16667 16.4329 4.16667 15.7328 4.16667 14.3327V4.99935" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <button class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M2.39735 15.0973C2.43564 14.7527 2.45478 14.5804 2.50691 14.4194C2.55316 14.2765 2.61851 14.1405 2.70118 14.0152C2.79436 13.8739 2.91694 13.7513 3.16209 13.5061L14.1673 2.5009C15.0878 1.58043 16.5802 1.58043 17.5007 2.5009C18.4211 3.42138 18.4211 4.91376 17.5007 5.83424L6.49542 16.8395C6.25027 17.0846 6.1277 17.2072 5.98639 17.3004C5.86102 17.383 5.72506 17.4484 5.58219 17.4946C5.42115 17.5468 5.24887 17.5659 4.90429 17.6042L2.08398 17.9176L2.39735 15.0973Z" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <div class="d-flex">
                    <input type="checkbox" style="scale:1.1">
                    <div class="ps-2 d-flex">
                      <img src="/img/dashboard/avatar-0.png" class="p3-1" width="30" />
                      <span class="ps-2 my-auto">Olivia Rhye</span>
                    </div>
                  </div>
                </td>
                <td>
                  <small class="px-1 round-12 bg-success-light text-success">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <circle cx="4" cy="4" r="3" fill="#12B76A"/>
                    </svg>
                    <span class="ps-1">Active</span>
                  </small>
                </td>
                <td>olivia@untitledui.com</td>
                <td><span class="bg-info text-info px-1 round-12">Customer success</span></td>
                <td>
                  <button class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M13.3333 4.99935V4.33268C13.3333 3.39926 13.3333 2.93255 13.1517 2.57603C12.9919 2.26243 12.7369 2.00746 12.4233 1.84767C12.0668 1.66602 11.6001 1.66602 10.6667 1.66602H9.33333C8.39991 1.66602 7.9332 1.66602 7.57668 1.84767C7.26308 2.00746 7.00811 2.26243 6.84832 2.57603C6.66667 2.93255 6.66667 3.39926 6.66667 4.33268V4.99935M8.33333 9.58268V13.7493M11.6667 9.58268V13.7493M2.5 4.99935H17.5M15.8333 4.99935V14.3327C15.8333 15.7328 15.8333 16.4329 15.5608 16.9677C15.3212 17.4381 14.9387 17.8205 14.4683 18.0602C13.9335 18.3327 13.2335 18.3327 11.8333 18.3327H8.16667C6.76654 18.3327 6.06647 18.3327 5.53169 18.0602C5.06129 17.8205 4.67883 17.4381 4.43915 16.9677C4.16667 16.4329 4.16667 15.7328 4.16667 14.3327V4.99935" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <RouterLink to="/settings/team/2930" class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M2.39735 15.0973C2.43564 14.7527 2.45478 14.5804 2.50691 14.4194C2.55316 14.2765 2.61851 14.1405 2.70118 14.0152C2.79436 13.8739 2.91694 13.7513 3.16209 13.5061L14.1673 2.5009C15.0878 1.58043 16.5802 1.58043 17.5007 2.5009C18.4211 3.42138 18.4211 4.91376 17.5007 5.83424L6.49542 16.8395C6.25027 17.0846 6.1277 17.2072 5.98639 17.3004C5.86102 17.383 5.72506 17.4484 5.58219 17.4946C5.42115 17.5468 5.24887 17.5659 4.90429 17.6042L2.08398 17.9176L2.39735 15.0973Z" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </RouterLink>
                </td>
              </tr>
              <tr>
                <td>
                  <div class="d-flex">
                    <input type="checkbox" style="scale:1.1">
                    <div class="ps-2 d-flex">
                      <img src="/img/dashboard/avatar-0.png" class="p3-1" width="30" />
                      <span class="ps-2 my-auto">Phoenix Baker</span>
                    </div>
                  </div>
                </td>
                <td>
                  <small class="px-1 round-12 text-dark bg-light">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <circle cx="4" cy="4" r="3" fill="#667085"/>
                    </svg>
                    <span class="ps-1">Offline</span>
                  </small>
                </td>
                <td>olivia@untitledui.com</td>
                <td><span class="bg-success-light text-success px-1 round-12">Admin</span></td>
                <td>
                  <button class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M13.3333 4.99935V4.33268C13.3333 3.39926 13.3333 2.93255 13.1517 2.57603C12.9919 2.26243 12.7369 2.00746 12.4233 1.84767C12.0668 1.66602 11.6001 1.66602 10.6667 1.66602H9.33333C8.39991 1.66602 7.9332 1.66602 7.57668 1.84767C7.26308 2.00746 7.00811 2.26243 6.84832 2.57603C6.66667 2.93255 6.66667 3.39926 6.66667 4.33268V4.99935M8.33333 9.58268V13.7493M11.6667 9.58268V13.7493M2.5 4.99935H17.5M15.8333 4.99935V14.3327C15.8333 15.7328 15.8333 16.4329 15.5608 16.9677C15.3212 17.4381 14.9387 17.8205 14.4683 18.0602C13.9335 18.3327 13.2335 18.3327 11.8333 18.3327H8.16667C6.76654 18.3327 6.06647 18.3327 5.53169 18.0602C5.06129 17.8205 4.67883 17.4381 4.43915 16.9677C4.16667 16.4329 4.16667 15.7328 4.16667 14.3327V4.99935" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <RouterLink to="/settings/team/2930" class="btn p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M2.39735 15.0973C2.43564 14.7527 2.45478 14.5804 2.50691 14.4194C2.55316 14.2765 2.61851 14.1405 2.70118 14.0152C2.79436 13.8739 2.91694 13.7513 3.16209 13.5061L14.1673 2.5009C15.0878 1.58043 16.5802 1.58043 17.5007 2.5009C18.4211 3.42138 18.4211 4.91376 17.5007 5.83424L6.49542 16.8395C6.25027 17.0846 6.1277 17.2072 5.98639 17.3004C5.86102 17.383 5.72506 17.4484 5.58219 17.4946C5.42115 17.5468 5.24887 17.5659 4.90429 17.6042L2.08398 17.9176L2.39735 15.0973Z" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </RouterLink>
                </td>
              </tr>
            </tbody>
          </table>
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
      </div>
      <!-- Permissions Tab -->
      <div class="tab-pane" id="permissionsTab">
        <div class="w-100 d-flex mb-3 border-bottom pb-3">
          <div>
            <h6 class="my-auto fw-semibold">Permissions</h6>
            <small class="text-muted">Manage your team members roles and permissions</small>
          </div>
        </div>
        <div class="w-100">
          <div class="my-forms pb-3" style="color:#1C2A3A;">
            <div class="row">
              <div class="col-3">
                <label>Admin</label>
              </div>
              <div class="col-6">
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
                <label class="d-flex mb-2">
                  <input type="checkbox" />
                  <small class="ps-2">Reporting and Analytics</small>
                </label>
              </div>
            </div>
          </div>
          <div class="my-forms pb-3" style="color:#1C2A3A;">
            <div class="row">
              <div class="col-3">
                <label>Sub-admin</label>
              </div>
              <div class="col-6">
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
                  <small class="ps-2">Communication</small>
                </label>
              </div>
            </div>
          </div>
          <div class="my-forms m-0" style="color:#1C2A3A;">
            <div class="row">
              <div class="col-3">
                <label>Customer Success</label>
              </div>
              <div class="col-6">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.settings-tab .nav-link {
  color: #667085;
}
.settings-tab .nav-link.active {
  color: #FFF;
  background-color: var(--thm-primary);
}
.team-table td:first-child, .team-table th:first-child {
  padding-left: 25px!important;
}
.team-table td:last-child, .team-table th:last-child {
  padding-right: 25px!important;
}
</style>