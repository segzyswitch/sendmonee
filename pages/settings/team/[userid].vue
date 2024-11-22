<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'Team Member Details - SendMonee',
});
</script>

<template>
  <div class="bg-white page-wrapper px-4 pb-5">
    <header class="w-100 d-flex position-relative mb-3 pb-3 border-bottom">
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
        <h4 class="fw-semibold mb-1">Oketola Brown</h4>
        <span class="text-success">Customer Success</span>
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
          <!--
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
          -->
        </div>
        <button class="btn btn-sm btn-primary" data-bs-target="#deleteUserModal" data-bs-toggle="modal">Delete user</button>
      </div>
    </header>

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
      </div>
      <div class="col-4">
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Status</small>
          <p class="text-primary">Active</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Email</small>
          <p class="text-primary">jamessmith@sendmonee.com</p>
        </div>
      </div>
      <div class="col-4">
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Role</small>
          <p class="text-success">Customer success</p>
        </div>
        <div class="w-100 mb-2">
          <small class="text-muted d-block mb-1">Gender</small>
          <p class="text-primary">Male</p>
        </div>
      </div>
    </section>

    <section class="mb-4">
      <div class="w-100 d-flex border-bottom pb-3 mb-3">
        <h6 class="my-auto fw-semibold">Permissions</h6>
      </div>
      <div class="row">
        <div class="col-4">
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
            <small class="ps-2">Communication</small>
          </label>
        </div>
        <div class="col-4">
          <label class="d-flex mb-2">
            <input type="checkbox" />
            <small class="ps-2">Wallet Support</small>
          </label>
          <label class="d-flex mb-2">
            <input type="checkbox" />
            <small class="ps-2">Dispute Resolution</small>
          </label>
        </div>
      </div>
    </section>
    
    <section class="mb-4">
      <div class="w-100 d-flex">
        <h6 class="my-auto fw-semibold">Log in activities</h6>
        <div class="ms-auto">
          <button class="btn btn-sm btn-primary">View all</button>
        </div>
      </div>
      <div class="row small">
        <div class="col-sm-4">
          <div class="w-100 d-flex p-2 border-bottom mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 17V21H9V17M5.2 17H18.8C19.9201 17 20.4802 17 20.908 16.782C21.2843 16.5903 21.5903 16.2843 21.782 15.908C22 15.4802 22 14.9201 22 13.8V6.2C22 5.0799 22 4.51984 21.782 4.09202C21.5903 3.71569 21.2843 3.40973 20.908 3.21799C20.4802 3 19.9201 3 18.8 3H5.2C4.07989 3 3.51984 3 3.09202 3.21799C2.71569 3.40973 2.40973 3.71569 2.21799 4.09202C2 4.51984 2 5.07989 2 6.2V13.8C2 14.9201 2 15.4802 2.21799 15.908C2.40973 16.2843 2.71569 16.5903 3.09202 16.782C3.51984 17 4.0799 17 5.2 17Z" stroke="#667085" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div class="w-100 ps-2">
              <p class="d-flex w-100 m-0">
                <span>2018 Macbook Pro 15-inch</span>
                <span class="ms-auto mb-auto px-2 round-12 text-success border border-success" style="min-width:90px;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <circle cx="4" cy="4" r="3" fill="#039855"/>
                  </svg>
                  <small class="ps-1">Active now</small>
                </span>
              </p>
              <small class="text-muted">Melbourne, Australia • 22 Jan at 10:40am</small>
            </div>
          </div>
          <div class="w-100 d-flex p-2 border-bottom mb-2">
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
        <div class="col-sm-4">
          <div class="w-100 d-flex p-2 border-bottom mb-2">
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
              <img src="/img/dashboard/avatar-0.png" alt="avatar" />
              <span class="indicator"></span>
            </div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-0.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-0.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
        </div>
        <div class="col-6">
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-0.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-0.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
          <div class="w-100 activity-item px-5 d-flex">
            <div class="img"><img src="/img/dashboard/avatar-0.png" alt="avatar" /></div>
            <div class="w-100 ps-2">
              <span class="d-block">Drew Cano <small class="text-muted">3 hours ago</small></span>
              <span>Logged in</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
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
.activity-item .img img {
  width: 40px;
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