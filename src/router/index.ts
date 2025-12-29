import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/profile',
            name: 'profile',
            component: () => import('../components/Profile.vue')
        },
        {
            path: '/profile-custom',
            name: 'profile-custom',
            component: () => import('../components/ProfileCustom.vue'),
        },
        {
            path: '/settings',
            name: 'settings',
            component: () => import('../components/Settings.vue')
        },
        {
            path: '/',
            redirect: '/profile'
        }
    ]
});

export default router;