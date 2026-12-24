import { type CollectionEntry, getCollection } from 'astro:content';

/**
 * Tant que la section Projets et les études de cas ne sont pas développées (Lot 6),
 * on n'affiche aucun lien vers des projets publiés. Passer à `true` en même temps
 * que l'ajout de la section d'accueil et de la route `/projets/[slug]/`.
 */
export const projectsSectionEnabled = false;

export async function getPublishedProjects(): Promise<CollectionEntry<'projets'>[]> {
  const projects = await getCollection('projets', ({ data }) => !data.brouillon);

  return projects.sort(
    (a, b) =>
      a.data.ordre - b.data.ordre || b.data.annee - a.data.annee || a.id.localeCompare(b.id),
  );
}

export async function getLatestJournalNote(): Promise<CollectionEntry<'journal'> | undefined> {
  const notes = await getCollection('journal', ({ data }) => !data.brouillon);

  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())[0];
}

const monthYearFormatter = new Intl.DateTimeFormat('fr-FR', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatMonthYear(date: Date): string {
  return monthYearFormatter.format(date);
}

export function padSectionNumber(value: number): string {
  return String(value).padStart(2, '0');
}
