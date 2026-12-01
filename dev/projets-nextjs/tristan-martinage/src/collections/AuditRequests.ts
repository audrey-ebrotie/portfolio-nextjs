import type { CollectionConfig } from 'payload'

export const AuditRequests: CollectionConfig = {
  slug: 'audit-requests',
  labels: { singular: "Demande d'audit", plural: "Demandes d'audit" },
  admin: {
    useAsTitle: 'website',
    defaultColumns: ['website', 'name', 'email', 'status', 'createdAt'],
    description: 'Les demandes envoyées depuis le formulaire « Audit offert ».',
  },
  access: {
    // Le formulaire public passe par une server action (local API), donc
    // personne ne peut lire ou créer ces demandes via l'API REST sans être connecté.
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  timestamps: true,
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    { name: 'email', label: 'E-mail', type: 'email', required: true },
    { name: 'website', label: 'Site à auditer', type: 'text', required: true },
    { name: 'message', label: 'Message', type: 'textarea' },
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Nouvelle', value: 'new' },
        { label: 'En cours', value: 'in_progress' },
        { label: 'Envoyée', value: 'done' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}
