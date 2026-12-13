<template>
  <div class="app-container">
    <!-- 移动端菜单按钮 -->
    <button v-if="!isGuestLayout" class="mobile-menu-toggle" @click="toggleMobileSidebar">☰</button>

    <!-- 侧边栏遮罩层 -->
    <div
      v-if="!isGuestLayout"
      class="sidebar-overlay"
      :class="{ active: sidebarOpen }"
      @click="closeMobileSidebar"
    ></div>

    <aside v-if="!isGuestLayout" class="sidebar" :class="{ active: sidebarOpen }" :style="{ width: sidebarWidth + 'px' }">
      <div class="sidebar-brand"><BrandLogo /></div>
      <!-- 用户信息区域 - 小红书风格 -->
      <div class="user-profile-card">
        <div class="profile-header">
          <div class="profile-avatar-wrapper">
            <div class="profile-avatar">
              <img v-if="userAvatar" :src="userAvatar" alt="Avatar" />
              <span v-else class="avatar-placeholder">{{ getAvatarText() }}</span>
            </div>
          </div>
          <div class="profile-info">
            <h2 class="profile-name">{{ userName || $t('common.guestUser') }}</h2>
            <div v-if="userId" class="profile-id">ID: {{ userId }}</div>
          </div>
        </div>

        <div class="profile-bio" v-if="userBio">
          <p>{{ userBio }}</p>
        </div>

        <div class="profile-actions">
          <button v-if="isAuthenticated" class="btn-profile-action btn-logout" @click="handleLogout">
            <span>🚪</span> {{ $t('common.logout') }}
          </button>
          <button v-else class="btn-profile-action btn-login" @click="handleLogin">
            <span>👋</span> {{ $t('common.login') }}
          </button>
        </div>
      </div>

      <nav v-if="!isYoutubePage" class="menu">
        <ul>
          <li>
            <router-link
              to="/dashboard/youtube"
              class="menu-item"
              @click="closeMobileSidebar"
            >
              <span class="menu-text">{{ $t('dashboard.youtubeVideos') }}</span>
            </router-link>
          </li>
<!--          <li>-->
<!--            <router-link-->
<!--              to="/dashboard/xiaohongshu"-->
<!--              class="menu-item"-->
<!--              @click="closeMobileSidebar"-->
<!--            >-->
<!--              <span class="menu-text">{{ $t('dashboard.xiaohongshuVideos') }}</span>-->
<!--            </router-link>-->
<!--          </li>-->
        </ul>
      </nav>
    </aside>

    <!-- 可拖拽的分隔线 -->
    <div
      v-if="!isGuestLayout"
      class="resizer" 
      @mousedown="startResize"
      @touchstart="startResize"
    >
      <div class="resizer-line"></div>
    </div>

    <main class="main-content" :class="{ 'guest-layout': isGuestLayout }">
      <header class="dashboard-topbar">
        <BrandLogo v-if="isGuestLayout" class="topbar-brand" />
        <router-link v-if="isAuthenticated" to="/dashboard/billing" class="upgrade-link" @click="track('upgrade_clicked')">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
          </svg>
          <span>{{ $t('dashboard.upgrade') }}</span>
        </router-link>
        <div class="language-switcher">
          <select v-model="currentLocale" @change="changeLanguage" class="language-select" :aria-label="$t('language.switchTo')">
            <option value="zh-CN">中文</option>
            <option value="en-US">English</option>
          </select>
        </div>
        <router-link
          v-if="isGuestLayout"
          to="/login"
          class="btn-profile-action btn-login topbar-login"
        >
          {{ $t('common.login') }}
        </router-link>
      </header>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { track } from '@/utils/learningAnalytics'
import BrandLogo from '@/components/BrandLogo.vue'
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getAuthStatus, logout, trackGoogleAuth } from '@/utils/auth'
import { setLocale, getLocale } from '@/i18n'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const isYoutubePage = computed(() => route.name === 'YoutubeImport')
const userName = ref('')
const userId = ref('')
const userAvatar = ref('')
const userBio = ref('')
const isAuthenticated = ref(false)
const isGuestLayout = computed(() =>
  !isAuthenticated.value && (isYoutubePage.value || route.name === 'StudyWorkspace')
)
const sidebarOpen = ref(false)
const currentLocale = ref(getLocale())

// 拖拽调整大小相关
const isResizing = ref(false)
const sidebarWidth = ref(260) // 默认宽度

onMounted(async () => {
  // 从 localStorage 加载保存的宽度
  const savedWidth = localStorage.getItem('sidebarWidth')
  if (savedWidth) {
    sidebarWidth.value = parseInt(savedWidth)
  }

  void trackGoogleAuth()

  try {
    const response = await getAuthStatus()
    if (response.data.authenticated) {
      isAuthenticated.value = true
      window.xLearningAnalytics?.setAuthenticated(true)
      userName.value = response.data.fullName || response.data.username
      userId.value = response.data.username || 'user_' + Math.random().toString(36).substr(2, 9)
      userBio.value = response.data.bio || 'Love learning, improve every day ✨'
      
    } else {
      isAuthenticated.value = false
      window.xLearningAnalytics?.setAuthenticated(false)
      userName.value = 'Guest User'
      userId.value = response.data.userId || ''
      userBio.value = ''
    }
  } catch (error) {
    console.error('Failed to fetch user info:', error)
    isAuthenticated.value = false
    window.xLearningAnalytics?.setAuthenticated(null)
    userName.value = 'Guest User'
    userId.value = ''
    userBio.value = ''
  }
  
})

onBeforeUnmount(() => {
  // 清理事件监听器
  document.removeEventListener('mousemove', handleResize)
  document.removeEventListener('mouseup', stopResize)
  document.removeEventListener('touchmove', handleResize)
  document.removeEventListener('touchend', stopResize)
})

const getAvatarText = () => {
  if (userName.value && userName.value.length > 0) {
    return userName.value.charAt(0).toUpperCase()
  }
  return '?'
}

const toggleMobileSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
  if (sidebarOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMobileSidebar = () => {
  sidebarOpen.value = false
  document.body.style.overflow = ''
}

const handleLogin = () => {
  router.push('/login')
}

const handleLogout = async () => {
  if (confirm(t('auth.logoutConfirm'))) {
    try {
      await logout()
      router.push('/login')
    } catch (error) {
      console.error('Logout failed:', error)
      alert(t('auth.logoutFailed'))
    }
  }
}

const handleSettings = () => {
  alert(t('settings.developing'))
}

const changeLanguage = () => {
  setLocale(currentLocale.value)
}

// 拖拽调整大小功能
const startResize = (e) => {
  isResizing.value = true
  document.body.style.cursor = 'col-resize'
  document.body.style.userSelect = 'none'
  
  // 添加事件监听器
  document.addEventListener('mousemove', handleResize)
  document.addEventListener('mouseup', stopResize)
  document.addEventListener('touchmove', handleResize)
  document.addEventListener('touchend', stopResize)
  
  e.preventDefault()
}

const handleResize = (e) => {
  if (!isResizing.value) return
  
  // 获取鼠标/触摸位置
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  
  // 计算新宽度，限制在 200px 到 500px 之间
  const newWidth = Math.min(Math.max(clientX, 200), 500)
  sidebarWidth.value = newWidth
  
  e.preventDefault()
}

const stopResize = () => {
  if (!isResizing.value) return
  
  isResizing.value = false
  document.body.style.cursor = ''
  document.body.style.userSelect = ''
  
  // 移除事件监听器
  document.removeEventListener('mousemove', handleResize)
  document.removeEventListener('mouseup', stopResize)
  document.removeEventListener('touchmove', handleResize)
  document.removeEventListener('touchend', stopResize)
  
  // 保存宽度到 localStorage
  localStorage.setItem('sidebarWidth', sidebarWidth.value.toString())
}

</script>

<style scoped src="@/assets/styles/dashboard.css"></style>



<style scoped>
.sidebar-brand { padding: 24px 20px 0; }
.guest-layout .dashboard-topbar {
  padding-left: 0;
  gap: 8px;
}
.topbar-brand { margin-right: auto; }
.guest-layout :deep(.youtube-import-container) { max-width: none; }
</style>
