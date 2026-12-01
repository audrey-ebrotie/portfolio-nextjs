import type { Field, GlobalConfig } from 'payload'
import { revalidateHome } from '../hooks/revalidateHome'

const textBlocks = (name: string, label: string): Field => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Bloc', plural: 'Blocs' },
  fields: [
    { name: 'title', label: 'Titre', type: 'text', required: true },
    { name: 'text', label: 'Texte', type: 'textarea', required: true },
  ],
})

const statFields: Field[] = [
  { name: 'value', label: 'Chiffre', type: 'text', required: true },
  { name: 'label', label: 'Phrase', type: 'textarea', required: true },
  { name: 'source', label: 'Source', type: 'text', required: true },
  { name: 'sourceUrl', label: 'Lien vers la source', type: 'text' },
]

export const SiteContent: GlobalConfig = {
  slug: 'site-content',
  label: 'Textes du site',
  access: { read: () => true },
  hooks: { afterChange: [revalidateHome] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Général',
          fields: [
            { name: 'name', label: 'Nom', type: 'text', required: true },
            { name: 'role', label: 'Métier', type: 'text', required: true },
            { name: 'email', label: 'E-mail de contact', type: 'email', required: true },
            { name: 'phone', label: 'Téléphone', type: 'text' },
            { name: 'linkedin', label: 'Profil LinkedIn', type: 'text' },
            { name: 'photo', label: 'Photo', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Accueil',
          fields: [
            { name: 'heroTitle', label: 'Titre principal', type: 'textarea', required: true },
            { name: 'heroIntro', label: 'Introduction', type: 'textarea', required: true },
            textBlocks('services', 'Services'),
            textBlocks('whyFreelance', 'Pourquoi un freelance'),
            {
              name: 'skills',
              label: 'Compétences',
              type: 'array',
              admin: {
                description: 'La description apparaît dans une bulle au survol de la pastille.',
              },
              fields: [
                { name: 'name', label: 'Nom', type: 'text', required: true },
                { name: 'description', label: 'Description', type: 'textarea', maxLength: 160 },
              ],
            },
          ],
        },
        {
          label: 'Audit offert',
          fields: [
            {
              name: 'audit',
              type: 'group',
              label: false,
              fields: [
                { name: 'title', label: 'Titre', type: 'text', required: true },
                { name: 'intro', label: 'Introduction', type: 'textarea', required: true },
                {
                  name: 'points',
                  label: "Ce que contient l'audit",
                  type: 'array',
                  fields: [{ name: 'text', label: 'Point', type: 'text', required: true }],
                },
              ],
            },
          ],
        },
        {
          label: 'Chiffres',
          description: 'Gardez toujours une source vérifiable pour chaque chiffre.',
          fields: [
            {
              name: 'speed',
              label: 'Chiffre animé (vitesse)',
              type: 'group',
              fields: [
                {
                  name: 'percent',
                  label: 'Pourcentage de visiteurs perdus',
                  type: 'number',
                  required: true,
                },
                { name: 'seconds', label: 'Seuil en secondes', type: 'number', required: true },
                { name: 'label', label: 'Phrase', type: 'textarea', required: true },
                { name: 'source', label: 'Source', type: 'text', required: true },
                { name: 'sourceUrl', label: 'Lien vers la source', type: 'text' },
              ],
            },
            {
              name: 'speedSecondary',
              label: 'Autres chiffres sur la vitesse',
              type: 'array',
              fields: statFields,
            },
            {
              name: 'ageing',
              label: 'Chiffre principal (obsolescence)',
              type: 'group',
              fields: statFields,
            },
            {
              name: 'ageingSecondary',
              label: "Autres chiffres sur l'obsolescence",
              type: 'array',
              fields: statFields,
            },
          ],
        },
        {
          label: 'Parcours',
          fields: [
            {
              name: 'experiences',
              label: 'Expériences',
              type: 'array',
              labels: { singular: 'Expérience', plural: 'Expériences' },
              fields: [
                { name: 'role', label: 'Poste', type: 'text', required: true },
                { name: 'company', label: 'Entreprise', type: 'text', required: true },
                { name: 'place', label: 'Lieu', type: 'text' },
                { name: 'period', label: 'Période', type: 'text', required: true },
                { name: 'text', label: 'Description', type: 'textarea' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
