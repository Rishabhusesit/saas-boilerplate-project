<script setup lang="ts">
interface Props {
  icon?: string;
  title: string;
  description: string;
  className?: string;
}

const props = withDefaults(defineProps<Props>(), {});
</script>

<template>
  <div
    :class="[
      'flex items-start gap-2 border p-4 mb-2 rounded border-(--vp-c-border)',
      props.className
    ]">
    <span v-if="icon">{{ icon }}</span>

    <div>
      <p class="p-0! m-0! leading-6! font-bold">
        {{ title }}
      </p>

      <p class="p-0! mb-0! mt-2! leading-6! text-sm">{{ description }}</p>
    </div>
  </div>
</template>
