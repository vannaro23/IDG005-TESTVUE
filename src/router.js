import SignIn from '@/components/auth/SignIn.vue';
import SignUp from '@/components/auth/SignUp.vue';
import Dashboard from '@/components/pages/Dashboard.vue';
import Profile from '@/components/auth/Profile.vue';

import Navbar from '@/components/includes/Navbar.vue';
import Sidebar from '@/components/includes/Sidebar.vue';
import ControlSidebar from '@/components/includes/ControlSidebar.vue';
import Footer from '@/components/includes/Footer.vue';

import { createRouter, createWebHistory } from 'vue-router';
import ResetPassword from './components/auth/ResetPassword.vue';

const routes = [
    {
        path: '/',
        name: 'SignIn',
        component: SignIn
    },
    {
        path: '/signup',
        name: 'SignUp',
        component: SignUp
    },

    {
        path: '/resetpassword',
        name: 'ResetPassword',
        component: ResetPassword
    },
    
    {
        path: '/dashboard',
        name: 'Dashboard',
        components: {
            navbar: Navbar,
            sidebar: Sidebar,
            control_sidebar: ControlSidebar,
            footer: Footer,
            default: Dashboard
        }
    },
    {
        path: '/profile',
        name: 'Profile',
        components: {
            navbar: Navbar,
            sidebar: Sidebar,
            control_sidebar: ControlSidebar,
            footer: Footer,
            default: Profile
        }
    },

    {
        path: '/:pathMatch(.*)*',
        redirect: { name: 'SignIn' }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;