// @ts-check
// Docusaurus 設定。公開先: https://launchs-org.github.io/docs/
// https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Launchs ドキュメント',
  tagline: '使い方と規約',

  future: {
    v4: true,
  },

  url: 'https://launchs-org.github.io',
  // GitHub Pages では /docs/ 配下で公開する
  baseUrl: '/docs/',

  organizationName: 'launchs-org',
  projectName: 'docs',
  trailingSlash: true,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ja',
    locales: ['ja'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // ドキュメントを /docs/ 直下に置く(baseUrl と合わせて https://launchs-org.github.io/docs/)
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Launchs ドキュメント',
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'ドキュメント',
          },
          {to: '/terms', label: '利用規約', position: 'left'},
          {to: '/privacy', label: 'プライバシーポリシー', position: 'left'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} launchs-org`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
