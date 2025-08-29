<script setup lang="ts">
  import type { Document } from '@/models/document';

  defineProps<{
    doc: Document;
  }>();

  const getIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return '/images/pdf.svg';
      case 'JPG':
        return '/images/jpg.svg';
      case 'DOC':
        return '/images/doc.svg';
      case 'XLS':
        return '/images/xls.svg';
      default:
        return '/images/pdf.svg';
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Заключен':
        return 'before:bg-[#9ECB45]';
      case 'Расторгнут':
        return 'before:bg-[#FE6845]';
      default:
        return 'opacity-0';
    }
  };
</script>
<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
    <div class="flex justify-between items-center">
      <div class="flex flex-col">
        <h3 class="font-bold text-2xl">{{ doc.title }}</h3>

        <div class="flex items-center gap-2">
          <span
            class="text-[#0D2839] text-lg whitespace-nowrap before:content-[''] before:w-2.5 before:h-2.5 before:mr-2 before:bg-[#9ECB45] before:relative before:inline-block before:rounded-xs"
            :class="getStatusClass(doc.status)"
          >
            {{ doc.status }}
          </span>
        </div>

        <p class="text-gray-600 text-lg mb-4">{{ doc.period }}</p>

        <div class="flex gap-6">
          <img src="/images/printer.svg" alt="Печать" class="cursor-pointer" />
          <img src="/images/edit.svg" alt="Редактировать" class="cursor-pointer" />
          <img src="/images/bin.svg" alt="Удалить" class="cursor-pointer" />
        </div>
      </div>

      <div class="bg-gray-100 rounded-lg min-w-[110px] min-h-[110px] flex items-center justify-center">
        <img :src="getIcon(doc.fileIcon)" :alt="doc.fileIcon" class="w-10 h-10" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
