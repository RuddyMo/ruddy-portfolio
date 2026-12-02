<script setup lang="ts">
import { useStartAnimation } from '../composables/useStartAnimation';
import CursorPointer from '~/components/pointer/CursorPointer.vue';
import TailedCursor from '~/components/TailedCursor.vue';
import { ref } from 'vue';
import ExperienceTimeline from '~/components/main/experienceTimeline/ExperienceTimeline.vue';

const isProjectListHovered = ref(false);

// Données d'expérience
const experience = [
  {
    id: 1,
    date: '2025 - 2026',
    company: 'Hookto',
    title: 'Développeur Nuxt / Ruby on Rails',
    description:
      "Refonte complète du front-end d'une application critique de supervision de serveurs : temps de chargement fortement réduits et adoption par les équipes opérationnelles. Conception d'endpoints REST en Ruby on Rails. Équipe de 5, méthodologie Agile.",
    technologies: ['Nuxt', 'TypeScript', 'Ruby on Rails', 'Git'],
  },
  {
    id: 2,
    date: '2023 - 2025',
    company: 'Dascience',
    title: 'Alternant Développeur Nuxt / Express / Flutter',
    description:
      "Conception d'une application médicale multiplateforme pour la gestion et la maintenance des dispositifs patients par les techniciens, puis développement full-stack d'un portail web centralisant le parc d'équipements et les données patients. Équipe de 3.",
    technologies: ['Nuxt', 'TypeScript', 'Express', 'Flutter', 'Dart', 'Riverpod', 'i18n'],
  },
  {
    id: 3,
    date: '2022 - 2023',
    company: 'Groupe EOS',
    title: 'Alternant Développeur WordPress',
    description: 'Création de sites vitrines et de plateformes e-commerce personnalisées.',
    technologies: ['WordPress', 'Divi', 'jQuery', 'Figma'],
  },
];

const currentYear = new Date().getFullYear();

useStartAnimation();
</script>

<template>
    <div class="!bg-red relative max-w-[1440px] w-full flex flex-col items-center">
    <div 
      class="fixed inset-0 w-full h-full z-20 pointer-events-none"
      :class="{ 'opacity-0': isProjectListHovered }"
    >
      <TailedCursor
        :base-thickness="30"
        :colors="['#58463F']"
        :speed-multiplier="0.5"
        :max-age="500"
        :enable-fade="false"
        :enable-shader-effect="false"
      />
    </div>
    <div class="relative z-30 w-full">
      <TheNavbar />
      <main class="grid grid-cols-12 min-h-screen w-full flex-nowrap pb-12 sm:pb-32 ">
        <MainContainer>
          <MainTitle />
          <MainAbout id="description" />
        </MainContainer>
        <MainTechnologies />
        <section class="col-span-12 py-20 px-6">
          <div class="max-w-5xl mx-auto">
            <BaseTitle class='relative project-title text-center pb-34 opacity-0 z-10 transition text-5xl'>Expérience</BaseTitle>
            <div class="max-w-4xl mx-auto">
              <ExperienceTimeline id="experience"
                class="border-gray-200 dark:border-gray-700 pt-8"
                :list="experience"
              />
            </div>
          </div>
        </section>
        <ProjectList class='pt-16' @mouseenter="isProjectListHovered = true"
          @mouseleave="isProjectListHovered = false" />
      </main>
    </div>
    <footer class="relative flex flex-col justify-center items-center text-center z-10 h-screen">
      <FooterContact />
      <FooterAuthor id="contact">Portfolio de Ruddy Morel © {{ currentYear }}</FooterAuthor>
    </footer>
  </div>
</template>
