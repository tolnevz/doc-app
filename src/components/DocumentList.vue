<script setup lang="ts">
  import { ref, computed, reactive, onMounted } from 'vue';
  import type { Document, FilterState } from '@/models/document';
  import useStore from '@/stores/store';

  import DocumentCard from './DocumentCard.vue';
  import DocumentFilter from './DocumentFilter.vue';
  import ModalAddDocument from './ModalAddDocument.vue';

  const store = useStore();
  const docs = ref<Document[]>([]);
  const showModal = ref<boolean>(false);
  const filters = reactive<FilterState>({
    type: '',
    status: '',
    sortField: 'date',
  });

  onMounted(async () => {
    docs.value = await store.getDocuments();
  });

  const filteredDocs = computed(() => {
    let result = [...docs.value];

    if (filters.type) {
      result = result.filter(d => d.type === filters.type);
    }

    if (filters.status) {
      result = result.filter(d => d.status === filters.status);
    }

    if (filters.sortField === 'date') {
      result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  });

  const updateFilters = (newFilters: FilterState) => {
    Object.assign(filters, newFilters);
  };

  const openModal = () => {
    showModal.value = true;
  };

  const handleAddDocument = (newDoc: Document) => {
    docs.value.push(newDoc);
    showModal.value = false;
  };
</script>

<template>
  <div class="space-y-6">
    <DocumentFilter :filters="filters" @update:filters="updateFilters" @add-document="openModal" />

    <div class="grid grid-cols-4 gap-4">
      <DocumentCard v-for="doc in filteredDocs" :key="doc.id" :doc="doc" />
    </div>

    <ModalAddDocument v-if="showModal" @close="showModal = false" @submit="handleAddDocument" />
  </div>
</template>

<style scoped></style>
