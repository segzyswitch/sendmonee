<script setup lang="ts">
useHead({
  title: 'Sign in - SendMonee',
});
// Inport router
import { useRouter } from 'vue-router';
// Use the router instance
const router = useRouter();
// Import Notyf
import { Notyf } from 'notyf';
const notyf = new Notyf();
// Import API
import Request from '~/services/api';
import { ref } from 'vue';

const loadReq = ref(false);
const formdata = ref({
  email: '',
  password: ''
});
const formerr = ref({
  email: '',
  password: ''
});

function validateForms() {
  const filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  if ( formdata.value.email.length>0 && !filter.test(formdata.value.email) ) {
    formerr.value.email = "Invalid email address!";
    return false;
  }else {
    formerr.value.email = '';
  }
  if ( formdata.value.password.length>0 && formdata.value.password.length < 6 ) {
    formerr.value.password = 'Password too short!';
    return false;
  }else {
    formerr.value.password = '';
  }
  return true;
}

async function Login() {
  if ( !validateForms() ) return false;
  loadReq.value = true;
  const fd = formdata.value;
  const Forms = {
    "email_address": fd.email,
    "password": fd.password,
    "fcm_token": "",
    "device_id": "",
    "device_type": "",
    "device_name": "",
    "ip_address": ""
  };
  try {
    const response = await Request.Login(Forms);
    loadReq.value = false;
    await sessionStorage.setItem('access_token', response.data.data.access_token);
    await sessionStorage.setItem('user_data', JSON.stringify(response.data.data.user));
    notyf.success(response.data.message);
    fd.email = '';
    fd.password = '';
    router.push('/dashboard');
    // console.log(response.data);
  } catch (err: any) {
    loadReq.value = false;
    console.log(err);
    if (err.response.data) return notyf.error(err.response.data.message);
    notyf.error(err.message)
  }
}
</script>

<template>
  <div>
    <div class="row login-row">
      <div class="col-6 p-0 my-auto">
        <div class="col-md-9 col-xl-7 col-6 px-0 mx-auto">
          <p class="text-center mb-4"><img src="/favicon.png" width="85" alt="SendMonee"></p>
          <h2>Log in</h2>
          <p class="d-block text-muted">Welcome back! Please enter your details.</p>

          <form @submit.prevent="Login()">
            <div class="my-forms">
              <label>Email</label>
              <input type="email" v-model="formdata.email" class="form-control" placeholder="Enter your email" required />
              <small class="text-danger d-block" v-if="formerr.email">{{ formerr.email }}</small>
            </div>
            <div class="my-forms">
              <label>Password</label>
              <input type="password" v-model="formdata.password" class="form-control" placeholder="Enter password" required />
              <small class="text-danger d-block" v-if="formerr.password">{{ formerr.password }}</small>
            </div>
            <div class="my-forms d-flex">
              <label>
                <input type="checkbox" style="scale:1.1;" />
                <span class="ps-1">Remember for 30 days</span>
              </label>
              <a href="javascript:void(0)" class="btn p-0 text-primary my-auto ms-auto">Forgot password</a>
            </div>
            <button type="submit" :disabled="!validateForms() || loadReq==true" class="btn w-100 bg-primary text-white">
              <i v-if="loadReq==true">loading...</i>
              <span v-else>Sign in</span>
            </button>
          </form>
        </div>
      </div>
      <div class="col-6" oncontextmenu="event.preventDefault()">
        <div class="w-100 bg-primary login-banner h-100 d-flex">
          <img src="/img/login/login-banner.png"
            class="big-vector mt-auto mx-auto"
            alt="Vector"
          />
          <!-- <h1 class="mb-4 text-white text-gochi-hand">Send and Receive<br /> money Globally</h1>
          <p>
            <span class="h3 py-1 px-3 bg-white text-primary round-24">SendMonee</span>
          </p>
          <div class="vec-wrpper">
            <img src="/img/login/avatar-1.png" class="avatar one" alt="avatar">
            <img src="/img/login/avatar-2.png" class="avatar two" alt="avatar">
            <img src="/img/login/avatar-3.png" class="avatar three" alt="avatar">
            <img src="/img/login/avatar-4.png" class="avatar four" alt="avatar">
            <img src="/img/login/business-man-vector.png" class="big-vector" alt="Vector">
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-row {
  min-height: 100vh;
  margin: 0;
  padding: 20px 5px;
}
.login-banner {
  border-radius: 22px;
  max-height: calc(100vh - 40px);
}
.big-vector {
  position: relative;
  bottom: -20px;
  max-width: 100%;
  max-height: calc(100% - 20px);
}
</style>