import { IS_AU } from '../site-target';
import type { Lang } from '../i18n';

/**
 * Servicio relacionado que se enlaza al final de cada caso (enlace interno hacia la página que vende ese trabajo).
 * El .com y el .com.au tienen páginas de servicio distintas, por eso hay un mapa para cada uno.
 */
interface Link {
  href: string;
  label: string;
}

// .com.au: páginas de servicio en inglés (las rutas deben existir en src/data/au-*.ts).
const AU_WEB: Link = { href: '/en/web-design/', label: 'Web design in Tasmania' };
const AU: Record<string, Link> = {
  bondipainters: { href: '/en/local-seo/', label: 'Local SEO for small businesses' },
  heritagepainting: { href: '/en/website-design-for-tradies/', label: 'Website design for tradies' },
  shelovespink: { href: '/en/website-design-for-beauty-salons/', label: 'Website design for beauty salons' },
  saludamente: { href: '/en/website-design-for-health-and-wellness/', label: 'Website design for health and wellness' },
  'one-health': { href: '/en/website-design-for-health-and-wellness/', label: 'Website design for health and wellness' },
  'uc-graficas': { href: '/en/website-design-for-professional-services/', label: 'Website design for professional services' },
};

// .com: los dos casos de posicionamiento local enlazan al servicio de SEO; el resto, a la sección de servicios.
const SEO: Record<Lang, Link> = {
  es: { href: '/es/servicios/seo/', label: 'SEO y posicionamiento en Google' },
  en: { href: '/en/services/seo/', label: 'SEO and Google rankings' },
};
const MAIN_SEO = new Set(['bondipainters', 'heritagepainting']);
const MAIN_ALL: Record<Lang, Link> = {
  es: { href: '/es/#servicios', label: 'Ver todos los servicios' },
  en: { href: '/en/#servicios', label: 'See all services' },
};

export function relatedService(slug: string, lang: Lang): Link {
  if (IS_AU) return AU[slug] ?? AU_WEB;
  return MAIN_SEO.has(slug) ? SEO[lang] : MAIN_ALL[lang];
}
