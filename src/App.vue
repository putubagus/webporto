<template>
  <div id="app">
    <Navbar />
    <HomeView />
  </div>
</template>

<script>
import Navbar from "./components/Navbar.vue";
import HomeView from "./pages/HomeView.vue";

export default {
  name: "App",
  components: { Navbar, HomeView },
};
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>

