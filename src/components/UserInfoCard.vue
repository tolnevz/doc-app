<script setup lang="ts">
  defineProps<{
    name: string;
    avatar: string;
  }>();
</script>

<template>
  <div class="bg-white rounded-[10px] shadow-sm border border-gray-200 py-4 px-6 mb-6">
    <div class="flex items-start gap-6">
      <img :src="avatar" :alt="name" class="object-cover" />

      <div class="flex flex-col w-4/13 h-28 justify-between">
        <div class="flex gap-8">
          <h1 class="text-4xl font-bold text-[#458AFB]">
            {{ name }}
          </h1>
          <img src="/images/girl.svg" alt="Женщина" />
        </div>

        <div class="flex gap-9">
          <div class="flex gap-2">
            <img src="/images/whatsapp.svg" alt="Whatsapp" class="cursor-pointer" />
            <img src="/images/viber.svg" alt="Viber" class="cursor-pointer" />
            <img src="/images/telegram.svg" alt="Telegram" class="cursor-pointer" />
          </div>
          <a href="#" class="text-[#458AFB] underline text-lg">Комментарии</a>
        </div>
      </div>

      <div class="flex flex-col h-28 w-1/10 justify-end">
        <span class="text-gray-500/80 text-sm">Статус</span>
        <span
          class="text-[#0D2839] text-lg whitespace-nowrap before:content-[''] before:w-2.5 before:h-2.5 before:mr-2 before:bg-[#9ECB45] before:relative before:inline-block before:rounded-xs"
        >
          Активен
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-2/5">
        <div>
          <p class="text-gray-500/80 text-sm">Телефон</p>
          <p class="text-lg">8-900-000-00-00</p>
        </div>
        <div>
          <p class="text-gray-500/80 text-sm">Дата рождения</p>
          <p class="text-lg">25.04.2004 (17 лет)</p>
        </div>
        <div>
          <p class="text-gray-500/80 text-sm">Телефон родителей</p>
          <p class="text-lg">8-900-000-00-00</p>
        </div>
        <div>
          <p class="text-gray-500/80 text-sm">Адрес</p>
          <p class="text-lg">г. Краснодар, ул. Советская 24, кв. 208</p>
        </div>
      </div>

      <div class="flex flex-col gap-2 w-1/15 h-28 justify-between items-end">
        <img src="/images/edit.svg" alt="Редактировать" class="cursor-pointer" />
        <img src="/images/bin.svg" alt="Удалить" class="cursor-pointer" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
