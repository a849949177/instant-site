import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { checkAuth, isLoggedIn } from '@/stores/authStore'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { public: true }
  },
  {
    path: '/',
    name: 'Home',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'SiteList',
        component: () => import('@/views/SiteList.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'create',
        name: 'SiteCreate',
        component: () => import('@/views/SiteCreate.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'edit/:id',
        name: 'SiteEdit',
        component: () => import('@/views/SiteEdit.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'change-template/:id',
        name: 'ChangeTemplate',
        component: () => import('@/views/ChangeTemplate.vue'),
        meta: { requiresAuth: true }
      }
    ]
  },
  {
    path: '/s/:slug',
    name: 'SiteView',
    component: () => import('@/views/SiteView.vue'),
    meta: { public: true, skipAuthCheck: true }
  },
  {
    path: '/s/:slug/delete-account',
    name: 'DeleteAccount',
    component: () => import('@/views/DeleteAccount.vue'),
    meta: { public: true, skipAuthCheck: true }
  },
  {
    path: '/delete-account',
    name: 'DeleteAccountRoot',
    component: () => import('@/views/DeleteAccount.vue'),
    meta: { public: true, skipAuthCheck: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, _from, next) => {
  if (to.meta?.skipAuthCheck) {
    next()
    return
  }

  if (to.path === '/' || to.path === '/delete-account') {
    try {
      const res = await fetch('/api/site-by-current-domain', { credentials: 'include' })
      if (res.ok) {
        const data = await res.json() as any
        if (data?.site) {
          next()
          return
        }
      }
    } catch {}
  }

  const isPublic = to.matched.some(r => r.meta?.public)

  if (isLoggedIn.value === null) {
    try {
      await checkAuth()
    } catch {}
  }

  if (isPublic) {
    if (to.name === 'Login' && isLoggedIn.value) {
      next('/')
    } else {
      next()
    }
    return
  }

  const ok = isLoggedIn.value === true ? true : await checkAuth()
  if (!ok) {
    next({ name: 'Login', query: to.path === '/' ? {} : { redirect: to.fullPath } })
    return
  }
  next()
})

export default router

