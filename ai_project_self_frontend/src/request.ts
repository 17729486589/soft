import axios from 'axios'
import { message } from 'ant-design-vue'

// 创建 Axios 实例
const myAxios = axios.create({
  // 全局接口请求地址（对应后端 server.port=8123 + context-path=/api）
  baseURL: 'http://localhost:8123/api',
  // 超时时间（毫秒）
  timeout: 60000,
  // 跨域请求时携带 Cookie（登录态依赖，必须开启）
  withCredentials: true,
})

// 全局请求拦截器
myAxios.interceptors.request.use(
  (config) => {
    // 在请求发送前做处理，例如：为请求头添加 token
    return config
  },
  (error) => {
    // 处理请求错误
    return Promise.reject(error)
  },
)

// 全局响应拦截器
myAxios.interceptors.response.use(
  (response) => {
    const { data } = response

    // 未登录（code === 40100）：统一跳转登录页
    if (data.code === 40100) {
      // 排除“获取登录用户信息”接口与登录页本身，避免死循环
      const requestURL = response.request?.responseURL ?? ''
      if (
        !requestURL.includes('user/get/login') &&
        !window.location.pathname.includes('/user/login')
      ) {
        message.warning('请先登录')
        window.location.href = `/user/login?redirect=${window.location.href}`
      }
    }

    return response
  },
  (error) => {
    // 非 2xx 状态码会进入这里，集中处理请求错误
    return Promise.reject(error)
  },
)

export default myAxios
