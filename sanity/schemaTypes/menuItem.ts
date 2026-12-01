import { defineField, defineType } from 'sanity'

export const menuItemType = defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Item Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Hot Coffee', value: 'hot-coffee' },
          { title: 'Iced Coffee', value: 'iced-coffee' },
          { title: 'Tea & Matcha', value: 'tea' },
          { title: 'Bakery & Pastries', value: 'bakery' },
        ],
        layout: 'radio',
      },
      initialValue: 'hot-coffee',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (DT)',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'available',
      title: 'Available / In Stock',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'price',
      media: 'image',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle != null ? `${subtitle} DT` : 'No price set',
        media,
      }
    },
  },
})