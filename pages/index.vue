<script setup lang="ts">
import { routerKey } from 'vue-router';

useHead({
  title: 'Sign in - SendMonee',
})
</script>


<template>
  <div>
    <div class="row login-row">
      <div class="col-6 p-0 my-auto">
        <div class="col-md-9 col-xl-7 col-6 px-0 mx-auto">
          <p class="text-center mb-4"><img src="/favicon.png" width="85" alt="SendMonee"></p>
          <h2>Log in</h2>
          <p class="d-block text-muted">Welcome back! Please enter your details.</p>

          <form action="javascript:void(0)">
            <div class="my-forms">
              <label>Email</label>
              <input type="email" class="form-control" placeholder="Enter your email">
            </div>
            <div class="my-forms">
              <label>Password</label>
              <input type="email" class="form-control" placeholder=" ******** ">
            </div>
            <div class="my-forms d-flex">
              <label>
                <input type="checkbox" style="scale:1.1;" />
                <span class="ps-1">Remember for 30 days</span>
              </label>
              <a href="javascript:void(0)" class="btn p-0 text-primary my-auto ms-auto">Forgot password</a>
            </div>
            <RouterLink to="/dashboard" class="btn w-100 bg-primary text-white">Sign in</RouterLink>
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
}
.big-vector {
  position: relative;
  bottom: -20px;
  max-width: 100%;
  max-height: calc(100vh - 60px);
}
</style>