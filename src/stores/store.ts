import { defineStore } from 'pinia';
import type { Document, PageServerResponse } from '@/models';
import { useHttpService } from '@/composables';
import { formatDate, formatTitle } from '@/utils/utils';

const initialState = {
  documents: <Document[]>[],
};

const store = defineStore('documents', {
  state: () => {
    return { ...initialState };
  },
  actions: {
    async getDocuments() {
      try {
        const response = await useHttpService().get<PageServerResponse<Record<string, any>>>('products?limit=4&skip=0');
        if (response.error) {
          throw response.error.error;
        }

        // Генерим случайный набор данных из ответа сервера и массивов
        return response.data?.products.map((item: Record<string, any>) => ({
          id: item.id,
          title: formatTitle(item.title),
          type: ['Договор', 'Справка', 'Анкета'][item.id % 3],
          status: ['Расторгнут', 'Заключен', ''][item.id % 3],
          period: `${formatDate(item.meta.createdAt)} - ${formatDate(item.meta.updatedAt)}`,
          fileIcon: ['PDF', 'JPG', 'DOC', 'XLS'][item.id % 4],
          createdAt: item.meta.createdAt || '04.07.2024',
        }));
      } catch (e: any) {
        throw { ...e };
      }
    },
  },
});

export default store;
