// Sanity schema: кейс (карточка в секции «Proiecte»)
export default {
  name: 'caseStudy',
  title: 'Кейс',
  type: 'document',
  fields: [
    { name: 'language', title: 'Язык', type: 'string', options: { list: ['ro', 'en', 'ru'], layout: 'radio' }, validation: (r) => r.required() },
    { name: 'order', title: 'Порядок', type: 'number' },
    { name: 'category', title: 'Категория (напр. CAMPANIE VIDEO / COMERCIAL)', type: 'string' },
    { name: 'title', title: 'Заголовок', type: 'string', validation: (r) => r.required() },
    { name: 'result', title: 'Что делали (через ·)', type: 'string' },
    { name: 'metric', title: 'Цифра (напр. 500K+)', type: 'string' },
    { name: 'metricLabel', title: 'Подпись к цифре', type: 'string' },
    { name: 'image', title: 'Фото', type: 'image', options: { hotspot: true } },
  ],
  preview: { select: { title: 'title', subtitle: 'language', media: 'image' } },
};
