import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'Tiago Marques | SRE Notes',
  description: 'Personal portfolio and technical knowledge base covering SRE, cloud infrastructure and observability.',
  cleanUrls: true,

  // Use '/' for a repository named GITHUB_USERNAME.github.io.
  // For a normal repository, use '/REPOSITORY_NAME/'.
  base: '/',

  themeConfig: {
    siteTitle: 'Tiago Marques',
    logo: undefined,

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Portfolio', link: '/about' },
      { text: 'Experience', link: '/experience/' },
      { text: 'Projects', link: '/projects/' },
      { text: 'Knowledge', link: '/knowledge/' }
    ],

    sidebar: {
      '/knowledge/': [
        {
          text: 'Knowledge Base',
          items: [
            { text: 'Overview', link: '/knowledge/' },
            { text: 'AWS', link: '/knowledge/aws' },
            { text: 'Kubernetes', link: '/knowledge/kubernetes' },
            { text: 'Observability', link: '/knowledge/observability' },
            { text: 'CI/CD', link: '/knowledge/cicd' },
            { text: 'AI', link: '/knowledge/ai' }
          ]
        }
      ],
      '/projects/': [
        {
          text: 'Projects',
          items: [
            { text: 'Overview', link: '/projects/' },
            { text: 'Home Lab Observability', link: '/projects/home-lab-observability' },
            { text: 'Kubernetes Labs', link: '/projects/kubernetes-labs' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/TiagoMarques87' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/tiagoamarquess/' }
    ],

    footer: {
      message: 'Built with VitePress and hosted on GitHub Pages.',
      copyright: 'Copyright © 2026 Tiago Marques'
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/TiagoMarques87/TiagoMarques87.github.io/edit/master/docs/:path',
      text: 'Edit this page on GitHub'
    }
  }
})
