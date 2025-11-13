<script setup>
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const route = useRoute();
const postId = route.params.id || '1';

const basePost = {
  title: 'Supabase アップデートのお知らせ',
  summary: '今月追加された機能のハイライトと導入方法を紹介します。',
  content: 'こちらは投稿編集ページのサンプル本文です。実際のデータ取得処理はまだ実装されていません。',
  status: 'draft',
  allowComments: true,
};

const form = ref({ ...basePost });
const statuses = [
  { value: 'draft', label: '下書き' },
  { value: 'review', label: 'レビュー中' },
  { value: 'published', label: '公開中' },
];
const isUpdating = ref(false);
const lastSavedAt = ref('');

const resetChanges = () => {
  form.value = { ...basePost };
  lastSavedAt.value = '';
};

const handleUpdate = () => {
  isUpdating.value = true;
  setTimeout(() => {
    isUpdating.value = false;
    lastSavedAt.value = new Date().toLocaleString('ja-JP');
  }, 800);
};

</script>


<template>
  <div class="bg-blue-50 min-h-screen p-6">
    <div class="mx-auto max-w-3xl space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-blue-600">Edit</p>
          <h1 class="text-3xl font-bold text-gray-900">投稿を編集</h1>
          <p class="mt-1 text-gray-600">編集中の記事 ID: #{{ postId }}</p>
        </div>
        <RouterLink to="/posts" class="text-sm font-semibold text-blue-600 hover:text-blue-700">
          ← 投稿一覧に戻る
        </RouterLink>
      </div>

      <form @submit.prevent="handleUpdate" class="space-y-6 rounded-2xl bg-white p-8 shadow">
        <div>
          <label class="block text-sm font-semibold text-gray-700">タイトル</label>
          <input
            v-model="form.title"
            type="text"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700">概要</label>
          <textarea
            v-model="form.summary"
            rows="2"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700">本文</label>
          <textarea
            v-model="form.content"
            rows="6"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          ></textarea>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          <div>
            <label class="block text-sm font-semibold text-gray-700">公開ステータス</label>
            <select
              v-model="form.status"
              class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option v-for="status in statuses" :key="status.value" :value="status.value">
                {{ status.label }}
              </option>
            </select>
          </div>
          <label class="mt-6 flex items-center gap-3 text-sm font-semibold text-gray-700 md:mt-0">
            <input type="checkbox" v-model="form.allowComments" class="h-4 w-4 rounded border-gray-300 text-blue-600" />
            コメントを許可する
          </label>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            :disabled="isUpdating"
            class="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isUpdating ? '保存中...' : '変更を保存' }}
          </button>
          <button
            type="button"
            class="text-sm font-semibold text-gray-500 hover:text-gray-700"
            @click="resetChanges"
          >
            変更をリセット
          </button>
          <span v-if="lastSavedAt" class="text-sm text-green-600">最終保存: {{ lastSavedAt }}</span>
        </div>
      </form>
    </div>
  </div>
</template>
