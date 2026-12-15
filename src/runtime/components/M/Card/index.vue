<script lang="ts" setup>
import type { IMCard } from '../../../types/MCard';

const slots = ["image", "prepend", "default", "title", "subtitle", "text", "loader", "append", "actions", "item"];
const props = withDefaults(defineProps<IMCard>(), {
    elevation: 1,
    variant: 'elevated',
    tag: 'div',
    density: 'default'
});
</script>

<template>
    <v-card v-bind="props" :class="`v-card-${variant}`">
    <template v-for="name in slots" :key="name">
      <slot v-if="$slots[name]" :name="name" />
    </template>
    <template v-if="$slots.loader" #loader="{ color, isActive }">
      <slot name="loader" :color="color" :is-active="isActive" />
    </template>
  </v-card>
</template>