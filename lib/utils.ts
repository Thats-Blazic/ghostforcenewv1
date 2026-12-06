/** Spaja CSS klase i preskače prazne vrednosti. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Da li link vodi van sajta (http, mailto, tel)? */
export function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href);
}
