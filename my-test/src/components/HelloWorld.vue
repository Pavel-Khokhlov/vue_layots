<script setup>
defineProps({
  msg: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="greetings">
    <h1 class="green">{{ msg }}</h1>
    <h3>
      Created with
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: min(30px, 9vw);
  position: relative;
  line-height: 1.1;
}

h3 {
  font-size: min(18px, 3vw);
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 700px) {
  h1 {
    font-size: 60px;
  }
  .greetings h1,
  .greetings h3 {
    text-align: left;

  }
}
</style>
