<script setup lang="ts">
import { computed, ref } from 'vue'

type Technology = { name: string; category: string; icon: string; url: string; note: string }

const technologies: Technology[] = [
  { name: 'AWS', category: 'Cloud & Infrastructure', icon: 'aws', url: 'https://docs.aws.amazon.com/', note: 'Cloud platform and services' },
  { name: 'Kubernetes', category: 'Containers & Orchestration', icon: 'kubernetes', url: 'https://kubernetes.io/docs/', note: 'Container orchestration' },
  { name: 'Docker', category: 'Containers & Orchestration', icon: 'docker', url: 'https://docs.docker.com/', note: 'Containerization' },
  { name: 'Git', category: 'Development & Version Control', icon: 'git', url: 'https://git-scm.com/doc', note: 'Version control' },
  { name: 'Terraform', category: 'Infrastructure as Code', icon: 'terraform', url: 'https://developer.hashicorp.com/terraform/docs', note: 'Infrastructure provisioning' },
  { name: 'AWS CDK', category: 'Infrastructure as Code', icon: 'aws-aws-cloud-development-kit', url: 'https://docs.aws.amazon.com/cdk/v2/guide/home.html', note: 'Cloud infrastructure with code' },
  { name: 'Pulumi', category: 'Infrastructure as Code', icon: 'pulumi', url: 'https://www.pulumi.com/docs/', note: 'Infrastructure as code' },
  { name: 'Crossplane', category: 'Infrastructure as Code', icon: 'crossplane', url: 'https://docs.crossplane.io/', note: 'Cloud-native control planes' },
  { name: 'Helm', category: 'Containers & Orchestration', icon: 'helm', url: 'https://helm.sh/docs/', note: 'Kubernetes package management' },
  { name: 'Datadog', category: 'Observability & Quality', icon: 'datadog', url: 'https://docs.datadoghq.com/', note: 'Monitoring and observability' },
  { name: 'Prometheus', category: 'Observability & Quality', icon: 'prometheus', url: 'https://prometheus.io/docs/', note: 'Metrics and alerting' },
  { name: 'Grafana', category: 'Observability & Quality', icon: 'grafana', url: 'https://grafana.com/docs/', note: 'Dashboards and visualization' },
  { name: 'SonarQube', category: 'Observability & Quality', icon: 'sonarqube', url: 'https://docs.sonarsource.com/sonarqube/', note: 'Code quality and security analysis' },
  { name: 'GitHub Actions', category: 'CI/CD & GitOps', icon: 'github-actions', url: 'https://docs.github.com/actions', note: 'Automation and CI/CD' },
  { name: 'Argo CD', category: 'CI/CD & GitOps', icon: 'argo', url: 'https://argo-cd.readthedocs.io/', note: 'Declarative GitOps delivery' },
  { name: 'Python', category: 'Programming & Systems', icon: 'python', url: 'https://docs.python.org/3/', note: 'Automation and scripting' },
  { name: 'TypeScript', category: 'Programming & Systems', icon: 'typescript', url: 'https://www.typescriptlang.org/docs/', note: 'Typed JavaScript development' },
  { name: 'Bash', category: 'Programming & Systems', icon: 'gnu-bash', url: 'https://www.gnu.org/software/bash/manual/', note: 'Shell scripting' },
  { name: 'Linux', category: 'Programming & Systems', icon: 'linux', url: 'https://www.kernel.org/doc/html/latest/', note: 'Operating systems and tooling' },
  { name: 'Ollama', category: 'AI', icon: 'ollama', url: 'https://docs.ollama.com/', note: 'Run AI models locally' },
  { name: 'Claude Code', category: 'AI', icon: 'claude', url: 'https://code.claude.com/docs/en/overview', note: 'AI coding assistant' },
  { name: 'Github Copilot', category: 'AI', icon: 'github-copilot', url: 'https://docs.github.com/en/copilot', note: 'AI coding assistance' },
  { name: 'Cursor', category: 'AI', icon: 'cursor', url: 'https://docs.grok.com/build', note: 'AI coding agent' },
  { name: 'n8n', category: 'AI', icon: 'n8n', url: 'https://docs.n8n.io/', note: 'Visual workflow automation software platform' }
]

const categories = [...new Set(technologies.map((item) => item.category))]
const filter = ref('All')
const visibleTechnologies = computed(() => filter.value === 'All'
  ? technologies
  : technologies.filter((item) => item.category === filter.value))
</script>

<template>
  <div class="technology-grid-wrap">
    <div class="technology-filters" aria-label="Filter technologies by category">
      <button v-for="category in ['All', ...categories]" :key="category"
        class="technology-filter" :class="{ active: filter === category }"
        type="button" @click="filter = category">
        {{ category }}
      </button>
    </div>
    <div class="technology-grid">
      <a v-for="technology in visibleTechnologies" :key="technology.name"
        class="technology-card" :href="technology.url" target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${technology.name}: ${technology.note}. Opens official documentation in a new tab.`">
        <span class="technology-logo-frame">
          <img :src="`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${technology.icon}/default.svg`"
            :alt="`${technology.name} logo`" loading="lazy" width="38" height="38" />
        </span>
        <span class="technology-name">{{ technology.name }}</span>
        <span class="technology-note">{{ technology.note }}</span>
        <span class="technology-open">Official docs <span aria-hidden="true">↗</span></span>
      </a>
    </div>
    <p class="technology-footnote">Select a technology to open its official documentation. Logos are loaded from Simple Icons.</p>
  </div>
</template>

<style scoped>
.technology-grid-wrap { margin: 1.5rem 0 2rem; }
.technology-filters { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 1.25rem; }
.technology-filter { border: 1px solid var(--vp-c-divider); border-radius: 999px; padding: .38rem .8rem; background: var(--vp-c-bg-soft); color: var(--vp-c-text-2); font: inherit; font-size: .82rem; cursor: pointer; transition: border-color .2s, color .2s, background .2s; }
.technology-filter:hover, .technology-filter.active { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.technology-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(155px, 1fr)); gap: .85rem; }
.technology-card { display: flex; min-height: 158px; flex-direction: column; align-items: center; justify-content: center; gap: .45rem; padding: 1rem .75rem; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); text-align: center; text-decoration: none !important; transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease; }
.technology-card:hover { border-color: var(--vp-c-brand-1); transform: translateY(-3px); box-shadow: 0 8px 24px rgb(0 0 0 / 7%); }
.technology-logo-frame { display: grid; width: 52px; height: 52px; place-items: center; }
.technology-logo-frame img { display: block; max-width: 42px; max-height: 42px; object-fit: contain; }
.technology-name { font-size: .96rem; font-weight: 650; line-height: 1.3; }
.technology-note { color: var(--vp-c-text-2); font-size: .73rem; line-height: 1.35; }
.technology-open { margin-top: .2rem; color: var(--vp-c-brand-1); font-size: .72rem; font-weight: 600; }
.technology-footnote { margin-top: 1rem; color: var(--vp-c-text-3); font-size: .75rem; }
@media (max-width: 480px) { .technology-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .6rem; } .technology-card { min-height: 145px; padding: .8rem .5rem; } }
</style>
