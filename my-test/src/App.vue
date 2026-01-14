<script setup>
import { useStore } from "vuex";
import HelloWorld from "@/components/HelloWorld.vue";
import UpperBlock from "@/components/UpperBlock.vue";
import BlockItems from "@/components/BlockItems.vue";

import leftArr from "./data/left.js";
import rightArr from "./data/right.js";

// Vuex Store
const store = useStore();

const handleRightClick = (item) => {
  store.commit("SET_RIGHT_SELECTED", item);
};
const handleLeftClick = (item) => {
  store.commit("SET_LEFT_ITEMS", item);
};
</script>

<template>
  <div>
    <header>
      <img alt="Vue logo" class="logo" src="./assets/logo.svg" />

      <div class="wrapper">
        <HelloWorld msg="Pavel Khokhlov" />
      </div>
    </header>

    <main>
      <UpperBlock />
      <div class="pages">
        <BlockItems :arr="leftArr" :on-item-click="handleLeftClick" />
        <BlockItems :arr="rightArr" :on-item-click="handleRightClick" />
      </div>
    </main>
  </div>
</template>

<style scoped>
header {
  display: flex;
  line-height: 1.5;
  justify-content: start;
  align-items: center;
  margin: min(30px, 5vw) 0;
}

.logo {
  width: min(105px, 15vw);
  height: min(90px, 12vw);
  margin-right: min(30px, 5vw);
}

.pages {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: min(20px, 3vw);
}

@media (min-width: 1024px) {
  header {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-right: calc(var(--section-gap) / 2);
  }
}
</style>
