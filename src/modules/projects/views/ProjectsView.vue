<template>
  <div class="overflow-x-auto w-full">
    <table class="table">
      <!-- head -->
      <thead>
        <tr>
          <th></th>
          <th>Proyecto</th>
          <th>Tareas</th>
          <th>Avance</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(project, index) in projectsStore.projectsWithCompletions" :key="project.id" class="hover:bg-base-300">
          <th>{{ index }}</th>
          <td>{{ project.name }}</td>
          <td>{{ project.taskCount.length }}</td>
          <td><progress class="progress progress-primary w-56" :value="project.progress" max="100"></progress></td>
        </tr>
      </tbody>
    </table>
  </div>

  <InputModal
    :open="modalOpen"
    @close="modalOpen = false"
    @value="projectsStore.addProject"
    title="Nuevo proyecto"
    sub-title="Dale un nombre único a tu proyecto"
  />

  <CustomModal :open="customModalOpen">
    <template #header>
      <h1 class="text-3xl">Titulo</h1>
    </template>
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur minima saepe autem,
      adipisci fuga aliquid molestias rem quo modi sunt sint suscipit enim dicta quia! Dolorum
      consequuntur inventore maxime. Recusandae?
    </p>
    <template #actions>
      <div class="flex justify-end mt-5 gap-1">
        <button type="button" @click="customModalOpen = false" class="btn">Cerrar</button>
        <button class="btn btn-primary">Aceptar</button>
      </div>
    </template>
  </CustomModal>

  <FabButton @click="modalOpen = true"> <AddCircleIcon /> </FabButton>
  <FabButton @click="customModalOpen = true" position="bottom-left"> <ModalIcon /></FabButton>
</template>

<script setup lang="ts">
import CustomModal from '@/modules/common/components/CustomModal.vue';
import FabButton from '@/modules/common/components/FabButton.vue';
import InputModal from '@/modules/common/components/InputModal.vue';
import AddCircleIcon from '@/modules/common/icons/AddCircleIcon.vue';
import ModalIcon from '@/modules/common/icons/ModalIcon.vue';
import { ref } from 'vue';
import { useProjectsStore } from '../stores/projects.store';

const modalOpen = ref(false);

const customModalOpen = ref(false);

const projectsStore = useProjectsStore();

// const onNewValue = (projectName: string) => {
//   projectsStore.projectList.push({
//     id: '3',
//     name: projectName,
//     tasks: []
//   })
// };
</script>
