import { defineField, defineType } from 'sanity'

export const menuItemType = defineType({
  name: 'menuItem',
  title: 'Article de la carte',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nom de l’article',
      type: 'string',
      description: 'Nom affiché sur la carte du café.',
      placeholder: 'Ex. : Cappuccino',
      validation: (rule) => rule.required().error('Veuillez saisir le nom de l’article.'),
    }),
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      description: 'Choisissez la catégorie qui apparaîtra sur la carte.',
      options: {
        list: [
          { title: 'Cafés chauds', value: 'hot-coffee' },
          { title: 'Cafés glacés', value: 'iced-coffee' },
          { title: 'Boissons fraîches', value: 'boissons-fraiches' },
          { title: 'Thés & matcha', value: 'tea' },
          { title: 'Pâtisseries', value: 'bakery' },
        ],
        layout: 'radio',
      },
      initialValue: 'hot-coffee',
      validation: (rule) =>
        rule.required().error('Veuillez choisir une catégorie.'),
    }),
    defineField({
      name: 'price',
      title: 'Prix (DT)',
      type: 'number',
      description: 'Prix affiché en dinars tunisiens.',
      validation: (rule) => [
        rule.required().error('Veuillez saisir un prix.'),
        rule.min(0).error('Le prix ne peut pas être négatif.'),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      description: 'Photo de l’article affichée sur la carte.',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description courte',
      type: 'text',
      rows: 2,
      description: 'Quelques mots pour présenter cet article.',
      placeholder: 'Ex. : Espresso intense aux notes de chocolat.',
    }),
    defineField({
      name: 'available',
      title: 'Disponible',
      type: 'boolean',
      description: 'Désactivez cette option pour afficher « Épuisé » sur la carte.',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      price: 'price',
      category: 'category',
      available: 'available',
      media: 'image',
    },
    prepare({ title, price, category, available, media }) {
      const categories: Record<string, string> = {
        'hot-coffee': 'Cafés chauds',
        'iced-coffee': 'Cafés glacés',
        'boissons-fraiches': 'Boissons fraîches',
        tea: 'Thés & matcha',
        bakery: 'Pâtisseries',
      }
      const details = [
        categories[category] || 'Catégorie non renseignée',
        price != null ? `${price} DT` : 'Prix non renseigné',
        available === false ? 'Épuisé' : 'Disponible',
      ]

      return {
        title,
        subtitle: details.join(' · '),
        media,
      }
    },
  },
})