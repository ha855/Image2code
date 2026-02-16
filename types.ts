
export type PageType = 'home' | 'about' | 'privacy' | 'terms' | 'disclaimer' | 'contact';

export interface CodeOutput {
  html: string;
  css: string;
  js: string;
  fullCode: string;
}

export interface NavItem {
  id: PageType;
  label: string;
}
