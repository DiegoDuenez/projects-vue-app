import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { Project } from '../interfaces/project.interface';
import { useLocalStorage } from '@vueuse/core';
import { v4 } from 'uuid';

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref(useLocalStorage<Project[]>('projects', []));

  const addProject = (name: string) => {
    if (name.length === 0) return;

    projects.value.push({
      id: v4(),
      name: name,
      tasks: [],
    });
  };

  const addTask = (project: Project, name: string) => {
    project.tasks.push({
      id: v4(),
      name: name,
    });
  };

  const toggleTaskCompletion = (project: Project, taskId: string) => {
    const task = project.tasks.find((t) => t.id === taskId);
    if (task) {
      task.completedAt = task.completedAt ? undefined : new Date();
    }
  };

  // const calculateProjectProgress = (project: Project) => {
  //   const totalTasks = project.tasks.length;
  //   if (totalTasks === 0) return 0;

  //   const completedTasks = project.tasks.filter((t) => t.completedAt).length;
  //   return (completedTasks / totalTasks) * 100;
  // };

  return {
    // PROPERTIES
    //projects,

    // GETTERS
    projectList: computed(() => [...projects.value]),
    noProjects: computed(() => {
      return projects.value.length === 0;
    }),

    projectsWithCompletions: computed(() => {
      return projects.value.map((project) => {
        const totalTasks = project.tasks.length;
        const completedTasks = project.tasks.filter((t) => t.completedAt).length;

        const completion = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

        return {
          id: project.id,
          name: project.name,
          taskCount: project.tasks,
          progress: completion,
        };

      });

    }),

    //ACTIONS
    addProject,
    addTask,
    toggleTaskCompletion
  };
});
