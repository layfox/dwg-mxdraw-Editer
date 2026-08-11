<template>
  <div>
    <IvCadViewer></IvCadViewer>
  </div>
</template>

<script lang="ts">
import "/public/css/iconfont.css";
import { Component, Vue } from "vue-property-decorator";
import IvCadViewer from "./components/IvCadViewer.vue";
@Component({
  components: {
    IvCadViewer,
  },
})
export default class App extends Vue {}
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

#app {
  width: 100%;
  height: 100%;
}
</style>
