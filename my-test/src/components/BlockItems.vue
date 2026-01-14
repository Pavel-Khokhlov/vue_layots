<script setup>
import Item from "../elements/Item.vue";
defineProps({
  arr: {
    type: Array,
    required: true,
  },
  onItemClick: {
    type: Function,
    default: () => {}
  },
})
</script>

<template>
  <section class="block">
    <div v-for="item in arr" :key="item.id">
      <Item :item="item" :on-item-click="onItemClick" />
    </div>
  </section>
</template>

<style scoped>
.block {
  width: 100%;
  height: 70vh;
  border: 1px solid white;
  border-radius: 10px;
  box-shadow: 2px 2px 5px rgba(0, 0, 255, 0.2);
  padding: min(2em, 2vw);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  grid-template-rows: repeat(auto-fit, min(100px, 12vw));
  gap: 16px;
}
</style>
