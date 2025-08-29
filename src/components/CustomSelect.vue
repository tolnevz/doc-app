<script setup lang="ts">
  import type { SelectOption } from '@/models';
  import { ref, computed, onMounted, onUnmounted } from 'vue';

  const props = withDefaults(
    defineProps<{
      modelValue: string;
      options: SelectOption[];
      label?: string;
      placeholder?: string;
      disabled?: boolean;
    }>(),
    {
      placeholder: 'Выберите значение',
      disabled: false,
    },
  );

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
  }>();

  const isOpen = ref(false);
  const dropdown = ref<HTMLElement | null>(null);
  const trigger = ref<HTMLElement | null>(null);

  const selectedLabel = computed(() => {
    const selected = props.options.find(opt => opt.value === props.modelValue);
    return selected ? selected.label : '';
  });

  const toggleDropdown = () => {
    if (!props.disabled) {
      isOpen.value = !isOpen.value;
    }
  };

  const closeDropdown = () => {
    isOpen.value = false;
  };

  const selectOption = (option: SelectOption) => {
    if (!option.disabled) {
      emit('update:modelValue', option.value);
      closeDropdown();
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as Node;

    // Проверяем, кликнули ли мы вне dropdown и trigger
    if (isOpen.value && dropdown.value && trigger.value && !dropdown.value.contains(target) && !trigger.value.contains(target)) {
      closeDropdown();
    }
  };

  onMounted(() => {
    document.addEventListener('click', handleClickOutside);
  });

  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
  });
</script>

<template>
  <div class="relative" :class="{ 'opacity-60 pointer-events-none': disabled }">
    <label v-if="label" class="block text-gray-500/80 text-sm">
      {{ label }}
    </label>
    <div
      class="w-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent flex items-center cursor-pointer hover:border-gray-400 transition-colors"
      ref="trigger"
      @click="toggleDropdown"
    >
      <span class="text-lg text-[#458AFB]">{{ selectedLabel || placeholder }}</span>
      <span class="ml-3">
        <img src="/images/arrow-down.svg" alt="Arrow" />
      </span>
    </div>
    <div
      v-if="isOpen && !disabled"
      class="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b-md shadow-lg z-10 max-h-48 overflow-y-auto mt-0"
      ref="dropdown"
    >
      <div
        v-for="option in options"
        :key="option.value"
        class="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
        :class="{
          'bg-blue-50 font-medium': option.value === modelValue,
          'text-gray-400 cursor-not-allowed': option.disabled,
        }"
        @click="!option.disabled && selectOption(option)"
      >
        {{ option.label }}
        <span v-if="option.disabled" class="text-xs text-gray-400">(недоступно)</span>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
