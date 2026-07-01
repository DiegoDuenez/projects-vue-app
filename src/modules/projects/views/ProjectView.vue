<template>
  <div class="w-full">
    <div class="m-2">
      <Breadcrumbs :name="project.name" />
    </div>

    <div class="m-2">
      <div class="overflow-x-auto">
        <table class="table">
          <!-- head -->
          <thead>
            <tr>
              <th class="w-14">Completada</th>
              <th>Tarea</th>
              <th>Completada en</th>
            </tr>
          </thead>
          <tbody>
            <tr class="hover" v-for="task in project?.tasks" :key="task.id">
              <th>
                <label>
                  <input type="checkbox" :checked="!!task.completedAt" class="checkbox checkbox-primary" @change="toggleTaskCompletion(task.id)" />
                </label>
              </th>
              <td>{{ task.name }}</td>
              <td>{{ task.completedAt ?? '' }}</td>
              <td></td>
            </tr>
            <tr class="hover">
              <th>
              </th>
              <td>
                <input
                  type="text"
                  class="input w-full opacity-60 transition-all hover:opacity-100 focus:opacity-100"
                  placeholder="Nueva tarea"
                  v-model="newTask"
                  @keyup.enter="handleTask"
                />
              </td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Breadcrumbs from '@/modules/common/components/Breadcrumbs.vue';
import { useProjectsStore } from '../stores/projects.store';
import { ref, watch } from 'vue';
import type { Project } from '../interfaces/project.interface';
import { useRouter } from 'vue-router';

const router = useRouter();

const props = defineProps<{
  id: string;
}>();

const projectsStore = useProjectsStore();

const project = ref<Project>();

const newTask = ref('');

watch(
  () => props.id,
  () => {
    project.value = projectsStore.projectList.find((p) => p.id === props.id);
    if (!project.value) {
      router.replace('/projects');
    }
  },
  {
    immediate: true,
  },
);

const toggleTaskCompletion = (taskId: string) => {
  if (!project.value) return;
  projectsStore.toggleTaskCompletion(project.value, taskId);
};

const handleTask = () => {
  if (!project.value) return;
  if (newTask.value.trim().length === 0) return;
  projectsStore.addTask(project.value, newTask.value);
  newTask.value = '';
};
</script>
