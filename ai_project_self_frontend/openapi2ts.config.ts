export default {
  // 生成的请求代码里，request 的导入语句（指向我们封装好的 Axios 实例）
  requestLibPath: "import request from '@/request'",
  // 后端 Swagger/OpenAPI 文档地址（SpringDoc 默认路径 /v3/api-docs + context-path /api）
  schemaPath: 'http://localhost:8123/api/v3/api-docs',
  // 生成代码的输出目录
  serversPath: './src',
}
