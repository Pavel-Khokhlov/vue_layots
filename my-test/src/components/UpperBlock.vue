<script setup>
import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();

// Получение состояния
const rightSelected = computed(() => store.state.rightSelected);
const leftItems = computed(() => store.state.leftItems);
</script>

<template>
  <section class="wrapper">
    <div class="area">
      <div v-if="leftItems.length > 0" class="area__left">
        <p v-for="item in leftItems" :key="item.id" class="area__left_text">
          {{ item.name }}
        </p>
      </div>
      <p v-else>n/a</p>
    </div>
    <div class="area">
      <p>{{ rightSelected?.name || "n/a" }}</p>
    </div>
  </section>
</template>

<style scope>
.wrapper {
  width: 100%;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
}
.area {
  width: min(300px, 40vw);
  height: min(200px, 20vw);
  border-radius: 10px;
  border: 1px solid white;
  padding: min(2em, 2vw);
  display: flex;
  place-items: center;
  justify-content: center;
}

.area + .right {
  display: flex;
  place-items: center;
  justify-content: center;
}

.area__left {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.area__left_text {
  text-align: center;
}
</style>
