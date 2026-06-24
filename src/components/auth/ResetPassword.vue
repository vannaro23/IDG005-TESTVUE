
<template>
  <div class="reset-password-container">
    <div class="card shadow-lg reset-card">
      <div class="card-body p-4">
        <h2 class="text-center mb-3" style="font-weight: bold;">Reset Password</h2>
        <p class="text-center text-muted mb-4" style="font-weight: bold;">
          Enter your new password below.
        </p>

        <form>

          <!-- Email -->
          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input
              type="email"
         
              class="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <!-- New Password -->
          <div class="mb-3">
            <label class="form-label">New Password</label>
            <input
              type="password"
           
              class="form-control"
              placeholder="Enter new password"
              required
            />
          </div>

          <!-- Confirm Password -->
          <div class="mb-4">
            <label class="form-label">Confirm Password</label>
            <input
              type="password"
              
              class="form-control"
              placeholder="Confirm new password"
              required
            />
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="btn btn-primary w-100"
          >
            Reset Password
          </button>

          <!-- Back to Login -->
          <div class="text-center mt-3">
            <RouterLink
              :to="{ name: 'SignIn' }"
              class="text-decoration-none"
            >
              Back to Sign In
            </RouterLink>
          </div>

        </form>
      </div>
    </div>
  </div>
</template>

<!-- <script setup>
import { ref } from 'vue'

const email = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const resetPassword = () => {
  if (newPassword.value !== confirmPassword.value) {
    alert('Passwords do not match!')
    return
  }

  console.log({
    email: email.value,
    password: newPassword.value
  })

  alert('Password reset successfully!')
}
</script> -->

<style scoped>
.reset-password-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f4f6f9;
}

.reset-card {
  width: 100%;
  max-width: 450px;
  border-radius: 15px;
}

.form-control {
  height: 45px;
}

.btn-primary {
  height: 45px;
}
</style>
```

