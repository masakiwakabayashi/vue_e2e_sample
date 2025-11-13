<script setup>
import { supabase } from '@/lib/supabaseClient';
import { onMounted, ref } from 'vue';

const imageUrl = ref(null);

const getPublicUrl = (bucket, path) => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

onMounted(() => {
  // 例: 'images' バケットに 'my-folder/my-image.jpg' がある場合
  imageUrl.value = getPublicUrl('test', '1.png')
})

</script>


<template>
  <div class="bg-blue-50 min-h-screen p-6">
    <div class="max-w-2xl mx-auto">

      <!-- ・投稿の作成ページへのリンク -->
      <!-- ・投稿の一覧を表示(src/components/PostList.vueを使う) -->






    </div>
  </div>
</template>
