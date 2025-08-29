export const formatDate = (date: string) => new Date(date).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

export const formatTitle = (title: string) => {
  const titleArr = title.split(' ');
  return `${titleArr[0]} ${titleArr[1]}`;
};
