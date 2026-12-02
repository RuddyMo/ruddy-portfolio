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
    title: 'Développeur Front-end',
    description: "Refonte du front-end d'une application de supervision de serveurs.",
    technologies: ['Nuxt', 'TypeScript', 'Ruby on Rails', 'Git'],
  },
  {
    id: 2,
    date: '2024 - 2025',
    company: 'Dascience',
    title: 'Alternant Développeur Front-end',
    description: "Développement de l'application web associée à l'application multiplateforme de gestion de patients.",
    technologies: ['Nuxt', 'TypeScript', 'Tailwind CSS', 'Express', 'i18n', 'Git'],
  },
  {
    id: 3,
    date: '2023 - 2024',
    company: 'Dascience',
    title: 'Alternant Développeur Multiplateforme',
    description:
      "Développement d'une application multiplateforme de gestion de patients, avec génération de rapports PDF à partir des données patient.",
    technologies: ['Dart', 'Flutter', 'Isar', 'Riverpod', 'Slang', 'Figma', 'Git'],
  },
  {
    id: 4,
    date: '2022 - 2023',
    company: 'Groupe EOS',
    title: 'Alternant Développeur Web',
    description: 'Création de sites vitrines et e-commerce, maintenance et optimisation de sites existants.',
    technologies: ['WordPress', 'jQuery', 'Divi', 'Figma'],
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
