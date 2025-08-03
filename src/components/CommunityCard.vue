<template>
  <div class="community-card" :class="{ recruiting: isRecruiting }">
    <div v-if="isRecruiting" class="recruiting-banner">
      <span class="recruiting-dot"></span>
      ИДЕТ НАБОР
    </div>
    <div v-else class="recruiting-banner placeholder"></div>
    <div class="card-content">
      <div class="card-header">
        <span class="username">{{ username }}</span>
      </div>
      <h2 class="community-title">{{ title }}</h2>
      <p class="community-desc">{{ description }}</p>
      <ul class="community-info">
        <li>• {{ members }} участника</li>
        <li>• {{ hours }} часов наиграно за неделю</li>
      </ul>
    </div>
    <div class="logo-wrap">
      <img class="community-logo" src="/assets/flag.png" alt="community logo" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  avatarUrl: { type: String, default: 'https://via.placeholder.com/40' },
  username: { type: String, default: 'akira439' },
  title: { type: String, default: 'Фредфорд' },
  description: { type: String, default: 'пуп' },
  members: { type: Number, default: 4 },
  hours: { type: Number, default: 0 },
  isRecruiting: { type: Boolean, default: false }
})
</script>

<style scoped>
.community-card {
  background: #23272a;
  color: #fff;
  border-radius: 12px;
  padding: 24px;
  padding-top: 46px;
  width: 350px;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 0;
  overflow: hidden;
  box-sizing: border-box;
  border: 1.5px solid transparent;
  transition: border 0.18s;
}
.community-card.recruiting {
  border: 1.5px solid #19d66b;
}
.recruiting-banner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 38px;
  background: #19d66b;
  color: #fff;
  font-weight: 700;
  font-size: 1.08rem;
  border-radius: 12px 12px 0 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 18px;
  z-index: 3;
  letter-spacing: 0.5px;
}
.recruiting-banner.placeholder {
  background: transparent;
  color: transparent;
  pointer-events: none;
  user-select: none;
  z-index: 1;
}
.recruiting-dot {
  width: 10px;
  height: 10px;
  background: #fff;
  border-radius: 50%;
  display: inline-block;
}
.card-content {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  z-index: 2;
}
.logo-wrap {
  width: 90px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-start;
  height: 100%;
}
.community-logo {
  width: 90px;
  height: 160px;
  border-radius: 10px;
  object-fit: cover;
  margin-top: 0;
  z-index: 1;
  position: static;
}
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 2;
}
.username {
  font-weight: bold;
  font-size: 1rem;
}
.community-title {
  margin: 8px 0 0 0;
  font-size: 1.3rem;
  font-weight: bold;
  z-index: 2;
}
.community-desc {
  margin: 0 0 8px 0;
  color: #b9bbbe;
  z-index: 2;
}
.community-info {
  list-style: none;
  padding: 0;
  margin: 0 0 8px 0;
  z-index: 2;
}
.community-info li {
  margin-bottom: 4px;
}
</style> 