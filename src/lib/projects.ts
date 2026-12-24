import { getCollection, type CollectionEntry } from 'astro:content';
import { pages, type Locale, type PageText } from '../i18n/pages';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

export function projectPath(project: Project, locale: Locale): string {
  return `${pages.projects[locale].path}${project.data.address[locale]}/`;
}

/** "Avant l'aube – table basse" */
export function projectName({ data }: Project, locale: Locale): string {
  return `${data.title[locale].replace('\n', ' ')} – ${data.object[locale]}`;
}

export function projectPage(project: Project): Record<Locale, PageText> {
  const text = (locale: Locale): PageText => {
    const { facts, year } = project.data;
    const details = facts.map(({ label, text }) => `${label[locale]} : ${text[locale]}`).join('. ');
    return {
      path: projectPath(project, locale),
      title: `${projectName(project, locale)} | Mathieu Champion`,
      description:
        locale === 'fr'
          ? `${projectName(project, locale)}, un projet de Mathieu Champion (${year}). ${details}.`
          : `${projectName(project, locale)}, a project by Mathieu Champion (${year}). ${details.replaceAll(' :', ':')}.`,
    };
  };
  return { fr: text('fr'), en: text('en') };
}
