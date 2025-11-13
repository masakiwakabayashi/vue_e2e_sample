<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const categories = ['ニュース', 'チュートリアル', 'リリース情報'];
const form = ref({
  title: '',
  summary: '',
  content: '',
  category: categories[0],
  publishNow: true,
});
const isSaving = ref(false);
const message = ref('');

const resetForm = () => {
  form.value = {
    title: '',
    summary: '',
    content: '',
    category: categories[0],
    publishNow: true,
  };
  message.value = '';
};

const handleSubmit = () => {
  isSaving.value = true;
  message.value = '';
  setTimeout(() => {
    isSaving.value = false;
    message.value = 'サンプル送信が完了しました (まだ Supabase 連携はしていません)。';
  }, 800);
};

</script>


<template>
  <div class="bg-blue-50 min-h-screen p-6">
    <div class="mx-auto max-w-3xl space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-blue-600">Create</p>
          <h1 class="text-3xl font-bold text-gray-900">投稿を作成</h1>
          <p class="mt-1 text-gray-600">入力後に「投稿を保存」ボタンを押すとサンプル完了メッセージが表示されます。</p>
        </div>
        <RouterLink to="/posts" class="text-sm font-semibold text-blue-600 hover:text-blue-700">
          ← 投稿一覧に戻る
        </RouterLink>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6 rounded-2xl bg-white p-8 shadow">
        <div>
          <label class="block text-sm font-semibold text-gray-700">タイトル</label>
          <input
            v-model="form.title"
            type="text"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="例: Supabase 連携ガイド"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700">概要</label>
          <textarea
            v-model="form.summary"
            rows="2"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="概要を入力"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700">本文</label>
          <textarea
            v-model="form.content"
            rows="6"
            class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="記事本文を入力"
          ></textarea>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          <div>
            <label class="block text-sm font-semibold text-gray-700">カテゴリー</label>
            <select
              v-model="form.category"
              class="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
          </div>
          <label class="mt-6 flex items-center gap-3 text-sm font-semibold text-gray-700 md:mt-0">
            <input type="checkbox" v-model="form.publishNow" class="h-4 w-4 rounded border-gray-300 text-blue-600" />
            すぐに公開する
          </label>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            :disabled="isSaving"
            class="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isSaving ? '保存中...' : '投稿を保存' }}
          </button>
          <button
            type="button"
            class="text-sm font-semibold text-gray-500 hover:text-gray-700"
            @click="resetForm"
          >
            入力内容をリセット
          </button>
          <span v-if="message" class="text-sm text-green-600">{{ message }}</span>
        </div>
      </form>
    </div>
  </div>
</template>
