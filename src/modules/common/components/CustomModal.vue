<template>
  <dialog id="my_modal_1" class="modal" :open="open">
    <div class="modal-box">
      <div class="border-b border-blue-500">
        <slot name="header" />
      </div>

      <div class="my-5">
        <slot />
      </div>

      <!-- <h3 class="text-lg font-bold">Hello!</h3>
      <p class="py-4">Press ESC key or click the button below to close</p> -->
      <div class="modal-action">
        <slot name="actions" />
        <!-- <form method="dialog">
          <button class="btn">Close</button>
        </form> -->
      </div>
    </div>
  </dialog>
  <div
    class="modal-backdrop fixed top-0 left-0 z-10 bg-black opacity-40 w-screen h-screen"
    v-if="open"
  ></div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    open: boolean;
  }>(),
  {
    open: false,
  },
);
</script>
