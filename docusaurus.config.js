import {
  manualCatalog,
  manualSidebar,
} from './manualCatalog.js';


export default {
  title: 'Documentation',
  tagline: 'Robotic platform manuals and technical references',
  /*url: 'http://localhost:3000',
  baseUrl: '/',*/
  url: 'https://ishtar-inanna.github.io', //this code for host in github
  baseUrl: '/documentation/', //this code for host in github

  organizationName: 'ishtar-inanna', //this code for host in github
  projectName: 'documentation', //this code for host in github

  trailingSlash: false, //this code for host in github
  favicon: 'img/x1-mark.svg',
  onBrokenLinks: 'throw',
  plugins: [manualCatalog],
  presets: [['classic', {
    blog: false,
    docs: {
      sidebarPath: './sidebars.js',
      exclude: ['**/tutorial-basics/**', '**/tutorial-extras/**','intro.md','intro.mdx','**/_*/**','**/_*'],
      sidebarItemsGenerator: manualSidebar
    },
    theme: {customCss: './src/css/custom.css'},
  }]],
  themeConfig: {
    navbar: {
  title: 'Documentation',

  logo: {
    alt: 'Documentation Logo',
    src: 'img/x1-mark.svg',
  },

  items: [
    {
      type: 'custom-product-switcher',
      position: 'left',
    },
    {
      to: '/',
      label: 'User Manuals',
      position: 'right',
      activeBaseRegex: '^/$',
    },
  ],
},
  },
};
