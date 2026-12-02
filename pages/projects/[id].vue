<script setup lang="ts">
interface Project {
  title: string;
  summary: string;
  context: string;
  role: string;
  period?: string;
  stack: string[];
  description: string;
  details?: string[];
  live?: string;
  code?: string;
  image?: string;
  imageAlt?: string;
}

const projects: Record<string, Project> = {
  hookto: {
    title: 'Hookto',
    summary: "Refonte complète du front-end d'une application critique de supervision de serveurs.",
    context: 'Entreprise',
    role: 'Développeur Nuxt / Ruby on Rails',
    period: '2025 - 2026',
    stack: ['Nuxt 3', 'TypeScript', 'Ruby on Rails'],
    description:
      "Hookto édite une application de supervision de serveurs utilisée au quotidien par ses équipes opérationnelles. J'ai participé à la refonte totale de son front-end, au sein d'une équipe de 5 développeurs.",
    details: [
      'Nouveau front-end en Nuxt 3 et TypeScript, avec des temps de chargement fortement réduits.',
      'Nouvelle interface adoptée par les équipes opérationnelles.',
      "Conception et implémentation d'endpoints RESTful en Ruby on Rails pour le transfert des données.",
      'Méthodologie Agile, sprints suivis dans Jira.',
    ],
  },
  photographie: {
    title: 'Photographie',
    summary: "Site vitrine pour un photographe d'architecture.",
    context: 'Projet client',
    role: 'Développement du site',
    stack: ['Nuxt', 'TypeScript', 'Tailwind CSS'],
    description:
      "Un site sobre qui laisse toute la place aux images : une galerie organisée par catégories (Architecture, Voyage, Art), une page à propos et une page contact.",
    live: 'https://dylan-website-alpha.vercel.app/',
    code: 'https://github.com/RuddyMo/dylan-website',
    image: '/img/sitephoto.webp',
    imageAlt: "Page galerie du site, avec une grille de photos d'architecture",
  },
  medical: {
    title: 'Médical',
    summary: 'Application multiplateforme et portail web de gestion de patients et de dispositifs médicaux.',
    context: 'Alternance chez Dascience',
    role: 'Développeur Nuxt / Express / Flutter',
    period: '2023 - 2025',
    stack: ['Flutter', 'Riverpod', 'Isar', 'Nuxt', 'Express'],
    description:
      "Une application destinée aux techniciens pour gérer et maintenir les dispositifs des patients, complétée par un portail web qui centralise le parc d'équipements et les données patients. Travail en équipe de 3.",
    details: [
      'Application Flutter multiplateforme pour la gestion et la maintenance des dispositifs.',
      'Génération en direct de rapports PDF à partir des données du patient.',
      "Portail web Nuxt / Express pour l'administration du parc et des données patients.",
    ],
    image: '/img/medical.webp',
    imageAlt: "L'application sur ordinateur et sur tablette, avec la liste des patients",
  },
  emmaPierre: {
    title: 'Emma Pierre',
    summary: 'Site e-commerce pour une boutique de bijoux faits main.',
    context: "Projet d'études",
    role: 'Développement du site',
    stack: ['HTML', 'Tailwind CSS', 'Flowbite'],
    description: "Un site e-commerce aux tons doux pour présenter et vendre des bijoux faits main, réalisé pendant mes études.",
    live: 'https://emmapierre.netlify.app/view/index.html',
    code: 'https://github.com/RuddyMo/EmmaPierre',
    image: '/img/emmaPierre.webp',
    imageAlt: "Page d'accueil de la boutique Bijoux sur un ordinateur portable",
  },
};

const order = Object.keys(projects);
const route = useRoute();
const slug = computed(() => (order.includes(route.params.id as string) ? (route.params.id as string) : order[0]));
const project = computed(() => projects[slug.value]);
const index = computed(() => order.indexOf(slug.value));
const nextSlug = computed(() => order[(index.value + 1) % order.length]);
const prevSlug = computed(() => order[(index.value - 1 + order.length) % order.length]);

useHead(() => ({
  title: `${project.value.title} · Ruddy Morel`,
  meta: [{ name: 'description', content: project.value.summary }],
}));
</script>

<template>
  <article :key="slug" class="case w-full max-w-[1440px] text-base-content pb-16">
    <!-- Barre du haut -->
    <header class="flex items-baseline justify-between gap-4 pt-8 pb-6 border-b border-base-content/40 text-sm sm:text-base">
      <NuxtLink to="/" class="link-line outline-custom">Ruddy Morel</NuxtLink>
      <p class="opacity-80">Projet {{ index + 1 }} sur {{ order.length }}</p>
      <NuxtLink to="/#projets" class="link-line outline-custom">Tous les projets</NuxtLink>
    </header>

    <!-- Titre -->
    <h1 class="case-title font-title -ml-[0.04em] mt-10 sm:mt-16" :aria-label="project.title">
      <span class="block overflow-hidden"><span class="case-title-inner block">{{ project.title }}</span></span>
    </h1>

    <!-- Résumé + fiche -->
    <div class="case-fade grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mt-8 sm:mt-12">
      <p class="lg:col-span-6 text-xl sm:text-2xl leading-snug max-w-[34ch]">{{ project.summary }}</p>

      <div class="lg:col-span-5 lg:col-start-8">
        <dl class="grid grid-cols-[7rem_1fr] gap-y-3 text-base">
          <dt class="opacity-80">Contexte</dt>
          <dd>{{ project.context }}</dd>
          <template v-if="project.period">
            <dt class="opacity-80">Période</dt>
            <dd>{{ project.period }}</dd>
          </template>
          <dt class="opacity-80">Rôle</dt>
          <dd>{{ project.role }}</dd>
          <dt class="opacity-80">Stack</dt>
          <dd>{{ project.stack.join(', ') }}</dd>
        </dl>

        <div v-if="project.live || project.code" class="flex flex-wrap gap-3 mt-8">
          <a
            v-if="project.live"
            :href="project.live"
            target="_blank"
            rel="noopener"
            class="btn btn-solid outline-custom"
            >Voir le site</a
          >
          <a v-if="project.code" :href="project.code" target="_blank" rel="noopener" class="btn outline-custom"
            >Voir le code</a
          >
        </div>
        <p v-else class="mt-8 italic opacity-80">Projet confidentiel : ni le code ni l'application ne sont publics.</p>
      </div>
    </div>

    <!-- Visuel -->
    <figure class="case-fade mt-14 sm:mt-20 rounded-md bg-hover-content overflow-hidden" :class="project.image ? 'p-4 sm:p-10 lg:p-16' : ''">
      <img
        v-if="project.image"
        :src="project.image"
        :alt="project.imageAlt"
        class="mx-auto w-auto max-w-full max-h-[70vh] object-contain rounded-sm"
      />
      <div v-else class="aspect-[4/3] sm:aspect-[16/7] flex flex-col items-center justify-center gap-4 px-8 text-center">
        <p class="font-title text-5xl sm:text-8xl opacity-20 select-none" aria-hidden="true">{{ project.title }}</p>
        <p class="italic opacity-80 max-w-[40ch]">
          Application interne : aucune capture ne peut être publiée.
        </p>
      </div>
    </figure>

    <!-- Le projet -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-16 sm:mt-24">
      <h2 class="lg:col-span-3 font-title text-3xl sm:text-4xl">Le projet</h2>
      <div class="lg:col-span-7 lg:col-start-5 flex flex-col gap-8 text-lg leading-relaxed">
        <p class="max-w-[62ch]">{{ project.description }}</p>
        <ul v-if="project.details" class="flex flex-col border-t border-base-content/30">
          <li v-for="d in project.details" :key="d" class="py-4 border-b border-base-content/30 max-w-[62ch]">
            {{ d }}
          </li>
        </ul>
      </div>
    </section>

    <!-- Navigation -->
    <nav class="mt-24 sm:mt-36 border-t border-base-content/40 pt-6" aria-label="Navigation entre projets">
      <div class="flex justify-between text-sm sm:text-base opacity-80">
        <NuxtLink :to="`/projects/${prevSlug}`" class="link-line outline-custom">Précédent : {{ projects[prevSlug].title }}</NuxtLink>
        <span>Projet suivant</span>
      </div>
      <NuxtLink :to="`/projects/${nextSlug}`" class="next-link font-title block mt-4 outline-custom">
        {{ projects[nextSlug].title }}
      </NuxtLink>
    </nav>
  </article>
</template>

<style scoped>
.case-title {
  font-size: clamp(3.5rem, 13vw, 13rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
}

.case-title-inner {
  animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.1, 1) both;
}

.case-fade {
  animation: fade 0.8s ease-out 0.35s both;
}

@keyframes rise {
  from {
    transform: translateY(105%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .case-title-inner,
  .case-fade {
    animation: none;
  }
}

.link-line {
  background: linear-gradient(currentColor, currentColor) no-repeat left bottom / 0 1px;
  transition: background-size 0.3s ease-out;
}
.link-line:hover {
  background-size: 100% 1px;
}

.btn {
  display: inline-flex;
  align-items: center;
  height: 3rem;
  padding: 0 1.5rem;
  border: 1px solid #f5f3e8;
  border-radius: 999px;
  transition:
    background-color 0.25s,
    color 0.25s;
}
.btn:hover,
.btn-solid {
  background: #f5f3e8;
  color: #58463f;
}
.btn-solid:hover {
  background: transparent;
  color: #f5f3e8;
}

.next-link {
  font-size: clamp(3rem, 11vw, 11rem);
  line-height: 1;
  letter-spacing: -0.02em;
  transition:
    letter-spacing 0.5s ease,
    opacity 0.3s;
}
.next-link:hover {
  letter-spacing: 0.02em;
}
</style>
