import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer, FooterProps } from '../components/Footer';

const meta: Meta<typeof Footer> = {
  title: 'Components/Navigation/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

export const Default: StoryObj<FooterProps> = {
  args: {
    year: 2026,
  },
};

export const WithLinks: StoryObj<FooterProps> = {
  args: {
    year: 2026,
    version: '1.0',
    links: [
      { label: 'Support technique', href: '/support' },
      { label: 'Documentation', href: '/documentation' },
      { label: 'Conditions d’utilisation', href: '/conditions' },
    ],
  },
};

export const WithLegalLinks: StoryObj<FooterProps> = {
  args: {
    year: 2026,
    legalLinks: {
      legalNotice: '/mentions-legales',
      privacyPolicy: '/confidentialite',
    },
  },
};

export const WithAccessibilityMention: StoryObj<FooterProps> = {
  args: {
    year: 2026,
    version: '0.10.2',
    legalLinks: {
      legalNotice: '/mentions-legales',
      privacyPolicy: '/confidentialite',
    },
    accessibility: { status: 'partial', statement: '/accessibilite' },
  },
};
