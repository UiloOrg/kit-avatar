import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UAvatar',
      slug: 'avatar',
      siteId: 'kit',
      sitePath: 'components/avatar',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      since: '1.0.1',
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
