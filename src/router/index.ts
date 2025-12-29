import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/form-generator/profile',
            name: 'profile',
            component: () => import('../components/Profile.vue')
        },
        {
            path: '/form-generator/profile-custom',
            name: 'profile-custom',
            component: () => import('../components/ProfileCustom.vue'),
        },
        {
            path: '/form-generator/settings',
            name: 'settings',
            component: () => import('../components/Settings.vue')
        },
        {
            path: '/',
            redirect: '/form-generator/profile'
        }
    ]
});

export default router;