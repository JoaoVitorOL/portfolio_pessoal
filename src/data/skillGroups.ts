export type SkillGroupKey =
  | 'linguagens'
  | 'tecnologias'
  | 'frameworks'
  | 'ide'
  | 'engines'
  | 'databases'
  | 'consulta'
  | 'estilo';

export interface SkillGroup {
  id: string;
  translationKey: SkillGroupKey;
  items: string[];
}

/** Skill names shown in the same order as the original page. */
export const skillGroups: SkillGroup[] = [
  { id: 'programming-languages', translationKey: 'linguagens', items: ['Python', 'Java', 'C#', 'JavaScript', 'Kotlin'] },
  { id: 'technologies', translationKey: 'tecnologias', items: ['Postman', 'Docker', 'Jupyter', 'XAMPP', 'Git'] },
  { id: 'frameworks', translationKey: 'frameworks', items: ['SpringBoot', 'React'] },
  { id: 'ide', translationKey: 'ide', items: ['VSCode', 'IntelliJ', 'Android Studio'] },
  { id: 'game-engines', translationKey: 'engines', items: ['Unity', 'Construct 2'] },
  { id: 'databases', translationKey: 'databases', items: ['PostgreSQL', 'DBeaver'] },
  { id: 'query-languages', translationKey: 'consulta', items: ['SQL'] },
  { id: 'markup-and-style', translationKey: 'estilo', items: ['HTML', 'CSS'] },
];
