<template>
  <main class="main-bg">
    <div class="welcome-block">
      <div class="welcome-content">
        <div class="welcome-subtitle-row">
          <span class="welcome-subtitle-icon">
            <img :src="cubeImg" alt="cube" />
          </span>
          <span class="welcome-subtitle-text">Ванильный и технологичный сервер</span>
        </div>
      </div>
      <div class="welcome-img-block">
        <img src="/assets/img.png" alt="exteracraft" class="welcome-img" />
      </div>
      <div class="welcome-buttons">
        <a class="welcome-btn welcome-btn--wiki" href="https://t.me/exteraCraft_bot" target="_blank" rel="noopener">КУПИТЬ ПРОХОДКУ</a>
        <button class="welcome-btn welcome-btn--play">О СЕРВЕРЕ</button>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const cubeImg = `${import.meta.env.BASE_URL}assets/cube.png`
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
.main-bg {
  background: #181818;
  padding-top: 80px;
  padding-bottom: 48px;
  width: 100vw;
  min-height: 100vh;
  font-family: 'Unbounded', sans-serif;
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
.welcome-content {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
  max-width: 100%;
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
  font-family: 'Unbounded', sans-serif;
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
  font-family: 'Unbounded', sans-serif;
}
.welcome-btn--play:hover {
  background: #c41f1f;
}
</style> 