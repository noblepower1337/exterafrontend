<template>
  <div class="lantern-wrap" @click="toggleTheme">
    <div class="lantern-glow" :class="{ 'lantern-glow--off': isLight }" :style="glowStyle"></div>
    <img :src="chain2" class="lantern-chain chain2" alt="chain2" />
    <img :src="chain1" class="lantern-chain chain1" alt="chain1" />
    <img :src="lanternImg" class="lantern-img" alt="lantern" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue'

const base = import.meta.env.BASE_URL
const isLight = ref(false)
const lanternImg = computed(() => isLight.value ? `${base}assets/lantern.png` : `${base}assets/lantern.png`)
const chain1 = `${base}assets/chain1.png`
const chain2 = `${base}assets/chain2.png`

function toggleTheme() {
  isLight.value = !isLight.value
}

const glowBase = 'radial-gradient(circle, rgba(255,220,120,0.7) 0%, rgba(255,180,60,0.3) 60%, rgba(255,180,60,0.05) 100%)';
const glowStyle = ref({
  opacity: 0.15,
  filter: 'blur(60px)',
  background: glowBase,
  transition: 'opacity 0.5s, filter 0.5s, background 0.5s',
});

let pulseInterval: number | undefined;

function setGlow() {
  if (isLight.value) {
    glowStyle.value.opacity = 0.15
    glowStyle.value.filter = 'blur(60px)'
    if (pulseInterval) clearInterval(pulseInterval)
  } else {
    glowStyle.value.opacity = 0.7
    glowStyle.value.filter = 'blur(120px)'
    if (pulseInterval) clearInterval(pulseInterval)
    pulseInterval = setInterval(() => {
      const base = 0.7
      const delta = Math.random() * 0.15
      glowStyle.value.opacity = base + delta
    }, 400)
  }
}

setGlow();

watchEffect(() => {
  setGlow();
});
</script>

<style scoped>
.lantern-wrap {
  position: relative;
  width: 320px;
  height: 638px;
  margin: 0 auto;
  cursor: pointer;
  user-select: none;
}
.lantern-chain {
  position: absolute;
  left: 0;
  width: 320px;
  height: 320px;
  z-index: 1;
}
.chain2 {
  top: 0;
}
.chain1 {
  top: 183px;
}
.lantern-img {
  position: absolute;
  left: 0;
  top: 309px;
  width: 320px;
  height: 320px;
  z-index: 2;
}
.lantern-glow {
  position: absolute;
  left: 24px;
  top: 367px;
  width: 271px;
  height: 271px;
  background: radial-gradient(circle, rgba(255,220,120,0.7) 0%, rgba(255,180,60,0.3) 60%, rgba(255,180,60,0.05) 100%);
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.8;
  z-index: 0;
  pointer-events: none;
  transition: opacity 0.5s, filter 0.5s, background 0.5s;
}
.lantern-glow--off {
  opacity: 0.15 !important;
  filter: blur(60px) !important;
}
</style> 