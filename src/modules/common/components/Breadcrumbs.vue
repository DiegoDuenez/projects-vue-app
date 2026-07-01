<template>
  <div class="breadcrumbs text-sm">
    <ul>
      <li><RouterLink to="/projects">Home</RouterLink></li>
      <li><RouterLink to="/projects">{{ name }}</RouterLink></li>
    </ul>
  </div>
</template>

<script setup lang="ts">

defineProps<{
  name: string;
}>();

</script>
