<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

// 仮の投稿データ。実際の実装では Supabase から取得する
const posts = ref([
  {
    id: 1,
    title: 'Vue 3 + Supabase ではじめるブログアプリ',
    excerpt: 'セットアップから基本的な CRUD までをまとめました。',
    author: '管理人',
    createdAt: '2024-02-01',
  },
  {
    id: 2,
    title: 'Composition API のベストプラクティス',
    excerpt: '再利用性の高いロジックを作るための Tips 集。',
    author: '太郎',
    createdAt: '2024-02-05',
  },
  {
    id: 3,
    title: 'Tailwind CSS でデザインを素早く整える',
    excerpt: 'ユーティリティクラスを活用して UI をスピーディに構築。',
    author: '花子',
    createdAt: '2024-02-10',
  },
]);

</script>


<template>
  <div class="bg-blue-50 min-h-screen p-6">
    <div class="max-w-3xl mx-auto space-y-6">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-sm uppercase tracking-wide text-blue-600 font-semibold">Posts</p>
          <h1 class="text-3xl font-bold text-gray-900 mt-1">投稿一覧</h1>
          <p class="text-gray-600 mt-2">実データ接続前のサンプルです。レイアウトの確認にご利用ください。</p>
        </div>
        <RouterLink
          to="/posts/create"
          class="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700"
        >
          投稿を作成
        </RouterLink>
      </div>

      <div class="space-y-4">
        <div
          v-for="post in posts"
          :key="post.id"
          class="rounded-xl bg-white p-6 shadow hover:shadow-md transition-shadow"
        >
          <div class="flex items-center justify-between text-sm text-gray-500">
            <span>{{ post.author }}</span>
            <span>{{ post.createdAt }}</span>
          </div>
          <h2 class="mt-2 text-xl font-semibold text-gray-900">{{ post.title }}</h2>
          <p class="mt-1 text-gray-600">{{ post.excerpt }}</p>
          <div class="mt-4 text-right">
            <RouterLink
              :to="{ name: 'post-edit', params: { id: post.id } }"
              class="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              投稿を編集
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
