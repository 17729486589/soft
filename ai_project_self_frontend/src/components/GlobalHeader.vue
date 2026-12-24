<template>
  <a-layout-header class="global-header">
    <!-- 左侧：logo + 网站标题 -->
    <div class="header-left">
      <img class="logo" :src="logo" alt="logo" />
      <span class="site-title">{{ SITE_TITLE }}</span>
    </div>

    <!-- 中间：菜单项 -->
    <a-menu
      class="header-menu"
      mode="horizontal"
      :selected-keys="selectedKeys"
      :items="menuItems"
      @click="handleMenuClick"
    />

    <!-- 右侧：用户信息（暂用登录按钮替代） -->
    <div class="header-right">
      <a-button type="primary" @click="handleLogin">登录</a-button>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { MenuProps } from 'ant-design-vue'
import logo from '@/assets/logo.png'
import { SITE_TITLE, menuItems } from '@/config/menu'

const route = useRoute()
const router = useRouter()

// 高亮当前路由对应的菜单项
const selectedKeys = computed(() => [route.path])

const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
  const path = key as string
  // 只对路由路径（以 / 开头）跳转，避免误跳其它类型菜单项（如按钮、外链）
  if (path.startsWith('/')) {
    router.push(path)
  }
}

const handleLogin = () => {
  // TODO: 接入登录逻辑
  console.log('login')
}
</script>

<style scoped>
.global-header {
  display: flex;
  align-items: center;
  height: 64px;
  padding: 0 24px;
  line-height: normal;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.header-left {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin-right: 24px;
}

.logo {
  width: 36px;
  height: 36px;
  margin-right: 8px;
}

.site-title {
  font-size: 18px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.88);
  white-space: nowrap;
}

.header-menu {
  flex: 1;
  min-width: 0;
  border-bottom: none;
}

.header-right {
  flex-shrink: 0;
  margin-left: 24px;
}

/* 移动端：隐藏标题文字、压缩间距 */
@media (max-width: 768px) {
  .global-header {
    padding: 0 16px;
  }

  .site-title {
    display: none;
  }

  .header-left {
    margin-right: 12px;
  }

  .header-right {
    margin-left: 12px;
  }
}
</style>
