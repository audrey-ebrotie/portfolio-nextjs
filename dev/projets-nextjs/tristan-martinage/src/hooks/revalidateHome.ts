import { revalidatePath } from 'next/cache'

/** Régénère la page d'accueil dès qu'un contenu est modifié dans /admin. */
export const revalidateHome = ({ doc }: { doc: unknown }) => {
  try {
    revalidatePath('/')
  } catch {
    // hors contexte Next (script de seed) : rien à faire
  }
  return doc
}
