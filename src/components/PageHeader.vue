<script setup lang="ts">
  const userAvatar = 'https://randomuser.me/api/portraits/men/20.jpg';
  const userName = 'Name_user';
</script>

<template>
  <header class="bg-light-blue border-b border-gray-200">
    <section class="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
      <div class="text-gray-500/80 text-sm">
        <a href="#" class="text-[#0D2839]">Главная</a>
        <span class="mx-2">/</span>
        <a href="#" class="text-[#0D2839]">Ученики</a>
        <span class="mx-2">/</span>
        <span>Документы</span>
      </div>
      <div class="flex items-center gap-11">
        <div class="flex items-center gap-2 cursor-pointer">
          <img :src="userAvatar" alt="Аватар" class="w-8 h-8 rounded-full object-cover" />
          <span class="text-[#0D2839] text-lg">{{ userName }}</span>
        </div>
        <div class="flex items-center gap-6">
          <button class="text-gray-500 hover:text-[#0D2839] text-xl">
            <img src="/images/settings.svg" alt="Настройки" class="cursor-pointer" />
          </button>
          <button class="text-gray-500 hover:text-[#0D2839] text-xl last:gap-0">
            <img src="/images/log-out.svg" alt="Выход" class="cursor-pointer" />
          </button>
        </div>
      </div>
    </section>
  </header>
</template>

<style scoped></style>
