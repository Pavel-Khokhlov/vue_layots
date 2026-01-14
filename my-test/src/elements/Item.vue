<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
  onItemClick: {
    type: Function,
    default: () => {},
  },
});
</script>

<template>
  <button class="item" @click="onItemClick(item)">{{ item.name }}</button>
</template>

<style scoped>
.item {
  width: 100%;
  height: 100%;
  border: 1px solid white;
  cursor: pointer;
}
</style>
