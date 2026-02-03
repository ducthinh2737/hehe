import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/san-pham/:id',
            name: 'product-detail',
            component: () => import('@/views/ProductDetail.vue')
        },
        {
            path: '/danh-muc/:type',
            name: 'category-list',
            component: () => import('@/views/CategoryList.vue')
        },
        {
            path: '/tin-tuc/:id',
            name: 'news-detail',
            component: () => import('@/views/NewsDetail.vue')
        }
    ],
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    }
})

export default router
