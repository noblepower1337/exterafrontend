<script setup lang="ts">
import Header from './components/Header.vue'
import Lantern from './components/Lantern.vue'

const cubeImg = `${import.meta.env.BASE_URL}assets/cube.png`
</script>

<template>
  <Header />
  <router-view />
</template>

<style>
@font-face {
  font-family: 'Minecraft Rus';
  src: url('/fonts/MinecraftRus.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}
body, html {
  background: #181818;
  overflow-x: hidden;
}
.main-bg {
  background: transparent;
  padding-top: 120px;
  padding-bottom: 48px;
  width: 100vw;
  min-height: 100vh;
}
.welcome-block {
  position: relative;
  background: #232323;
  border-radius: 40px;
  margin: 48px auto;
  width: calc(100vw - 250px);
  max-width: 1800px;
  min-height: 750px;
  box-sizing: border-box;
  overflow: visible;
}
.lantern-absolute {
  position: absolute;
  top: -40px;
  right: 32px;
  z-index: 10;
}
.welcome-content {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
  max-width: 100%;
}
.welcome-row {
  display: flex;
  align-items: center;
  gap: 32px;
}
.welcome-icon {
  width: 72px;
  height: 72px;
  background: #E83030;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.welcome-icon img {
  width: 48px;
  height: 48px;
  display: block;
}
.welcome-title {
  font-size: 2.8rem;
  color: #fff;
  font-weight: 400;
  line-height: 1.18;
  display: flex;
  align-items: center;
  margin-top: 56px;
  padding-left: 32px;
  text-align: left;
}
.welcome-title-accent {
  color: #E83030;
  font-weight: 400;
}
.welcome-title-cube {
  display: inline-block;
  vertical-align: middle;
  margin: 0 4px 0 8px;
}
.welcome-cube-inline {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  vertical-align: middle;
}
.welcome-title-main {
  font-family: Roboto, Arial, sans-serif;
}
.welcome-subtitle-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  margin-left: 32px;
  font-size: 2.4rem;
  font-weight: 400;
  color: #fff;
  width: 100%;
  max-width: 100%;
}
.welcome-subtitle-icon {
  width: 56px;
  height: 56px;
  background: #E83030;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.18);
}
.welcome-subtitle-icon img {
  width: 36px;
  height: 36px;
  display: block;
}
.welcome-subtitle-text {
  font-size: 2.2rem;
  font-weight: 400;
  color: #fff;
  font-family: inherit;
  text-align: left;
  flex: 1 1 auto;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.welcome-img-block {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 32px;
  margin-bottom: 32px;
  margin-left: 32px;
}
.welcome-img {
  max-width: 520px;
  width: 100%;
  border-radius: 0;
  box-shadow: none;
  background: none;
}
@media (max-width: 900px) {
  .welcome-block {
    margin: 16px;
    padding: 16px;
    max-width: 100vw;
  }
  .welcome-title {
    font-size: 1.5rem;
  }
  .welcome-icon {
    width: 40px;
    height: 40px;
  }
  .welcome-icon img {
    width: 24px;
    height: 24px;
  }
  .welcome-content {
    flex-direction: column;
    align-items: flex-start;
  }
  .lantern-absolute {
    top: -60px;
    right: 8px;
  }
  .welcome-subtitle-row {
    font-size: 1.1rem;
    margin-left: 8px;
    padding: 6px 12px 6px 6px;
  }
  .welcome-subtitle-icon {
    width: 28px;
    height: 28px;
    border-radius: 6px;
  }
  .welcome-subtitle-icon img {
    width: 18px;
    height: 18px;
  }
  .welcome-subtitle-text {
    font-size: 1rem;
  }
  .welcome-img {
    max-width: 98vw;
    border-radius: 0;
  }
  .welcome-img-block {
    margin-top: 16px;
    margin-bottom: 16px;
    margin-left: 0;
  }
}
.welcome-buttons {
  display: flex;
  gap: 24px;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 48px;
}
.welcome-btn {
  display: inline-block;
  text-align: center;
  text-decoration: none;
  padding: 16px 40px;
  font-size: 1.3rem;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.welcome-btn--wiki {
  background: #fff;
  color: #232323;
}
.welcome-btn--wiki:hover {
  background: #f2f2f2;
}
.welcome-btn--play {
  background: #E83030;
  color: #fff;
}
.welcome-btn--play:hover {
  background: #c41f1f;
}
</style>
