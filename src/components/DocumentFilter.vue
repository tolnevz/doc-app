<script setup lang="ts">
  import type { FilterState, SelectOption } from '@/models';
  import CustomSelect from './CustomSelect.vue';

  const props = defineProps<{
    filters: FilterState;
  }>();

  const emit = defineEmits<{
    (e: 'update:filters', filters: FilterState): void;
    (e: 'add-document'): void;
  }>();

  const typeOptions: SelectOption[] = [
    { value: '', label: 'Не выбрано' },
    { value: 'Договор', label: 'Договор' },
    { value: 'Справка', label: 'Справка' },
    { value: 'Анкета', label: 'Анкета' },
  ];

  const statusOptions: SelectOption[] = [
    { value: '', label: 'Не выбрано' },
    { value: 'Заключен', label: 'Заключен' },
    { value: 'Расторгнут', label: 'Расторгнут' },
  ];

  const sortOptions: SelectOption[] = [
    { value: 'date', label: 'Дате' },
    { value: 'title', label: 'Названию' },
  ];

  const updateFilter = (key: keyof FilterState, value: string) => {
    const newFilters = { ...props.filters, [key]: value };
    emit('update:filters', newFilters);
  };
</script>
<template>
  <div class="py-4 mt-15 mb-4">
    <div class="flex flex-wrap gap-4 items-center justify-between">
      <div class="flex gap-4">
        <div class="min-w-[180px]">
          <CustomSelect
            :model-value="filters.type"
            @update:model-value="updateFilter('type', $event)"
            :options="typeOptions"
            label="Тип документа"
            placeholder="Не выбрано"
          />
        </div>

        <div class="min-w-[180px]">
          <CustomSelect
            :model-value="filters.status"
            @update:model-value="updateFilter('status', $event)"
            :options="statusOptions"
            label="Статус"
            placeholder="Не выбрано"
          />
        </div>

        <div class="min-w-[180px]">
          <CustomSelect
            :model-value="filters.sortField"
            @update:model-value="updateFilter('sortField', $event)"
            :options="sortOptions"
            label="Сортировать по"
            placeholder="Выберите сортировку"
          />
        </div>
      </div>

      <button
        @click="$emit('add-document')"
        class="text-white bg-yellow-500/85 font-bold py-2.5 px-8 rounded-lg cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap uppercase text-sm"
      >
        Добавить документ
      </button>
    </div>
  </div>
</template>

<style scoped></style>
