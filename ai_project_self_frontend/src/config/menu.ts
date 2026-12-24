import { h } from 'vue'
import { HomeOutlined } from '@ant-design/icons-vue'
import type { MenuProps } from 'ant-design-vue'

// 站点标题（导航栏左侧、logo 右侧展示）
export const SITE_TITLE = '编程导航'

// 导航栏菜单配置：key 与路由 path 一一对应，新增页面在此追加即可
export const menuItems: MenuProps['items'] = [
  {
    key: '/',
    label: '主页',
    icon: () => h(HomeOutlined),
  },
]
