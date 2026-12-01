import type { CollectionConfig } from 'payload'
import { revalidateHome } from '../hooks/revalidateHome'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Projet', plural: 'Projets' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'published', 'order'],
    description: 'Les réalisations affichées dans la section « Projets ». Le plus petit numéro d’ordre apparaît en premier.',
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateHome], afterDelete: [revalidateHome] },
  fields: [
    { name: 'title', label: 'Nom du projet', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { position: 'sidebar', description: 'Identifiant court, sans espace (ex. jadore-niort).' },
    },
    { name: 'category', label: 'Type de client', type: 'text', required: true },
    { name: 'excerpt', label: 'Description courte', type: 'textarea', required: true, maxLength: 220 },
    {
      name: 'cover',
      label: 'Capture du site',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Format paysage conseillé (1600 × 1000 px). Sans image, une vignette colorée est affichée.' },
    },
    {
      name: 'color',
      label: 'Couleur de la vignette',
      type: 'text',
      defaultValue: '#1F2A44',
      admin: { description: 'Utilisée quand il n’y a pas de capture. Code hexadécimal, ex. #C8312B.' },
    },
    { name: 'url', label: 'Adresse du site', type: 'text' },
    {
      name: 'stack',
      label: 'Technologies',
      type: 'array',
      labels: { singular: 'Technologie', plural: 'Technologies' },
      fields: [{ name: 'name', label: 'Nom', type: 'text', required: true }],
    },
    {
      name: 'published',
      label: 'Afficher sur le site',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    { name: 'order', label: "Ordre d'affichage", type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}
