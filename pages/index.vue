<script setup lang="ts">
useHead({
  title: 'Sign in - SendMonee',
  // meta: [
  //   { name: 'description', content: 'My amazing site.' }
  // ],
})
</script>


<template>
  <div>
    <div class="row login-row">
      <div class="col-6">
        <div class="w-100 py-5">
          <p class="text-center"><img src="/favicon.png" width="93" alt="SendMonee"></p>
        </div>
      </div>
      <div class="col-6">
        <div class="w-100 bg-primary login-banner h-100 p-4"></div>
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
</style>