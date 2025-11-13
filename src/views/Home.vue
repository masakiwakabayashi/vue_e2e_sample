<script setup>
import { RouterLink } from 'vue-router';

</script>


<template>
  <div class="bg-blue-50 min-h-screen p-6">
    <div class="max-w-2xl mx-auto">
      <div class="bg-white rounded-xl shadow p-8 text-center">
        <RouterLink
          to="/posts"
          class="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow hover:bg-blue-700"
        >
          投稿一覧ページへ
        </RouterLink>
      </div>
    </div>
  </div>
</template>
