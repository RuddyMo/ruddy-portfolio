<script setup lang="ts">
import { getBreakpoints } from '../../composables/useBreakpoints';
const route = useRoute();
const router = useRouter();

const { lgAndSmaller } = getBreakpoints();

interface Project {
  title: string;
  description: string;
  tech: string;
  live: string;
  code: string;
  logo: string[];
  logoNames: string[];
  images: string[];
  details?: string[];
  id: number;
}

const projects: Record<string, Project> = {
  hookto: {
    title: 'Hookto',
    description: `Refonte complète du front-end d'une application critique de supervision de serveurs, chez Hookto (2025 - 2026).`,
    details: [
      'Nouveau front-end en Nuxt 3 / TypeScript : temps de chargement fortement réduits.',
      'Adoption de la nouvelle interface par les équipes opérationnelles.',
      "Conception et implémentation d'endpoints RESTful en Ruby on Rails pour le transfert des données.",
      'Travail en équipe de 5, méthodologie Agile (sprints Jira).',
    ],
    tech: 'Nuxt, TypeScript, Ruby on Rails',
    logo: ['/img/tech/nuxt.svg', '/img/tech/typescript.svg', '/img/tech/rails.svg'],
    logoNames: ['Nuxt', 'TypeScript', 'Ruby on Rails'],
    live: '',
    code: '',
    images: [],
    id: 0,
  },
  photographie: {
    title: 'Photographie',
    description: `Conception et développement d'un site vitrine pour un photographe (projet client), de la maquette à la mise en ligne.`,
    tech: 'Nuxt, Tailwind CSS, TypeScript',
    logo: ['/img/tech/nuxt.svg', '/img/tech/tailwind.svg', '/img/tech/typescript.svg'],
    logoNames: ['Nuxt', 'Tailwind CSS', 'TypeScript'],
    live: 'https://dylan-website-alpha.vercel.app/',
    code: 'https://github.com/RuddyMo/dylan-website',
    images: ['/img/sitephoto.webp', '/img/sitephoto-mobile.webp'],
    id: 1,
  },
  medical: {
    title: 'Médicale',
    description: `Application multiplateforme de gestion de patients, développée chez Dascience. Elle permet notamment de générer en direct un rapport PDF à partir des données du patient.`,
    tech: 'Flutter, Isar, Riverpod',
    logo: ['/img/tech/flutter.svg', '/img/tech/isar.svg', '/img/tech/riverpod.svg'],
    logoNames: ['Flutter', 'Isar', 'Riverpod'],
    live: '',
    code: '',
    images: ['/img/medical.webp', '/img/medical-mobile.webp'],
    details: [
      'Application Flutter pour la gestion et la maintenance des dispositifs patients par les techniciens.',
      'Génération en direct de rapports PDF à partir des données patient.',
      "Portail web en Nuxt / Express centralisant le parc d'équipements et l'administration des données patients.",
      'Travail en équipe de 3.',
    ],
    id: 2,
  },
  emmaPierre: {
    title: 'Emma Pierre',
    description: `Site e-commerce pour une boutique de bijoux faits main, réalisé dans le cadre de mes études.`,
    tech: 'HTML, Tailwind, Flowbite',
    logo: ['/img/tech/html.svg', '/img/tech/tailwind.svg', '/img/tech/flowbite.svg'],
    logoNames: ['HTML', 'Tailwind CSS', 'Flowbite'],
    live: 'https://emmapierre.netlify.app/view/index.html/',
    code: 'https://github.com/RuddyMo/EmmaPierre',
    images: ['/img/emmaPierre.webp', '/img/emmaPierre-mobile.webp'],
    id: 3,
  },
};
const name = route.params.id as string;

const handleCalcNextProject = () => {
  const currentProjectId = projects[name]?.id ?? 0;

  const nextProjectId = (currentProjectId + 1) % Object.keys(projects).length === 0 ? 0 : currentProjectId + 1;

  return Object.keys(projects)[nextProjectId];
};

const handleCalcPrevProject = () => {
  const currentProjectId = projects[name]?.id ?? 0;
  const totalProjects = Object.keys(projects).length;
  
  const prevProjectId = currentProjectId === 0 ? totalProjects - 1 : currentProjectId - 1;

  return Object.keys(projects)[prevProjectId];
};
</script>

<template>
  <div
    class="relative sm:text-lg top-0 left-0 bg-base-100 [&>*]:text-base-content sm:h-screen flex flex-col gap-2 sm:gap-6 sm:p-24 w-full max-w-[1440px] overflow-y-auto"
  >
    <div class="relative under-line">
      <div class="relative flex w-full justify-between py-2 sm:py-4">
        <NuxtLink
          tabindex="0"
          class="under relative inline-block outline-none outline-custom cursor-pointer"
          :to="{ name: 'projects-id', params: { id: handleCalcPrevProject() } }"
          :replace="true"
          >Retour</NuxtLink
        >
        <NuxtLink class="under hidden relative sm:inline-block outline-none outline-custom" :to="{ path: '/' }"
          >Ruddy Morel</NuxtLink
        >
        <NuxtLink
          class="under relative inline-block outline-none outline-custom"
          :to="{ name: 'projects-id', params: { id: handleCalcNextProject() } }"
          :replace="true"
          >Suivant</NuxtLink
        >
      </div>
    </div>
    <div class="flex flex-col lg:flex-row justify-between gap-4 sm:gap-12">
      <div
        v-if="!projects[name]?.images?.length"
        class="relative h-36 lg:w-1/2 sm:h-[50vh] flex items-center justify-center rounded-sm border border-base-content/40 bg-base-content/5"
      >
        <p class="italic opacity-80 text-center px-8">Projet confidentiel<br />Aucune capture ne peut être publiée</p>
      </div>
      <img
        v-else
        class="relative max-h-36 lg:w-1/2 sm:max-h-[50vh] object-cover"
        :src="lgAndSmaller ? projects[name]?.images?.[1] : projects[name]?.images?.[0]"
        :alt="`Aperçu du projet ${projects[name]?.title}`"
      />
      <div>
        <div class="flex flex-col justify-between items-center">
          <div class="flex flex-col gap-6 sm:gap-8">
            <p class="flex flex-wrap max-w-prose">{{ projects[name]?.description }}</p>
            <ul v-if="projects[name]?.details" class="max-w-prose list-disc pl-5 flex flex-col gap-2 text-base">
              <li v-for="d in projects[name]?.details" :key="d">{{ d }}</li>
            </ul>
            <p class="flex flex-wrap max-w-prose italic">{{ projects[name]?.tech }}</p>
            <div class="flex">
              <img
                v-for="(logo, i) in projects[name]?.logo"
                :key="logo"
                :src="logo"
                :alt="projects[name]?.logoNames[i]"
                :title="projects[name]?.logoNames[i]"
                class="h-16 flex hover:scale-110 transition-all ease-in"
              />
            </div>
            <div class="flex flex-row gap-4 pb-24 sm:pb-8">
              <BaseBadgeSlim v-if="projects[name]?.code" :href="projects[name]?.code" target="_blank" rel="noopener"
                >Code</BaseBadgeSlim
              >
              <BaseBadgeSlim v-if="projects[name]?.live" :href="projects[name]?.live" target="_blank" rel="noopener"
                >Voir le site</BaseBadgeSlim
              >
              <p v-if="!projects[name]?.code && !projects[name]?.live" class="italic opacity-80">
                Projet confidentiel : code et application non publics.
              </p>
            </div>
          </div>
          <h2
            class="uppercase absolute text-[44px] sm:text-8xl lg:text-9xl sm:left-1/4 sm:absolute bottom-16 sm:right-64 flex justify-center"
          >
            {{ projects[name]?.title }}
          </h2>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.under-line::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 1px;
  bottom: 0px;
  left: 0;
  background-color: #F5F3E8;
  transition: all 0.3s;
}

.under::before {
  content: '';
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 1px;
  bottom: 0px;
  left: 0;
  background-color: #F5F3E8;
  transform-origin: bottom right;
  transition: transform 0.25s ease-out;
}

.under:hover::before {
  transform: scaleX(1);
  transform-origin: bottom left;
  transition: transform 0.25s ease-out;
}

.badge::before {
  content: '';
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 100%;
  bottom: 0;
  left: 0;
  z-index: -1;
  background-color: #F5F3E8;
  transform-origin: bottom right;
  transition: transform 0.3s ease-out;
}

.badge:hover::before {
  transform: scaleX(1);
  transform-origin: bottom left;
  transition: transform 0.3s ease-out;
}
</style>
