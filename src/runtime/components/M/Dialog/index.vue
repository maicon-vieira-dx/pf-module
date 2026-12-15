<script lang="ts" setup>
import type { IMDialog } from "../../../types/MDialog";
import MButton from "../Button/index.vue";
import MCard from "../Card/index.vue";
import { computed, useAttrs } from "vue";

const slots = ["default", "append", "title", "text", "actions"];
const props = withDefaults(defineProps<IMDialog>(), {
  closeOnBack: true,
  location: "top",
  locationStrategy: "static",
  openOnClick: true,
  origin: "center center",
  retainFocus: true,
  scrim: true,
  scrollStrategy: "block",
  zIndex: 2400
})

const allAttrs = useAttrs();
const buttonAttrs = computed(() => {
  const attrs: Record<string, any> = {};
  for (const key in allAttrs) {
    if (key.startsWith('button')) {
      const cleanKey = key.replace('button:', '').toLowerCase();
      attrs[cleanKey] = allAttrs[key];
    }
  }
  return attrs;
});
</script>

<template>
    <v-dialog v-bind="props">
        <template #activator="{ props: activatorProps }">
            <slot v-if="$slots.activator" name="activator" :props="activatorProps" />
            <MButton v-else v-bind="{ ...buttonAttrs, ...activatorProps }" />
        </template>
        <template #default="{ isActive }">
            <MCard v-bind="$attrs">
                <template v-for="name in slots" :key="name" #[name]>
                    <slot v-if="$slots[name]" :name="name" v-bind="{ isActive }" />
                </template>
            </MCard>
        </template>
    </v-dialog>
</template>