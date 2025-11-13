import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import { supabase } from '@/lib/supabaseClient'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
    },
    // 投稿一覧
    {
      path: '/posts',
      name: 'post-list',
      component: () => import('../views/PostList.vue'),
    },
    // 投稿作成
    {
      path: '/posts/create',
      name: 'post-create',
      component: () => import('../views/PostCreate.vue'),
    },
    // 投稿編集
    {
      path: '/posts/edit/:id',
      name: 'post-edit',
      component: () => import('../views/PostEdit.vue'),
    },
  ],
});

// // ログイン判定
// router.beforeEach(async (to, from, next) => {
//   const { data: { session } } = await supabase.auth.getSession();
//   // 認証が必要なページへのアクセス時にログインしていない場合、ログインページにリダイレクト
//   if (to.meta.requiresAuth && !session) {
//     next('/login');
//   }
//   // ログインページにアクセスする際、すでにログインしている場合はダッシュボードへリダイレクト
//   else if (to.path === '/' && session) {
//     next('/');
//   }
//   else {
//     next();
//   }
// });

export default router
