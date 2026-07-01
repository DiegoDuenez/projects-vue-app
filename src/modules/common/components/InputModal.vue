<template>
  <dialog id="my_modal_1" class="modal" :open="open">
    <div class="modal-box">
      <h3 class="text-lg font-bold">{{ title }}</h3>
      <p class="py-4">{{ subTitle }}</p>
      <div class="modal-action">
        <form method="dialog" class="w-full" @submit.prevent="submitValue">
          <div class="flex w-full">
            <input
              ref="inputRef"
              type="text"
              placeholder="Nombre del proyecto"
              class="input input-bordered input-primary w-full flex-1"
              v-model="inputValue"
            />
          </div>
          <div class="flex justify-end mt-5 gap-1">
            <button type="button" @click="$emit('close')" class="btn">Cerrar</button>
            <button type="submit" class="btn btn-primary">Aceptar</button>
          </div>
        </form>
      </div>
    </div>
  </dialog>

  <div
    class="modal-backdrop fixed top-0 left-0 z-10 bg-black opacity-40 w-screen h-screen"
    v-if="open"
  ></div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';

const props = defineProps<{
  open: boolean;
  title: string;
  subTitle: string;
}>();

const emits = defineEmits<{
  close: [void];
  value: [text: string];
}>();

watch(() => props.open, async (newOpen) => {
  if (newOpen) {
    // 3. Esperamos a que el DOM se actualice antes de buscar el ref
    await nextTick();
    inputRef.value?.focus();
  }
});

const inputValue = ref('');

const inputRef = ref<HTMLInputElement | null>(null);

const submitValue = () => {
  if (!inputValue.value) {
    inputRef.value?.focus();
    return;
  }

  emits('value', inputValue.value.trim());
  emits('close');

  inputValue.value = '';
};
</script>
