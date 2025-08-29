<script setup lang="ts">
  const sidebarData = [
    {
      icon: '/images/home.svg',
      title: 'Главная',
      active: false,
    },
    {
      icon: '/images/calendar.svg',
      title: 'Расписание',
      active: false,
    },
    {
      icon: '/images/boy.svg',
      title: 'Ученики',
      active: true,
    },
    {
      icon: '/images/teacher.svg',
      title: 'Преподаватели',
      active: false,
    },
    {
      icon: '/images/lesson.svg',
      title: 'Занятия',
      active: false,
    },
    {
      icon: '/images/employees.svg',
      title: 'Группы',
      active: false,
    },
  ];
</script>

<template>
  <div class="bg-[#458AFB] text-white h-screen shadow-lg flex flex-col">
    <div class="p-6">
      <img src="/images/logo.png" alt="Logo" class="w-24 mx-auto" />
    </div>
    <nav class="flex-1 mt-8">
      <div
        v-for="(item, index) in sidebarData"
        :key="index"
        :class="{ 'bg-[#5696FF]': item.active }"
        class="flex flex-col items-center justify-center px-6 py-4 text-lg hover:bg-[#5696FF] cursor-pointer"
      >
        <img :src="item.icon" :alt="item.title" class="mb-1" />
        {{ item.title }}
      </div>
    </nav>
  </div>
</template>

<style scoped></style>
