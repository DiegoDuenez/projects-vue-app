<template>
  <aside class="bg-base-200 w-72 min-h-screen">
    <h2 class="text-lg font-bol mx-4">Proyectos</h2>
    <p class="text-sm text-gray-500 mx-4" v-if="projectsStore.noProjects">No hay proyectos</p>
    <ul v-else class="menu w-full">
      <li v-for="project in projectsStore.projectList" :key="project.id">
        <template v-if="project.tasks.length > 0">
          <details open>
            <summary> <RouterLink :to="`/projects/${project.id}`">{{ project.name }}</RouterLink></summary>
            <ul>
              <li v-for="task in project.tasks" :key="task.id">
                <RouterLink :to="`/projects/${project.id}`">{{ task.name }}</RouterLink>
              </li>
            </ul>
          </details>
        </template>
        <template v-else>
          <li><RouterLink :to="`/projects/${project.id}`">{{ project.name }}</RouterLink></li>
        </template>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { useProjectsStore } from '../stores/projects.store';

const projectsStore = useProjectsStore();
</script>
