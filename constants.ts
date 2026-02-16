
import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Tool' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export const FOOTER_NAV: NavItem[] = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'disclaimer', label: 'Disclaimer' },
];

export const SEO_CONTENT = {
  about: {
    title: "About Image2Code",
    description: "Our mission is to bridge the gap between design and development using cutting-edge artificial intelligence. Image2Code empowers designers and developers to iterate faster by automating the tedious task of layout coding.",
    content: "Image2Code was born from the frustration of manual front-end development. We realized that AI could interpret visual patterns just as well as human developers but in a fraction of the time. Our tool leverages the latest LLM models to analyze spatial relationships, colors, typography, and structure from images, translating them into semantic HTML and modern CSS."
  },
  privacy: {
    title: "Privacy Policy",
    content: "At Image2Code, your privacy is our priority. We do not store the images you upload for more than the duration of the conversion process. Once the code is generated, the image is discarded from our temporary memory. We use standard analytics to improve user experience but do not collect personally identifiable information without your consent."
  },
  terms: {
    title: "Terms and Conditions",
    content: "By using Image2Code, you agree that the generated code is a tool to assist your workflow. We do not guarantee 100% pixel-perfect accuracy. Users are responsible for reviewing and testing the generated code before using it in production environments. Commercial use of the generated code is permitted under our open license."
  },
  disclaimer: {
    title: "Disclaimer",
    content: "Image2Code is an AI-powered utility. The results are subject to the limitations of current machine learning models. We are not responsible for any bugs, security vulnerabilities, or performance issues in the generated code. Use with professional discretion."
  }
};
