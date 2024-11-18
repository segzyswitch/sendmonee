<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'James Smith | User Management - SendMonee',
});
const formdata = ref({
  fname: 'James',
  lname: 'Smith',
  gender: 'male',
  dob: '2/08/1998'
});
</script>


<template>
  <div class="bg-white page-wrapper px-4 pb-5">
    <header class="w-100 d-flex position-relative mb-5">
      <div class="img">
        <img src="/img/dashboard/avatar-lg.png" class="w-100" alt="avatar" />
        <span class="user-status">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <g clip-path="url(#clip0_1208_18862)">
              <path d="M24.7116 5.66715C25.0155 6.40217 25.5989 6.98642 26.3334 7.29145L28.9092 8.35837C29.6443 8.66285 30.2283 9.24688 30.5328 9.98196C30.8373 10.717 30.8373 11.543 30.5328 12.2781L29.4666 14.852C29.162 15.5874 29.1616 16.4142 29.4676 17.1492L30.5319 19.7224C30.6829 20.0865 30.7606 20.4767 30.7606 20.8708C30.7607 21.265 30.6831 21.6553 30.5323 22.0194C30.3815 22.3835 30.1604 22.7143 29.8816 22.993C29.6029 23.2716 29.272 23.4926 28.9078 23.6433L26.3339 24.7095C25.5989 25.0134 25.0146 25.5968 24.7096 26.3314L23.6427 28.9071C23.3382 29.6422 22.7541 30.2262 22.0191 30.5307C21.284 30.8352 20.458 30.8352 19.723 30.5307L17.149 29.4646C16.4139 29.1608 15.5883 29.1614 14.8536 29.4663L12.2779 30.5317C11.5432 30.8355 10.718 30.8352 9.9835 30.531C9.24901 30.2267 8.66532 29.6434 8.36062 28.9091L7.29338 26.3326C6.98946 25.5975 6.40609 25.0133 5.67152 24.7083L3.09575 23.6413C2.36098 23.337 1.77713 22.7533 1.47254 22.0187C1.16795 21.284 1.16753 20.4585 1.47139 19.7235L2.53755 17.1496C2.84128 16.4145 2.84066 15.5888 2.53582 14.8542L1.4712 12.2766C1.32025 11.9125 1.24253 11.5222 1.24247 11.1281C1.2424 10.734 1.32 10.3437 1.47083 9.97956C1.62165 9.61544 1.84275 9.2846 2.12149 9.00595C2.40022 8.72731 2.73113 8.50632 3.09531 8.35561L5.66923 7.28945C6.40362 6.98579 6.98752 6.40316 7.29277 5.66944L8.35969 3.09366C8.66418 2.35857 9.2482 1.77455 9.98328 1.47007C10.7184 1.16559 11.5443 1.16559 12.2794 1.47007L14.8533 2.53623C15.5884 2.83996 16.4141 2.83934 17.1487 2.5345L19.7256 1.47172C20.4605 1.16741 21.2863 1.16748 22.0212 1.4719C22.7562 1.77632 23.3401 2.36017 23.6447 3.09507L24.7119 5.67161L24.7116 5.66715Z" fill="#016D77"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M22.2665 11.8058C22.4803 11.4701 22.5519 11.0631 22.4656 10.6746C22.3794 10.286 22.1423 9.94759 21.8065 9.73383C21.4708 9.52006 21.0638 9.44843 20.6753 9.5347C20.2867 9.62097 19.9483 9.85806 19.7345 10.1938L13.8605 19.4238L11.1725 16.0638C10.924 15.753 10.5622 15.5536 10.1667 15.5095C9.77118 15.4655 9.37436 15.5803 9.06352 15.8288C8.75269 16.0773 8.55331 16.4391 8.50923 16.8347C8.46516 17.2302 8.58001 17.627 8.82852 17.9378L12.8285 22.9378C12.9776 23.1244 13.1691 23.2727 13.387 23.3703C13.6049 23.468 13.843 23.5122 14.0815 23.4993C14.32 23.4864 14.5519 23.4167 14.758 23.2961C14.9641 23.1755 15.1385 23.0074 15.2665 22.8058L22.2665 11.8058Z" fill="white"/>
            </g>
            <defs>
              <clipPath id="clip0_1208_18862">
                <rect width="32" height="32" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </span>
      </div>
      <div class="my-auto ps-3">
        <h4 class="fw-semibold mb-1">James Smith</h4>
        <span class="text-muted">joined 2/24/2023</span>
      </div>
      <div class="ms-auto pt-3">
        <div class="dropdown d-inline">
          <button class="btn btn-sm border me-2" data-bs-toggle="dropdown" aria-expanded="false">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9.9987 10.8332C10.4589 10.8332 10.832 10.4601 10.832 9.99984C10.832 9.5396 10.4589 9.1665 9.9987 9.1665C9.53846 9.1665 9.16536 9.5396 9.16536 9.99984C9.16536 10.4601 9.53846 10.8332 9.9987 10.8332Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M15.832 10.8332C16.2923 10.8332 16.6654 10.4601 16.6654 9.99984C16.6654 9.5396 16.2923 9.1665 15.832 9.1665C15.3718 9.1665 14.9987 9.5396 14.9987 9.99984C14.9987 10.4601 15.3718 10.8332 15.832 10.8332Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M4.16536 10.8332C4.6256 10.8332 4.9987 10.4601 4.9987 9.99984C4.9987 9.5396 4.6256 9.1665 4.16536 9.1665C3.70513 9.1665 3.33203 9.5396 3.33203 9.99984C3.33203 10.4601 3.70513 10.8332 4.16536 10.8332Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <ul class="dropdown-menu shadow p-0" style="width:250px;border:none;">
            <div class="w-100 d-flex p-2 px-3 border-bottom">
              <div class="img my-auto">
                <img src="/public/img/dashboard/avatar-1.png" width="40" />
              </div>
              <div class="ps-2">
                <p class="m-0 d-flex w-100">
                  <span class="text-dark">James Smith</span>
                  <button class="btn p-0 ms-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M15 5L5 15M5 5L15 15" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </p>
                <small class="text-muted">james@sendmonee.com</small>
              </div>
            </div>
            <li>
              <a class="dropdown-item d-flex p-2 px-3" data-bs-toggle="modal" href="#userUpdateModal">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.3327 14C13.3327 13.0696 13.3327 12.6044 13.2179 12.2259C12.9593 11.3736 12.2924 10.7067 11.4401 10.4482C11.0616 10.3333 10.5964 10.3333 9.66601 10.3333H6.33268C5.40231 10.3333 4.93712 10.3333 4.55859 10.4482C3.70632 10.7067 3.03938 11.3736 2.78084 12.2259C2.66602 12.6044 2.66602 13.0696 2.66602 14M10.9993 5C10.9993 6.65685 9.6562 8 7.99935 8C6.34249 8 4.99935 6.65685 4.99935 5C4.99935 3.34315 6.34249 2 7.99935 2C9.6562 2 10.9993 3.34315 10.9993 5Z" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="ps-2 my-auto">Edit profile</span>
              </a>
            </li>
            <li>
              <a class="dropdown-item d-flex p-2 px-3" href="#">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <g clip-path="url(#clip0_1209_10397)">
                    <path d="M8.00065 10.0002C9.10522 10.0002 10.0007 9.10473 10.0007 8.00016C10.0007 6.89559 9.10522 6.00016 8.00065 6.00016C6.89608 6.00016 6.00065 6.89559 6.00065 8.00016C6.00065 9.10473 6.89608 10.0002 8.00065 10.0002Z" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.4855 9.81835C12.4048 10.0011 12.3808 10.2039 12.4164 10.4005C12.4521 10.5971 12.5458 10.7785 12.6855 10.9214L12.7219 10.9577C12.8346 11.0703 12.924 11.204 12.985 11.3511C13.046 11.4983 13.0774 11.656 13.0774 11.8153C13.0774 11.9746 13.046 12.1323 12.985 12.2795C12.924 12.4266 12.8346 12.5603 12.7219 12.6729C12.6093 12.7856 12.4756 12.875 12.3285 12.936C12.1813 12.997 12.0236 13.0284 11.8643 13.0284C11.705 13.0284 11.5473 12.997 11.4001 12.936C11.253 12.875 11.1193 12.7856 11.0067 12.6729L10.9703 12.6365C10.8275 12.4968 10.6461 12.4031 10.4495 12.3674C10.2529 12.3318 10.0501 12.3559 9.86732 12.4365C9.68806 12.5134 9.53519 12.6409 9.4275 12.8035C9.31982 12.9661 9.26204 13.1567 9.26126 13.3517V13.4547C9.26126 13.7762 9.13355 14.0845 8.90623 14.3118C8.67892 14.5391 8.37061 14.6668 8.04914 14.6668C7.72766 14.6668 7.41935 14.5391 7.19204 14.3118C6.96472 14.0845 6.83701 13.7762 6.83701 13.4547V13.4002C6.83232 13.1996 6.76739 13.005 6.65066 12.8418C6.53393 12.6786 6.37079 12.5543 6.18247 12.485C5.99967 12.4043 5.7969 12.3803 5.60029 12.4159C5.40369 12.4516 5.22227 12.5453 5.07944 12.685L5.04308 12.7214C4.9305 12.8341 4.79682 12.9235 4.64967 12.9845C4.50252 13.0455 4.34479 13.0769 4.1855 13.0769C4.02621 13.0769 3.86848 13.0455 3.72133 12.9845C3.57418 12.9235 3.4405 12.8341 3.32792 12.7214C3.21523 12.6088 3.12582 12.4751 3.06482 12.328C3.00382 12.1808 2.97242 12.0231 2.97242 11.8638C2.97242 11.7045 3.00382 11.5468 3.06482 11.3996C3.12582 11.2525 3.21523 11.1188 3.32792 11.0062L3.36429 10.9699C3.50401 10.827 3.59773 10.6456 3.63338 10.449C3.66903 10.2524 3.64496 10.0496 3.56429 9.86683C3.48746 9.68758 3.3599 9.5347 3.1973 9.42702C3.0347 9.31933 2.84416 9.26155 2.64914 9.26077H2.54611C2.22463 9.26077 1.91632 9.13306 1.68901 8.90575C1.46169 8.67843 1.33398 8.37012 1.33398 8.04865C1.33398 7.72717 1.46169 7.41887 1.68901 7.19155C1.91632 6.96423 2.22463 6.83653 2.54611 6.83653H2.60065C2.80125 6.83183 2.99581 6.7669 3.15901 6.65017C3.32222 6.53344 3.44654 6.37031 3.5158 6.18198C3.59648 5.99918 3.62054 5.79641 3.5849 5.59981C3.54925 5.4032 3.45552 5.22179 3.3158 5.07895L3.27944 5.04259C3.16674 4.93001 3.07734 4.79633 3.01634 4.64918C2.95534 4.50203 2.92394 4.3443 2.92394 4.18501C2.92394 4.02572 2.95534 3.86799 3.01634 3.72084C3.07734 3.57369 3.16674 3.44001 3.27944 3.32744C3.39201 3.21474 3.5257 3.12533 3.67284 3.06433C3.81999 3.00333 3.97772 2.97194 4.13701 2.97194C4.29631 2.97194 4.45404 3.00333 4.60118 3.06433C4.74833 3.12533 4.88202 3.21474 4.99459 3.32744L5.03095 3.3638C5.17379 3.50352 5.35521 3.59725 5.55181 3.63289C5.74841 3.66854 5.95119 3.64448 6.13398 3.5638H6.18247C6.36172 3.48697 6.5146 3.35941 6.62228 3.19681C6.72997 3.03421 6.78775 2.84367 6.78853 2.64865V2.54562C6.78853 2.22414 6.91624 1.91584 7.14355 1.68852C7.37087 1.4612 7.67918 1.3335 8.00065 1.3335C8.32213 1.3335 8.63043 1.4612 8.85775 1.68852C9.08507 1.91584 9.21277 2.22414 9.21277 2.54562V2.60016C9.21355 2.79518 9.27134 2.98572 9.37902 3.14832C9.4867 3.31092 9.63958 3.43849 9.81883 3.51531C10.0016 3.59599 10.2044 3.62006 10.401 3.58441C10.5976 3.54876 10.779 3.45503 10.9219 3.31531L10.9582 3.27895C11.0708 3.16625 11.2045 3.07685 11.3516 3.01585C11.4988 2.95485 11.6565 2.92345 11.8158 2.92345C11.9751 2.92345 12.1328 2.95485 12.28 3.01585C12.4271 3.07685 12.5608 3.16625 12.6734 3.27895C12.7861 3.39152 12.8755 3.52521 12.9365 3.67236C12.9975 3.81951 13.0289 3.97723 13.0289 4.13653C13.0289 4.29582 12.9975 4.45355 12.9365 4.6007C12.8755 4.74785 12.7861 4.88153 12.6734 4.9941L12.637 5.03047C12.4973 5.1733 12.4036 5.35472 12.3679 5.55132C12.3323 5.74792 12.3563 5.9507 12.437 6.1335V6.18198C12.5138 6.36124 12.6414 6.51411 12.804 6.6218C12.9666 6.72948 13.1571 6.78726 13.3522 6.78804H13.4552C13.7767 6.78804 14.085 6.91575 14.3123 7.14306C14.5396 7.37038 14.6673 7.67869 14.6673 8.00016C14.6673 8.32164 14.5396 8.62995 14.3123 8.85726C14.085 9.08458 13.7767 9.21228 13.4552 9.21228H13.4007C13.2056 9.21306 13.0151 9.27085 12.8525 9.37853C12.6899 9.48621 12.5623 9.63909 12.4855 9.81835Z" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1209_10397">
                      <rect width="16" height="16" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
                <span class="ps-2 my-auto">Account limit</span>
              </a>
            </li>
            <li>
              <a class="dropdown-item d-flex p-2 px-3" data-bs-toggle="modal" href="#userResetModal">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <g clip-path="url(#clip0_1209_10397)">
                    <path d="M8.00065 10.0002C9.10522 10.0002 10.0007 9.10473 10.0007 8.00016C10.0007 6.89559 9.10522 6.00016 8.00065 6.00016C6.89608 6.00016 6.00065 6.89559 6.00065 8.00016C6.00065 9.10473 6.89608 10.0002 8.00065 10.0002Z" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.4855 9.81835C12.4048 10.0011 12.3808 10.2039 12.4164 10.4005C12.4521 10.5971 12.5458 10.7785 12.6855 10.9214L12.7219 10.9577C12.8346 11.0703 12.924 11.204 12.985 11.3511C13.046 11.4983 13.0774 11.656 13.0774 11.8153C13.0774 11.9746 13.046 12.1323 12.985 12.2795C12.924 12.4266 12.8346 12.5603 12.7219 12.6729C12.6093 12.7856 12.4756 12.875 12.3285 12.936C12.1813 12.997 12.0236 13.0284 11.8643 13.0284C11.705 13.0284 11.5473 12.997 11.4001 12.936C11.253 12.875 11.1193 12.7856 11.0067 12.6729L10.9703 12.6365C10.8275 12.4968 10.6461 12.4031 10.4495 12.3674C10.2529 12.3318 10.0501 12.3559 9.86732 12.4365C9.68806 12.5134 9.53519 12.6409 9.4275 12.8035C9.31982 12.9661 9.26204 13.1567 9.26126 13.3517V13.4547C9.26126 13.7762 9.13355 14.0845 8.90623 14.3118C8.67892 14.5391 8.37061 14.6668 8.04914 14.6668C7.72766 14.6668 7.41935 14.5391 7.19204 14.3118C6.96472 14.0845 6.83701 13.7762 6.83701 13.4547V13.4002C6.83232 13.1996 6.76739 13.005 6.65066 12.8418C6.53393 12.6786 6.37079 12.5543 6.18247 12.485C5.99967 12.4043 5.7969 12.3803 5.60029 12.4159C5.40369 12.4516 5.22227 12.5453 5.07944 12.685L5.04308 12.7214C4.9305 12.8341 4.79682 12.9235 4.64967 12.9845C4.50252 13.0455 4.34479 13.0769 4.1855 13.0769C4.02621 13.0769 3.86848 13.0455 3.72133 12.9845C3.57418 12.9235 3.4405 12.8341 3.32792 12.7214C3.21523 12.6088 3.12582 12.4751 3.06482 12.328C3.00382 12.1808 2.97242 12.0231 2.97242 11.8638C2.97242 11.7045 3.00382 11.5468 3.06482 11.3996C3.12582 11.2525 3.21523 11.1188 3.32792 11.0062L3.36429 10.9699C3.50401 10.827 3.59773 10.6456 3.63338 10.449C3.66903 10.2524 3.64496 10.0496 3.56429 9.86683C3.48746 9.68758 3.3599 9.5347 3.1973 9.42702C3.0347 9.31933 2.84416 9.26155 2.64914 9.26077H2.54611C2.22463 9.26077 1.91632 9.13306 1.68901 8.90575C1.46169 8.67843 1.33398 8.37012 1.33398 8.04865C1.33398 7.72717 1.46169 7.41887 1.68901 7.19155C1.91632 6.96423 2.22463 6.83653 2.54611 6.83653H2.60065C2.80125 6.83183 2.99581 6.7669 3.15901 6.65017C3.32222 6.53344 3.44654 6.37031 3.5158 6.18198C3.59648 5.99918 3.62054 5.79641 3.5849 5.59981C3.54925 5.4032 3.45552 5.22179 3.3158 5.07895L3.27944 5.04259C3.16674 4.93001 3.07734 4.79633 3.01634 4.64918C2.95534 4.50203 2.92394 4.3443 2.92394 4.18501C2.92394 4.02572 2.95534 3.86799 3.01634 3.72084C3.07734 3.57369 3.16674 3.44001 3.27944 3.32744C3.39201 3.21474 3.5257 3.12533 3.67284 3.06433C3.81999 3.00333 3.97772 2.97194 4.13701 2.97194C4.29631 2.97194 4.45404 3.00333 4.60118 3.06433C4.74833 3.12533 4.88202 3.21474 4.99459 3.32744L5.03095 3.3638C5.17379 3.50352 5.35521 3.59725 5.55181 3.63289C5.74841 3.66854 5.95119 3.64448 6.13398 3.5638H6.18247C6.36172 3.48697 6.5146 3.35941 6.62228 3.19681C6.72997 3.03421 6.78775 2.84367 6.78853 2.64865V2.54562C6.78853 2.22414 6.91624 1.91584 7.14355 1.68852C7.37087 1.4612 7.67918 1.3335 8.00065 1.3335C8.32213 1.3335 8.63043 1.4612 8.85775 1.68852C9.08507 1.91584 9.21277 2.22414 9.21277 2.54562V2.60016C9.21355 2.79518 9.27134 2.98572 9.37902 3.14832C9.4867 3.31092 9.63958 3.43849 9.81883 3.51531C10.0016 3.59599 10.2044 3.62006 10.401 3.58441C10.5976 3.54876 10.779 3.45503 10.9219 3.31531L10.9582 3.27895C11.0708 3.16625 11.2045 3.07685 11.3516 3.01585C11.4988 2.95485 11.6565 2.92345 11.8158 2.92345C11.9751 2.92345 12.1328 2.95485 12.28 3.01585C12.4271 3.07685 12.5608 3.16625 12.6734 3.27895C12.7861 3.39152 12.8755 3.52521 12.9365 3.67236C12.9975 3.81951 13.0289 3.97723 13.0289 4.13653C13.0289 4.29582 12.9975 4.45355 12.9365 4.6007C12.8755 4.74785 12.7861 4.88153 12.6734 4.9941L12.637 5.03047C12.4973 5.1733 12.4036 5.35472 12.3679 5.55132C12.3323 5.74792 12.3563 5.9507 12.437 6.1335V6.18198C12.5138 6.36124 12.6414 6.51411 12.804 6.6218C12.9666 6.72948 13.1571 6.78726 13.3522 6.78804H13.4552C13.7767 6.78804 14.085 6.91575 14.3123 7.14306C14.5396 7.37038 14.6673 7.67869 14.6673 8.00016C14.6673 8.32164 14.5396 8.62995 14.3123 8.85726C14.085 9.08458 13.7767 9.21228 13.4552 9.21228H13.4007C13.2056 9.21306 13.0151 9.27085 12.8525 9.37853C12.6899 9.48621 12.5623 9.63909 12.4855 9.81835Z" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1209_10397">
                      <rect width="16" height="16" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
                <span class="ps-2 my-auto">Reset password/pin</span>
              </a>
            </li>
            <li>
              <a class="dropdown-item d-flex p-2 px-3" href="#">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <g clip-path="url(#clip0_1209_10409)">
                    <path d="M12.3558 2.83357C12.5077 3.20109 12.7994 3.49321 13.1667 3.64573L14.4546 4.17919C14.8221 4.33143 15.1142 4.62344 15.2664 4.99098C15.4186 5.35852 15.4186 5.77149 15.2664 6.13903L14.7333 7.426C14.581 7.7937 14.5808 8.20709 14.7338 8.57461L15.266 9.86119C15.3414 10.0432 15.3803 10.2384 15.3803 10.4354C15.3804 10.6325 15.3416 10.8276 15.2661 11.0097C15.1907 11.1918 15.0802 11.3572 14.9408 11.4965C14.8014 11.6358 14.636 11.7463 14.4539 11.8217L13.1669 12.3547C12.7994 12.5067 12.5073 12.7984 12.3548 13.1657L11.8213 14.4536C11.6691 14.8211 11.3771 15.1131 11.0095 15.2654C10.642 15.4176 10.229 15.4176 9.86148 15.2654L8.57452 14.7323C8.20696 14.5804 7.79415 14.5807 7.42682 14.7331L6.13894 15.2658C5.7716 15.4177 5.35899 15.4176 4.99175 15.2655C4.6245 15.1134 4.33266 14.8217 4.18031 14.4545L3.64669 13.1663C3.49473 12.7988 3.20305 12.5066 2.83576 12.3541L1.54787 11.8207C1.18049 11.6685 0.888567 11.3767 0.736269 11.0093C0.583973 10.642 0.583766 10.2292 0.735695 9.86175L1.26877 8.57478C1.42064 8.20723 1.42033 7.79441 1.26791 7.42709L0.735598 6.13828C0.660127 5.95624 0.621266 5.76111 0.621234 5.56405C0.621202 5.36698 0.660001 5.17184 0.735414 4.98978C0.810827 4.80772 0.921376 4.6423 1.06074 4.50298C1.20011 4.36365 1.36557 4.25316 1.54765 4.1778L2.83462 3.64473C3.20181 3.4929 3.49376 3.20158 3.64639 2.83472L4.17985 1.54683C4.33209 1.17929 4.6241 0.887276 4.99164 0.735035C5.35918 0.582794 5.77215 0.582794 6.13969 0.735035L7.42666 1.26811C7.79421 1.41998 8.20702 1.41967 8.57435 1.26725L9.86278 0.735862C10.2303 0.583706 10.6431 0.583737 11.0106 0.735948C11.3781 0.888159 11.6701 1.18009 11.8223 1.54753L12.3559 2.8358L12.3558 2.83357Z" fill="#344054"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M11.1333 5.90291C11.2401 5.73503 11.276 5.53157 11.2328 5.33728C11.1897 5.14299 11.0711 4.9738 10.9033 4.86691C10.7354 4.76003 10.5319 4.72422 10.3376 4.76735C10.1433 4.81048 9.97414 4.92903 9.86726 5.09691L6.93026 9.71191L5.58626 8.03191C5.46201 7.8765 5.2811 7.7768 5.08335 7.75477C4.88559 7.73273 4.68718 7.79016 4.53176 7.91441C4.37634 8.03867 4.27665 8.21957 4.25462 8.41733C4.23258 8.61508 4.29001 8.8135 4.41426 8.96891L6.41426 11.4689C6.4888 11.5622 6.58453 11.6363 6.6935 11.6852C6.80246 11.734 6.92151 11.7561 7.04075 11.7497C7.15998 11.7432 7.27595 11.7084 7.37901 11.6481C7.48206 11.5877 7.56923 11.5037 7.63326 11.4029L11.1333 5.90291Z" fill="white"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1209_10409">
                      <rect width="16" height="16" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
                <span class="ps-2 my-auto">Verif KYC</span>
              </a>
            </li>
            <li>
              <a class="dropdown-item d-flex p-2 px-3" data-bs-toggle="modal" href="#deleteUserModal">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10.6667 11.3333L14 8M14 8L10.6667 4.66667M14 8H6M6 2H5.2C4.0799 2 3.51984 2 3.09202 2.21799C2.7157 2.40973 2.40973 2.71569 2.21799 3.09202C2 3.51984 2 4.07989 2 5.2V10.8C2 11.9201 2 12.4802 2.21799 12.908C2.40973 13.2843 2.71569 13.5903 3.09202 13.782C3.51984 14 4.0799 14 5.2 14H6" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="ps-2 my-auto text-danger">Delete user</span>
              </a>
            </li>
          </ul>
        </div>
        <button class="btn btn-sm border me-2" data-bs-target="#suspendUserModal" data-bs-toggle="modal">Suspend user</button>
        <button class="btn btn-sm btn-primary" data-bs-target="#deleteUserModal" data-bs-toggle="modal">Delete user</button>
      </div>
    </header>
    
    <section class="w-100 mb-4">
      <h6 class="fw-semibold">Wallet Balance</h6>
      <div class="row">
        <div class="col-3">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">United states Dollar</small>
            <h4 class="fw-semibold m-0">$2,420</h4>
          </div>
        </div>
        <div class="col-3">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">Nigerian Naira</small>
            <h4 class="fw-semibold m-0">₦1,210</h4>
          </div>
        </div>
        <div class="col-3">
          <div class="w-100 shadow-sm border round-12 p-3">
            <small class="text-muted d-block mb-1">British Pounds</small>
            <h4 class="fw-semibold m-0">€1,210</h4>
          </div>
        </div>
      </div>
    </section>

    <section class="row mb-4">
      <div class="col-4">
        <div class="w-100 mb-2">
          <small class="text-muted">Location</small>
          <p><img src="/public/img/flags/GB.png" width="20" /> London, United Kingdom</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Phone number</small>
          <p class="text-primary">+447985709873</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Email</small>
          <p class="text-primary">jamessmith@sendmonee.com</p>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Date of birth</small>
          <p class="text-primary">20th July 1994</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Gender</small>
          <p class="text-primary">Male</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Status</small>
          <p class="text-primary">Verified</p>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">City/Town</small>
          <p class="text-primary">London</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Address</small>
          <p class="text-primary">1 Essex</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Postcode/Zip code</small>
          <p class="text-primary">29983774</p>
        </div>
      </div>
    </section>

    <section class="row mb-4">
      <div class="col-4">
        <h6 class="fw-semibold">Documents</h6>
        <div class="w-100 d-flex card-header p-2 rounded-3 border" style="background-color:#F4EBFF;">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="32" height="32" rx="16" fill="#F4EBFF"/>
            <rect x="2" y="2" width="32" height="32" rx="16" stroke="#F9F5FF" stroke-width="4"/>
            <path d="M19.3346 11.5126V14.2663C19.3346 14.6397 19.3346 14.8264 19.4073 14.969C19.4712 15.0944 19.5732 15.1964 19.6986 15.2603C19.8412 15.333 20.0279 15.333 20.4013 15.333H23.155M23.3346 16.6585V21.4663C23.3346 22.5864 23.3346 23.1465 23.1166 23.5743C22.9249 23.9506 22.6189 24.2566 22.2426 24.4484C21.8148 24.6663 21.2547 24.6663 20.1346 24.6663H15.868C14.7479 24.6663 14.1878 24.6663 13.76 24.4484C13.3837 24.2566 13.0777 23.9506 12.886 23.5743C12.668 23.1465 12.668 22.5864 12.668 21.4663V14.533C12.668 13.4129 12.668 12.8529 12.886 12.425C13.0777 12.0487 13.3837 11.7427 13.76 11.551C14.1878 11.333 14.7479 11.333 15.868 11.333H18.0092C18.4983 11.333 18.7429 11.333 18.9731 11.3883C19.1772 11.4373 19.3723 11.5181 19.5512 11.6277C19.753 11.7514 19.926 11.9244 20.2719 12.2703L22.3974 14.3957C22.7433 14.7417 22.9162 14.9146 23.0399 15.1164C23.1496 15.2954 23.2304 15.4905 23.2794 15.6945C23.3346 15.9247 23.3346 16.1693 23.3346 16.6585Z" stroke="#FED402" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="ps-2">
            <small class="d-block">Drivers licence .pdf</small>
            <small class="d-block">200 KB</small>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-4">
      <div class="w-100 d-flex border-bottom py-2 mb-3">
        <h6 class="my-auto fw-semibold">Recent activity</h6>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="row">
        <div class="col-6">
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img">
              <img src="/img/dashboard/avatar-1.png" alt="avatar" />
              <span class="indicator"></span>
            </div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-1.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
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
      <div class="w-100 border rounded-3 p-3">
        <table class="table small">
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
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">TXN001</span></td>
              <td>May 5, 4:20 PM</td>
              <td>USD</td>
              <td>3050.74</td>
              <td><span class="bg-success-light text-success rounded px-1">Successful</span></td>
              <td><a href="javascript:void(0)" class="text-warning">Manage</a></td>
            </tr>
            <tr>
              <td><input type="checkbox" style="scale:1.1"> <span class="ps-1">TXN001</span></td>
              <td>May 5, 4:20 PM</td>
              <td>USD</td>
              <td>3050.74</td>
              <td><span class="bg-success-light text-success rounded px-1">Successful</span></td>
              <td><a href="javascript:void(0)" class="text-warning">Manage</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="w-100 d-flex py-2 px-4">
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
    </section>
    
    <section class="mb-4">
      <div class="w-100 d-flex border-bottom py-2">
        <h6 class="my-auto fw-semibold">Wallet listed</h6>
        <div class="ms-auto">
          <button class="btn btn-sm btn-default me-3">Download</button>
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="row py-3">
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
        <div class="p-3">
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
            <tbody>
              <tr>
                <td>
                  <input type="checkbox" style="scale:1.1">
                  <span class="ps-2"><img src="/img/flags/GB.png" width="30" /> GBP</span>
                </td>
                <td>$1.35</td>
                <td>$30,000</td>
                <td>Jan 13, 2022</td>
                <td>Active</td>
                <td><a href="#listedWalletsModal" data-bs-toggle="modal" class="text-warning">Manage</a></td>
              </tr>
              <tr>
                <td>
                  <input type="checkbox" style="scale:1.1">
                  <span class="ps-2"><img src="/img/flags/US.png" width="30" /> USD</span>
                </td>
                <td>$1.35</td>
                <td>$30,000</td>
                <td>Jan 13, 2022</td>
                <td>Active</td>
                <td><a href="#listedWalletsModal" data-bs-toggle="modal" class="text-warning">Manage</a></td>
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


    <!-- Update Modal -->
    <div class="modal fade" id="userUpdateModal" tabindex="-1" aria-labelledby="userUpdateModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header border-0">
            <div class="w-100 text-center">
              <h1 class="modal-title fs-5" id="userUpdateModalLabel">Edit user profile</h1>
              <small class="text-muted">Edit user profile</small>
            </div>
            <button type="button" class="btn-close mb-auto" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body px-4">
            <div class="w-100 d-flex mb-4">
              <div class="position-relative img mx-auto">
                <img src="/img/dashboard/avatar-lg.png" width="101" alt="avatar" />
                <span class="user-status">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <g clip-path="url(#clip0_1208_23645)">
                      <path d="M15.4442 3.54209C15.6342 4.00148 15.9988 4.36664 16.4579 4.55728L18.0678 5.2241C18.5272 5.41441 18.8922 5.77942 19.0825 6.23885C19.2728 6.69828 19.2728 7.21448 19.0825 7.67391L18.4162 9.28262C18.2258 9.74225 18.2255 10.259 18.4168 10.7184L19.082 12.3266C19.1763 12.5542 19.2249 12.7981 19.2249 13.0444C19.225 13.2907 19.1765 13.5347 19.0822 13.7622C18.9879 13.9898 18.8497 14.1966 18.6755 14.3707C18.5013 14.5449 18.2945 14.683 18.0669 14.7772L16.4582 15.4436C15.9988 15.6335 15.6336 15.9981 15.443 16.4572L14.7762 18.0671C14.5859 18.5265 14.2209 18.8915 13.7614 19.0818C13.302 19.2721 12.7858 19.2721 12.3264 19.0818L10.7177 18.4155C10.2582 18.2256 9.7422 18.226 9.28304 18.4165L7.67318 19.0824C7.21401 19.2723 6.69825 19.2721 6.2392 19.082C5.78014 18.8918 5.41533 18.5272 5.2249 18.0683L4.55788 16.458C4.36793 15.9986 4.00332 15.6334 3.54421 15.4428L1.93435 14.776C1.47513 14.5857 1.11022 14.221 0.919849 13.7618C0.729477 13.3026 0.729219 12.7867 0.919131 12.3273L1.58548 10.7186C1.77531 10.2592 1.77492 9.74314 1.5844 9.28398L0.91901 7.67297C0.824671 7.44542 0.776094 7.20151 0.776054 6.95518C0.776015 6.70885 0.824513 6.46493 0.91878 6.23735C1.01305 6.00977 1.15123 5.803 1.32544 5.62884C1.49965 5.45469 1.70647 5.31657 1.93408 5.22238L3.54278 4.55603C4.00178 4.36624 4.36671 4.0021 4.55749 3.54352L5.22432 1.93366C5.41462 1.47423 5.77964 1.10922 6.23906 0.918916C6.69849 0.728615 7.2147 0.728615 7.67413 0.918916L9.28283 1.58526C9.74227 1.7751 10.2583 1.77471 10.7174 1.58419L12.328 0.919949C12.7874 0.729755 13.3034 0.729794 13.7628 0.920057C14.2221 1.11032 14.5871 1.47523 14.7774 1.93454L15.4444 3.54488L15.4442 3.54209Z" fill="#016D77"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.9166 7.37876C14.0502 7.16891 14.0949 6.91458 14.041 6.67172C13.9871 6.42886 13.8389 6.21737 13.6291 6.08376C13.4192 5.95016 13.1649 5.90539 12.922 5.95931C12.6792 6.01323 12.4677 6.16141 12.3341 6.37126L8.66283 12.14L6.98283 10.04C6.82751 9.84574 6.60138 9.72113 6.35418 9.69358C6.10699 9.66604 5.85897 9.73782 5.6647 9.89314C5.47043 10.0485 5.34582 10.2746 5.31827 10.5218C5.29073 10.769 5.36251 11.017 5.51783 11.2113L8.01783 14.3363C8.111 14.4529 8.23066 14.5456 8.36687 14.6066C8.50308 14.6676 8.65189 14.6953 8.80094 14.6872C8.94998 14.6791 9.09494 14.6356 9.22376 14.5602C9.35258 14.4848 9.46154 14.3798 9.54158 14.2538L13.9166 7.37876Z" fill="white"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_1208_23645">
                        <rect width="20" height="20" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </span>
              </div>
            </div>
            <form class="w-100">
              <div class="my-forms">
                <label>First name</label>
                <input type="text" class="form-control" v-model="formdata.fname" required />
              </div>
              <div class="my-forms">
                <label>Last name</label>
                <input type="text" class="form-control" v-model="formdata.lname" required />
              </div>
              <div class="my-forms">
                <label>Gender</label>
                <select class="form-control" v-model="formdata.gender" required>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div class="my-forms">
                <label>Date of birth</label>
                <input type="date" class="form-control" v-model="formdata.dob" required />
              </div>
            </form>
          </div>
          <div class="modal-footer d-block px-2 border-0">
            <div class="row mb-3">
              <div class="col-6">
                <button type="button" class="btn border w-100" data-bs-dismiss="modal">Close</button>
              </div>
              <div class="col-6">
                <button type="button" class="btn btn-primary w-100">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Delete Modal -->
    <div class="modal fade" id="deleteUserModal" tabindex="-1" aria-labelledby="deleteUserModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0 position-relative">
            <div class="w-100 text-center">
              <svg class="mb-3" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="48" height="48" rx="24" fill="#FEE4E2"/>
                <rect x="4" y="4" width="48" height="48" rx="24" stroke="#FEF3F2" stroke-width="8"/>
                <path d="M32 22V21.2C32 20.0799 32 19.5198 31.782 19.092C31.5903 18.7157 31.2843 18.4097 30.908 18.218C30.4802 18 29.9201 18 28.8 18H27.2C26.0799 18 25.5198 18 25.092 18.218C24.7157 18.4097 24.4097 18.7157 24.218 19.092C24 19.5198 24 20.0799 24 21.2V22M26 27.5V32.5M30 27.5V32.5M19 22H37M35 22V33.2C35 34.8802 35 35.7202 34.673 36.362C34.3854 36.9265 33.9265 37.3854 33.362 37.673C32.7202 38 31.8802 38 30.2 38H25.8C24.1198 38 23.2798 38 22.638 37.673C22.0735 37.3854 21.6146 36.9265 21.327 36.362C21 35.7202 21 34.8802 21 33.2V22" stroke="#D92D20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <h6 class="modal-title fw-semibold" id="deleteUserModalLabel">Delete User account</h6>
              <small class="text-muted">Are you sure you want to delete this user? This action cannot be undone.</small>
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
    
    <!-- Suspend Modal -->
    <div class="modal fade" id="suspendUserModal" tabindex="-1" aria-labelledby="suspendUserModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0 position-relative">
            <div class="w-100 text-center">
              <svg class="mb-3" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="48" height="48" rx="24" fill="#FEFAE2"/>
                <rect x="4" y="4" width="48" height="48" rx="24" stroke="#FEFAE2" stroke-width="8"/>
                <path d="M28 18C22.49 18 18 22.49 18 28C18 33.51 22.49 38 28 38C33.51 38 38 33.51 38 28C38 22.49 33.51 18 28 18ZM27.25 24C27.25 23.59 27.59 23.25 28 23.25C28.41 23.25 28.75 23.59 28.75 24V29C28.75 29.41 28.41 29.75 28 29.75C27.59 29.75 27.25 29.41 27.25 29V24ZM28.92 32.38C28.87 32.51 28.8 32.61 28.71 32.71C28.61 32.8 28.5 32.87 28.38 32.92C28.26 32.97 28.13 33 28 33C27.87 33 27.74 32.97 27.62 32.92C27.5 32.87 27.39 32.8 27.29 32.71C27.2 32.61 27.13 32.51 27.08 32.38C27.03 32.26 27 32.13 27 32C27 31.87 27.03 31.74 27.08 31.62C27.13 31.5 27.2 31.39 27.29 31.29C27.39 31.2 27.5 31.13 27.62 31.08C27.86 30.98 28.14 30.98 28.38 31.08C28.5 31.13 28.61 31.2 28.71 31.29C28.8 31.39 28.87 31.5 28.92 31.62C28.97 31.74 29 31.87 29 32C29 32.13 28.97 32.26 28.92 32.38Z" fill="#FED402"/>
              </svg>
              <h6 class="modal-title fw-semibold" id="suspendUserModalLabel">Deactivate User account</h6>
              <small class="text-muted">Are you sure you want to suspend this user? This action cannot be undone.</small>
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
                <button type="button" class="btn btn-primary w-100">Deactivate</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reset Modal -->
    <div class="modal fade" id="userResetModal" tabindex="-1" aria-labelledby="userResetModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header border-0">
            <div class="w-100 text-center">
              <h1 class="modal-title fs-5" id="userResetModalLabel">Reset Password/Pin</h1>
              <small class="text-muted">Reset password/pin for users</small>
            </div>
            <button type="button" class="btn-close mb-auto" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body px-4">
            <div class="reset-select">
              <input type="radio" name="reset-input" id="reset-via-email" class="radio" />
              <label for="reset-via-email">
                <svg width="37" height="36" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g style="mix-blend-mode:multiply">
                  <rect x="2.5" y="2" width="32" height="32" rx="16" fill="#F6F6F6"/>
                  <rect x="2.5" y="2" width="32" height="32" rx="16" stroke="#F3F7F7" stroke-width="4"/>
                  <path d="M22.334 12.3335H15.6673C13.6673 12.3335 12.334 13.3335 12.334 15.6668V20.3335C12.334 22.6668 13.6673 23.6668 15.6673 23.6668H22.334C24.334 23.6668 25.6673 22.6668 25.6673 20.3335V15.6668C25.6673 13.3335 24.334 12.3335 22.334 12.3335ZM22.6473 16.3935L20.5607 18.0602C20.1207 18.4135 19.5607 18.5868 19.0007 18.5868C18.4407 18.5868 17.874 18.4135 17.4407 18.0602L15.354 16.3935C15.1407 16.2202 15.1073 15.9002 15.274 15.6868C15.4473 15.4735 15.7607 15.4335 15.974 15.6068L18.0607 17.2735C18.5673 17.6802 19.4273 17.6802 19.934 17.2735L22.0207 15.6068C22.234 15.4335 22.554 15.4668 22.7207 15.6868C22.894 15.9002 22.8607 16.2202 22.6473 16.3935Z" fill="#016D77"/>
                  </g>
                </svg>
                <div class="w-100 px-2">
                  <span class="text-primary d-block">Resend OTP for password reset via mail</span>
                  <small>Resend otp to users email for password reset</small>
                </div>
                <div class="checkmark mb-auto">
                  <svg class="open" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="white"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#D0D5DD"/>
                  </svg>
                  <svg class="check" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="#016D77"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#016D77"/>
                    <path d="M11.8327 5.5L7.24935 10.0833L5.16602 8" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </label>
            </div>
            <div class="reset-select">
              <input type="radio" name="reset-input" id="reset-via-number" class="radio" />
              <label for="reset-via-number">
                <svg width="37" height="36" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g style="mix-blend-mode:multiply">
                  <rect x="2.5" y="2" width="32" height="32" rx="16" fill="#F6F6F6"/>
                  <rect x="2.5" y="2" width="32" height="32" rx="16" stroke="#F3F7F7" stroke-width="4"/>
                  <path d="M11.834 17.9999L18.2621 21.214C18.3496 21.2577 18.3933 21.2795 18.4392 21.2882C18.4798 21.2958 18.5215 21.2958 18.5621 21.2882C18.608 21.2795 18.6517 21.2577 18.7392 21.214L25.1673 17.9999M11.834 21.3332L18.2621 24.5473C18.3496 24.591 18.3933 24.6129 18.4392 24.6215C18.4798 24.6291 18.5215 24.6291 18.5621 24.6215C18.608 24.6129 18.6517 24.591 18.7392 24.5473L25.1673 21.3332M11.834 14.6665L18.2621 11.4525C18.3496 11.4087 18.3933 11.3869 18.4392 11.3783C18.4798 11.3707 18.5215 11.3707 18.5621 11.3783C18.608 11.3869 18.6517 11.4087 18.7392 11.4525L25.1673 14.6665L18.7392 17.8806C18.6517 17.9244 18.608 17.9462 18.5621 17.9548C18.5215 17.9624 18.4798 17.9624 18.4392 17.9548C18.3933 17.9462 18.3496 17.9244 18.2621 17.8806L11.834 14.6665Z" stroke="#016D77" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                </svg>
                <div class="w-100 px-2">
                  <span class="text-primary d-block">Resend OTP for password reset via number</span>
                  <small>Resend otp to users number for password reset</small>
                </div>
                <div class="checkmark mb-auto">
                  <svg class="open" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="white"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#D0D5DD"/>
                  </svg>
                  <svg class="check" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="#016D77"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#016D77"/>
                    <path d="M11.8327 5.5L7.24935 10.0833L5.16602 8" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </label>
            </div>
            <div class="reset-select">
              <input type="radio" name="reset-input" id="reset-via-mail" class="radio" />
              <label for="reset-via-mail">
                <svg width="37" height="36" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g style="mix-blend-mode:multiply">
                  <rect x="2.5" y="2" width="32" height="32" rx="16" fill="#F6F6F6"/>
                  <rect x="2.5" y="2" width="32" height="32" rx="16" stroke="#F3F7F7" stroke-width="4"/>
                  <path d="M22.334 12.3335H15.6673C13.6673 12.3335 12.334 13.3335 12.334 15.6668V20.3335C12.334 22.6668 13.6673 23.6668 15.6673 23.6668H22.334C24.334 23.6668 25.6673 22.6668 25.6673 20.3335V15.6668C25.6673 13.3335 24.334 12.3335 22.334 12.3335ZM22.6473 16.3935L20.5607 18.0602C20.1207 18.4135 19.5607 18.5868 19.0007 18.5868C18.4407 18.5868 17.874 18.4135 17.4407 18.0602L15.354 16.3935C15.1407 16.2202 15.1073 15.9002 15.274 15.6868C15.4473 15.4735 15.7607 15.4335 15.974 15.6068L18.0607 17.2735C18.5673 17.6802 19.4273 17.6802 19.934 17.2735L22.0207 15.6068C22.234 15.4335 22.554 15.4668 22.7207 15.6868C22.894 15.9002 22.8607 16.2202 22.6473 16.3935Z" fill="#016D77"/>
                  </g>
                </svg>
                <div class="w-100 px-2">
                  <span class="text-primary d-block">Resend OTP for Pin reset via mail</span>
                  <small>Resend otp to users mail for pin reset</small>
                </div>
                <div class="checkmark mb-auto">
                  <svg class="open" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="white"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#D0D5DD"/>
                  </svg>
                  <svg class="check" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="#016D77"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#016D77"/>
                    <path d="M11.8327 5.5L7.24935 10.0833L5.16602 8" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </label>
            </div>
            <div class="reset-select">
              <input type="radio" name="reset-input" id="reset-via-number-pin" class="radio" />
              <label for="reset-via-number-pin">
                <svg width="37" height="36" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g style="mix-blend-mode:multiply">
                  <rect x="2.5" y="2" width="32" height="32" rx="16" fill="#F6F6F6"/>
                  <rect x="2.5" y="2" width="32" height="32" rx="16" stroke="#F3F7F7" stroke-width="4"/>
                  <path d="M11.834 17.9999L18.2621 21.214C18.3496 21.2577 18.3933 21.2795 18.4392 21.2882C18.4798 21.2958 18.5215 21.2958 18.5621 21.2882C18.608 21.2795 18.6517 21.2577 18.7392 21.214L25.1673 17.9999M11.834 21.3332L18.2621 24.5473C18.3496 24.591 18.3933 24.6129 18.4392 24.6215C18.4798 24.6291 18.5215 24.6291 18.5621 24.6215C18.608 24.6129 18.6517 24.591 18.7392 24.5473L25.1673 21.3332M11.834 14.6665L18.2621 11.4525C18.3496 11.4087 18.3933 11.3869 18.4392 11.3783C18.4798 11.3707 18.5215 11.3707 18.5621 11.3783C18.608 11.3869 18.6517 11.4087 18.7392 11.4525L25.1673 14.6665L18.7392 17.8806C18.6517 17.9244 18.608 17.9462 18.5621 17.9548C18.5215 17.9624 18.4798 17.9624 18.4392 17.9548C18.3933 17.9462 18.3496 17.9244 18.2621 17.8806L11.834 14.6665Z" stroke="#016D77" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                </svg>
                <div class="w-100 px-2">
                  <span class="text-primary d-block">Resend OTP for Pin reset via number</span>
                  <small>Resend otp to users number for password reset</small>
                </div>
                <div class="checkmark mb-auto">
                  <svg class="open" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="white"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#D0D5DD"/>
                  </svg>
                  <svg class="check" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="#016D77"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#016D77"/>
                    <path d="M11.8327 5.5L7.24935 10.0833L5.16602 8" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </label>
            </div>
            <div class="reset-select">
              <input type="radio" name="reset-input" id="reset-via-mail-pin" class="radio" />
              <label for="reset-via-mail-pin">
                <svg width="37" height="36" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g style="mix-blend-mode:multiply">
                  <rect x="2.5" y="2" width="32" height="32" rx="16" fill="#F6F6F6"/>
                  <rect x="2.5" y="2" width="32" height="32" rx="16" stroke="#F3F7F7" stroke-width="4"/>
                  <path d="M22.334 12.3335H15.6673C13.6673 12.3335 12.334 13.3335 12.334 15.6668V20.3335C12.334 22.6668 13.6673 23.6668 15.6673 23.6668H22.334C24.334 23.6668 25.6673 22.6668 25.6673 20.3335V15.6668C25.6673 13.3335 24.334 12.3335 22.334 12.3335ZM22.6473 16.3935L20.5607 18.0602C20.1207 18.4135 19.5607 18.5868 19.0007 18.5868C18.4407 18.5868 17.874 18.4135 17.4407 18.0602L15.354 16.3935C15.1407 16.2202 15.1073 15.9002 15.274 15.6868C15.4473 15.4735 15.7607 15.4335 15.974 15.6068L18.0607 17.2735C18.5673 17.6802 19.4273 17.6802 19.934 17.2735L22.0207 15.6068C22.234 15.4335 22.554 15.4668 22.7207 15.6868C22.894 15.9002 22.8607 16.2202 22.6473 16.3935Z" fill="#016D77"/>
                  </g>
                </svg>
                <div class="w-100 px-2">
                  <span class="text-primary d-block">Reset pin via mail</span>
                  <small>Send a reset pin mail to user</small>
                </div>
                <div class="checkmark mb-auto">
                  <svg class="open" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="white"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#D0D5DD"/>
                  </svg>
                  <svg class="check" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="#016D77"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#016D77"/>
                    <path d="M11.8327 5.5L7.24935 10.0833L5.16602 8" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </label>
            </div>
            <div class="reset-select">
              <input type="radio" name="reset-input" id="reset-via-main-link" class="radio" />
              <label for="reset-via-main-link">
                <svg width="37" height="36" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g style="mix-blend-mode:multiply">
                  <rect x="2.5" y="2" width="32" height="32" rx="16" fill="#F6F6F6"/>
                  <rect x="2.5" y="2" width="32" height="32" rx="16" stroke="#F3F7F7" stroke-width="4"/>
                  <path d="M19.1672 11.333L13.2295 18.4582C12.997 18.7373 12.8807 18.8768 12.8789 18.9946C12.8774 19.0971 12.923 19.1945 13.0027 19.2589C13.0944 19.333 13.276 19.333 13.6392 19.333H18.5006L17.8339 24.6663L23.7716 17.5411C24.0041 17.2621 24.1204 17.1225 24.1222 17.0047C24.1237 16.9023 24.0781 16.8048 23.9984 16.7404C23.9067 16.6663 23.7251 16.6663 23.3619 16.6663H18.5006L19.1672 11.333Z" stroke="#016D77" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                </svg>
                <div class="w-100 px-2">
                  <span class="text-primary d-block">Reset password via mail</span>
                  <small>Send a reset password mail to user</small>
                </div>
                <div class="checkmark mb-auto">
                  <svg class="open" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="white"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#D0D5DD"/>
                  </svg>
                  <svg class="check" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" fill="#016D77"/>
                    <rect x="1" y="0.5" width="15" height="15" rx="7.5" stroke="#016D77"/>
                    <path d="M11.8327 5.5L7.24935 10.0833L5.16602 8" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </label>
            </div>
          </div>
          <div class="modal-footer d-block px-2 border-0">
            <div class="row mb-3">
              <div class="col-6">
                <button type="button" class="btn border w-100" data-bs-dismiss="modal">Close</button>
              </div>
              <div class="col-6">
                <button type="button" class="btn btn-primary w-100">Confirm</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Listed Wallets Modal -->
    <div class="modal fade" id="listedWalletsModal" tabindex="-1" aria-labelledby="listedWalletsModalLabel" aria-hidden="true">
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
                <label class="currency">₦</label>
                <button class="form-control border-primary">1,000,000.00</button>
                <label class="currency-name">
                  <img src="/img/flags/NG.png" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">NGN</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Exchange rate</label>
              <div class="wallet-input">
                <label class="currency">$</label>
                <button class="form-control border-primary">1,000,000.00</button>
                <label class="currency-name">
                  <img src="/img/flags/CA.png" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">CAD</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Minimum amount</label>
              <div class="wallet-input">
                <label class="currency">£</label>
                <button class="form-control border-primary">1,000,000.00</button>
                <label class="currency-name">
                  <img src="/img/flags/GB.png" class="my-auto" width="18" />
                  <span class="ps-1 my-auto">GBP</span>
                </label>
              </div>
            </div>
            <div class="my-forms">
              <label>Payment method</label>
              <button class="form-control border-primary">Bank Transfer</button>
            </div>
            <div class="my-forms m-0">
              <label>Status</label>
              <button class="form-control border-primary">Active</button>
            </div>
          </div>
          <div class="modal-footer d-block px-2 border-0">
            <div class="row mb-3">
              <div class="col-6">
                <button type="button" data-bs-dismiss="modal" data-bs-toggle="modal" data-bs-target="#editListedWalletModal" class="btn border w-100">Edit wallet</button>
              </div>
              <div class="col-6">
                <button type="button" data-bs-dismiss="modal" data-bs-toggle="modal" data-bs-target="#deleteWalletModal" class="btn btn-primary w-100">Delete wallet</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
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
.page-wrapper {
  margin-top: 66px;
  border-radius: 0;
}
header .img {
  width: 160px;
  margin-top: -40px;
  position: relative;
}
.img .user-status {
  position: absolute;
  bottom: 5px;
  right: 5px;
}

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

.reset-select {
  position: relative;
  margin-bottom: 15px;
}
.reset-select .radio {
  position: absolute;
  visibility: hidden;
}
.reset-select > label {
  display: flex;
  padding: 16px;
  border: 1px solid #EAECF0;
  border-radius: 12px;
  font-size: 14px;
  transition: all .4s;
}
.reset-select .radio:checked + label {
  background-color: var(--thm-primary-light);
  border-color: var(--thm-primary);
}
.reset-select .checkmark .check { display:none; }
.reset-select .radio:checked + label .checkmark .check { display:block; }
.reset-select .radio:checked + label .checkmark .open { display:none; }
</style>