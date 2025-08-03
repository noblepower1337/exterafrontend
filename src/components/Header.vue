<template>
  <header class="header" :class="{ 'header--hidden': isHidden }">
    <div class="header__logo">
      <img :src="cube" alt="cube" class="header__cube" />
      <span class="header__title">ExteraCraft</span>
    </div>
    <div class="header__center">
      <nav class="header__nav">
        <a href="/" class="header__nav-link" :class="{ 'header__nav-link--active': route.path === '/' }">Главная</a>
        <a href="https://exteracraft.github.io/wiki/" class="header__nav-link" target="_blank" rel="noopener">Вики</a>
        <a href="/bank" class="header__nav-link" :class="{ 'header__nav-link--active': route.path === '/bank' }">Банк</a>
        <a href="/clans" class="header__nav-link" :class="{ 'header__nav-link--active': route.path === '/clans' }">Общины</a>
        <a href="/profile" class="header__nav-link" :class="{ 'header__nav-link--active': route.path === '/profile' }">Профиль</a>
      </nav>
      <transition name="lantern-fade">
        <Lantern v-if="route.path === '/'" class="header__lantern" />
      </transition>
    </div>
    <button class="header__auth-btn">
      <span>Авторизоваться</span>
    </button>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Lantern from './Lantern.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const base = import.meta.env.BASE_URL
const cube = `${base}assets/cube.png`
const chain1 = `${base}assets/chain1.png`
const door = `${base}assets/door.png`

const isHidden = ref(false)
let lastScroll = window.scrollY

function onScroll() {
  const current = window.scrollY
  if (current > lastScroll && current > 60) {
    isHidden.value = true
  } else {
    isHidden.value = false
  }
  lastScroll = current
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.header {
  width: 100vw;
  height: 60px;
  background: rgba(0,0,0,0.25);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 32px;
  padding-right: 48px;
  box-sizing: border-box;
  border-radius: 0 0 5px 5px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  transition: transform 0.35s cubic-bezier(.4,1,.4,1), opacity 0.35s cubic-bezier(.4,1,.4,1);
}
.header--hidden {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}
.header__logo {
  display: flex;
  align-items: center;
  gap: 12px;
}
.header__cube {
  width: 40px;
  height: 40px;
  border-radius: 10px;
}
.header__title {
  color: #E83030;
  font-size: 24px;
  font-weight: 400;
}
.header__center {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  height: 100%;
  display: flex;
  align-items: center;
  gap: 32px;
}
.header__nav {
  display: flex;
  align-items: center;
  gap: 32px;
}
.header__nav-link {
  color: #fff;
  font-size: 24px;
  text-decoration: none;
  padding-bottom: 2px;
  border-bottom: 2px solid transparent;
  transition: border 0.2s, color 0.2s;
  position: relative;
}
.header__nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -10px;
  height: 12px;
  background: #E83030;
  border-radius: 8px 8px 16px 16px;
  opacity: 0.13;
  z-index: 1;
  pointer-events: none;
  transition: opacity 0.2s;
}
.header__nav-link--active {
  color: #E83030;
  border-bottom: 2px solid #E83030;
  position: relative;
}
.header__nav-link--active::after {
  opacity: 0.95;
}
.header__lantern {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 32px;
}
.header__auth-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(232, 48, 48, 0.8);
  color: #fff;
  font-size: 24px;
  border: none;
  border-radius: 5px;
  padding: 0 24px;
  height: 40px;
  cursor: pointer;
  transition: background 0.2s;
  margin-left: 0;
  margin-right: 32px;
  font-family: 'Unbounded', sans-serif;
}
.header__auth-btn:hover {
  background: #E83030;
}
.lantern-fade-enter-active, .lantern-fade-leave-active {
  transition: opacity 0.5s;
}
.lantern-fade-enter-from, .lantern-fade-leave-to {
  opacity: 0;
}
.lantern-fade-enter-to, .lantern-fade-leave-from {
  opacity: 1;
}
</style> 