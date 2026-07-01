import ProjectsLayout from '@/modules/projects/layouts/ProjectsLayout.vue'
import ProjectsView from '@/modules/projects/views/ProjectsView.vue'
import ProjectView from '@/modules/projects/views/ProjectView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ProjectsLayout,
      children: [
        {
          path: 'projects',
          name: 'projects',
          component: ProjectsView
        },
        {
          path: 'projects/:id',
          props: true,
          name: 'project',
          component: ProjectView
        }
      ]
    }
  ],
})

export default router
