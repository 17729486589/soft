<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { healthCheck } from '@/api/healthController'

const loading = ref(false)
const result = ref<API.BaseResponseString | null>(null)
const error = ref('')

onMounted(async () => {
  loading.value = true
  try {
    // 注意：healthCheck 返回的是完整响应对象，业务数据在 res.data 这一层
    const res = await healthCheck()
    result.value = res.data
    console.log('healthCheck 响应：', res)
  } catch (e) {
    error.value = String(e)
    console.error('healthCheck 请求失败：', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="home">
    <h2>接口测试：healthCheck</h2>
    <p v-if="loading">请求中...</p>
    <pre v-else-if="result">{{ JSON.stringify(result, null, 2) }}</pre>
    <p v-else-if="error" class="error">请求失败：{{ error }}</p>
  </div>
</template>

<style scoped>
.home {
  padding: 8px 0;
}

.error {
  color: #ff4d4f;
}
</style>
