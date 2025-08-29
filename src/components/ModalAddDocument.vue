<script setup lang="ts">
  import { ref, reactive } from 'vue';
  import type { AddDocumentForm, Document } from '@/models/document';
  import { formatDate } from '@/utils/utils';

  const emit = defineEmits<{
    (e: 'close'): void;
    (e: 'submit', doc: Document): void;
  }>();

  const form = reactive<AddDocumentForm>({
    type: 'Справка',
    title: '',
    number: '',
    from: '',
    to: '',
    notify: true,
    createTask: false,
    file: null,
  });

  const fileInput = ref<HTMLInputElement | null>(null);

  const triggerFileInput = () => {
    fileInput.value?.click();
  };

  const onFileChange = (e: Event) => {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files[0]) {
      form.file = target.files[0];
    }
  };

  const onSubmit = () => {
    const doc: Document = {
      id: Date.now(),
      title: form.title,
      type: form.type,
      status: form.notify ? 'Заключен' : 'Расторгнут',
      period: `${formatDate(form.from || new Date().toISOString())} - ${formatDate(form.to || new Date().toISOString())}`,
      fileIcon: form.file?.name.split('.').pop()?.toUpperCase() || 'PDF',
      createdAt: new Date().toISOString(),
    };

    emit('submit', doc);
  };

  const close = () => {
    emit('close');
  };
</script>

<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click="close">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-[650px] max-h-[90vh] overflow-y-auto" @click.stop>
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-4xl font-bold text-[#458AFB]">Добавить документ</h2>
          <button @click="close" class="text-[#86939C] hover:text-gray-700 text-5xl cursor-pointer">×</button>
        </div>

        <form @submit.prevent="onSubmit" class="">
          <div class="flex gap-5 my-8">
            <label class="block text-lg mb-2">Тип документа <span class="text-[#FE6845]">*</span></label>
            <div class="space-y-1">
              <label class="flex items-center">
                <input type="radio" v-model="form.type" value="Договор" class="mr-2 w-4 h-4" />
                <span class="text-lg">Договор</span>
              </label>
              <label class="flex items-center">
                <input type="radio" v-model="form.type" value="Справка" class="mr-2 w-4 h-4" />
                <span class="text-lg">Справка</span>
              </label>
              <label class="flex items-center">
                <input type="radio" v-model="form.type" value="Другое" class="mr-2 w-4 h-4" />
                <span class="text-lg">Другое</span>
              </label>
            </div>
          </div>

          <div class="flex flex-col gap-8 mb-8">
            <input
              v-model="form.title"
              required
              class="w-full text-lg py-2 border-b border-gray-300 focus:outline-0 focus:border-yellow-500/85"
              placeholder="Название документа *"
            />
            <input v-model="form.number" class="w-full py-2 text-lg border-b border-gray-300 focus:outline-0 focus:border-yellow-500/85" placeholder="Номер" />
          </div>

          <div class="flex items-center gap-3 mb-8">
            <div class="grid grid-cols-2 gap-5">
              <div class="flex items-center">
                <label class="block text-lg text-nowrap">Действует с:</label>
                <input v-model="form.from" type="date" class="w-[140px] px-3 text-gray-500/80 focus:outline-none custom-calendar" />
              </div>
              <div class="flex items-center">
                <label class="block text-lg text-nowrap">по:</label>
                <input v-model="form.to" type="date" class="w-[140px] px-3 text-gray-500/80 focus:outline-none custom-calendar" />
              </div>
            </div>
          </div>

          <div class="space-y-2 mb-8">
            <label class="flex items-center">
              <input v-model="form.notify" type="checkbox" class="mr-2 w-4 h-4" />
              <span class="text-lg">Оповещать об окончании</span>
            </label>
            <label class="flex items-center">
              <input v-model="form.createTask" type="checkbox" class="mr-2 w-4 h-4" />
              <span class="text-lg">Создавать задачу при окончании</span>
            </label>
          </div>

          <div class="mb-10">
            <div class="border-2 border-solid border-[#B9C2C9] bg-[#F2F5F8] rounded-lg p-6 text-center cursor-pointer shadow-sm" @click="triggerFileInput">
              <div class="text-7xl/8 font-light mb-4 text-[#86939C]">+</div>
              <div class="text-lg mb-2">Загрузить файл</div>
              <div class="text-lg text-[#86939C]"><span class="underline">Выберите файл</span> или перетащите его сюда</div>
              <div v-if="form.file" class="text-lg text-[#86939C] mt-2">
                {{ form.file.name }}
              </div>
            </div>
            <input type="file" ref="fileInput" @change="onFileChange" accept=".pdf,.doc,.docx,.xlsx,.jpg,.png" class="hidden" />
          </div>

          <div class="flex justify-center gap-7 text-[16px]">
            <button
              type="submit"
              class="text-white bg-yellow-500/85 font-bold py-2.5 px-4 rounded-[10px] cursor-pointer hover:opacity-90 transition-opacity min-w-[220px] uppercase"
              >Добавить документ</button
            >
            <button
              type="button"
              @click="close"
              class="bg-gray-200 text-white font-bold py-2.5 px-4 rounded-[10px] cursor-pointer hover:bg-gray-300 transition-colors min-w-[220px] uppercase"
              >Отмена</button
            >
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .custom-calendar::-webkit-calendar-picker-indicator {
    background: url('/images/calendar-2.svg');
    background-repeat: no-repeat;
    cursor: pointer;
    position: relative;
    top: 3px;
  }
</style>
