// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    {
      type: 'doc',
      id: 'usage/index',
      label: '使い方ガイド',
    },
    {
      type: 'category',
      label: '規約',
      collapsed: false,
      items: ['terms', 'privacy'],
    },
    {
      type: 'category',
      label: 'インフラ(運用者向け)',
      collapsed: false,
      items: ['infra/index', 'infra/k8s-build', 'infra/k8s-pitfalls'],
    },
  ],
};

export default sidebars;
