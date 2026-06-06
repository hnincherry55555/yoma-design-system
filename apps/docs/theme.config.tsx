import type { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: <strong>Yoma Design System</strong>,
  project: {
    link: 'https://github.com/yomafleet/yoma-design-system',
  },
  docsRepositoryBase: 'https://github.com/yomafleet/yoma-design-system/tree/main/apps/docs',
  footer: {
    text: `© ${new Date().getFullYear()} Yoma Fleet. All rights reserved.`,
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="Yoma Design System — React Native component library" />
      <title>Yoma Design System</title>
    </>
  ),
  primaryHue: 220,
  sidebar: {
    titleComponent({ title }) {
      return <>{title}</>
    },
    defaultMenuCollapseLevel: 1,
  },
}

export default config
