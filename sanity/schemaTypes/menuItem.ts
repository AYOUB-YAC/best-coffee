import { defineField, defineType } from 'sanity'
import { formatTndPrice } from '../../lib/format-tnd-price'
import { MENU_CATEGORY_OPTIONS } from '../../lib/menu-categories'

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
        list: MENU_CATEGORY_OPTIONS.map(({ label, value }) => ({
          title: label,
          value,
        })),
        layout: 'radio',
      },
      initialValue: 'boissons-chaudes',
      validation: (rule) =>
        rule.required().error('Veuillez choisir une catégorie.'),
    }),
    defineField({
      name: 'crepeSubcategory',
      title: 'Type de crêpe',
      type: 'string',
      options: {
        list: [
          { title: 'Sucrées', value: 'sucre' },
          { title: 'Salées', value: 'salee' },
        ],
        layout: 'radio',
      },
      hidden: ({ document }) => document?.category !== 'crepes',
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.category === 'crepes' && !value
            ? 'Veuillez choisir Sucrées ou Salées.'
            : true,
        ),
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
      crepeSubcategory: 'crepeSubcategory',
      available: 'available',
      media: 'image',
    },
    prepare({ title, price, category, crepeSubcategory, available, media }) {
      const categories: Record<string, string> = Object.fromEntries(
        MENU_CATEGORY_OPTIONS.map(({ label, value }) => [value, label]),
      )
      Object.assign(categories, {
        'hot-coffee': 'Cafés chauds',
        'iced-coffee': 'Cafés glacés',
        tea: 'Thés & matcha',
        bakery: 'Pâtisseries',
      })
      const details = [
        categories[category] || 'Catégorie non renseignée',
        category === 'crepes' && crepeSubcategory
          ? crepeSubcategory === 'sucre'
            ? 'Sucrées'
            : 'Salées'
          : null,
        typeof price === 'number' ? formatTndPrice(price) : 'Prix non renseigné',
        available === false ? 'Épuisé' : 'Disponible',
      ].filter(Boolean)

      return {
        title,
        subtitle: details.join(' · '),
        media,
      }
    },
  },
})