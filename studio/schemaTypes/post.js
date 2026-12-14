// Sanity schema: статья блога (секция «Insights»)
export default {
  name: 'post',
  title: 'Статья',
  type: 'document',
  fields: [
    { name: 'language', title: 'Язык', type: 'string', options: { list: ['ro', 'en', 'ru'], layout: 'radio' }, validation: (r) => r.required() },
    { name: 'title', title: 'Заголовок', type: 'string', validation: (r) => r.required() },
    { name: 'slug', title: 'Адрес (slug)', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() },
    { name: 'date', title: 'Дата', type: 'date' },
    { name: 'tag', title: 'Тег (напр. META ADS / HORECA)', type: 'string' },
    { name: 'minutes', title: 'Минут чтения', type: 'number' },
    { name: 'excerpt', title: 'Короткое описание', type: 'text', rows: 2 },
    { name: 'image', title: 'Обложка', type: 'image', options: { hotspot: true } },
    { name: 'body', title: 'Текст', type: 'array', of: [{ type: 'block' }] },
  ],
  orderings: [{ title: 'Дата', name: 'date', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'language', media: 'image' } },
};
