<template>
  <div class="clan-details-bg">
    <div class="clan-details-main">
      <div class="clan-header-card">
        <img class="clan-logo" src="/assets/flag.png" alt="logo" />
        <div class="clan-header-content">
          <div class="clan-breadcrumbs">
            <RouterLink to="/clans" class="breadcrumb-link">Общины</RouterLink>
            <span class="arrow">›</span>
            <span class="clan-name">Фанатки DeScreen</span>
          </div>
          <h1 class="clan-title">Фанатки DeScreen</h1>
          <div class="clan-desc">За дружбу и войну, за пиво и отчизну стремимся ввысь всегда!!!</div>
          <div class="clan-meta">
            <span>78 участников</span>
          </div>
        </div>
        <div class="clan-links">
          <div class="links-title">Ссылки</div>
          <a href="#" class="clan-link">Баннер</a>
          <a href="#" class="clan-link">Discord сервер</a>
        </div>
      </div>
      <div class="clan-details-body">
        <div class="clan-details-content">
          <div class="clan-description-block">
            <h2 class="clan-section-title">Теллурская Федерация</h2>
            <div class="clan-section-text">
              Большое развитое социалистическое государство, делающая упор на военную промышленность и ценность людских ресурсов и свободу. ...
            </div>
            <div class="clan-gallery-block">
              <div class="gallery-title">Галерея</div>
              <div class="gallery-list">
                <img class="gallery-img" src="/assets/flag.png" alt="gallery1" />
                <img class="gallery-img" src="/assets/flag.png" alt="gallery2" />
                <img class="gallery-img" src="/assets/flag.png" alt="gallery3" />
              </div>
            </div>
          </div>
          <div class="clan-members-block">
            <div class="members-title">Участники <span class="members-count">78</span></div>
            <ul class="members-list">
              <li v-for="member in members" :key="member.name" class="member-item">
                <div class="member-avatar-wrap">
                  <img :src="member.avatar" class="member-avatar" />
                  <span v-if="member.role === 'owner'" class="crown crown-owner">
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 9L9.5 17L13 13L16.5 17L22 9L19.5 21H6.5L4 9Z" fill="#FFD600" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <span v-else-if="member.role === 'admin'" class="crown crown-admin">
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 9L9.5 17L13 13L16.5 17L22 9L19.5 21H6.5L4 9Z" fill="#FFD600" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
                    </svg>
                  </span>
                </div>
                <span class="member-name">{{ member.name }}</span>
              </li>
            </ul>
            <div class="clan-quote-block">
              <div class="quote-title">Цитата дня</div>
              <div class="quote-text">“Вместе мы — сила! За пиво, за дружбу, за Теллур!”</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const members = [
  { name: '_DanGamer', avatar: '/assets/flag.png', role: 'owner' },
  { name: '_BucketTed_', avatar: '/assets/flag.png', role: 'admin' },
  { name: '_mixailchert_', avatar: '/assets/flag.png', role: 'admin' },
  { name: 'DeScreen', avatar: '/assets/flag.png', role: 'member' },
  { name: 'MrDayzont', avatar: '/assets/flag.png', role: 'member' },
]
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.clan-details-bg {
  min-height: 100vh;
  background: #181818;
  color: #fff;
  font-family: 'Inter', Arial, sans-serif;
  padding: 0;
}
.clan-details-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 130px 16px 0 16px;
}

.clan-header-card {
  display: flex;
  align-items: flex-start;
  gap: 32px;
  background: rgba(35, 39, 42, 0.95);
  border-radius: 24px;
  box-shadow: 0 8px 32px 0 rgba(0,0,0,0.18);
  padding: 36px 40px 36px 36px;
  margin-bottom: 80px;
  position: relative;
}
.clan-logo {
  width: 120px;
  height: 220px;
  border-radius: 20px;
  object-fit: cover;
  background: #23272a;
  box-shadow: 0 4px 24px 0 rgba(0,0,0,0.18);
}
.clan-header-content {
  flex: 1;
  min-width: 0;
}
.clan-breadcrumbs {
  color: #b0b0b0;
  font-size: 15px;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}
.arrow {
  margin: 0 6px;
}
.breadcrumb-link {
  color: #b0b0b0;
  text-decoration: none;
  transition: color 0.18s;
  font-weight: 500;
}
.breadcrumb-link:hover {
  color: #4fc3f7;
  text-decoration: underline;
}
.clan-title {
  font-size: 2.3rem;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}
.clan-desc {
  color: #b9bbbe;
  font-size: 1.15rem;
  margin-bottom: 16px;
  font-weight: 400;
}
.clan-meta {
  color: #fff;
  font-size: 1.08rem;
  margin-bottom: 0;
  font-weight: 600;
}
.clan-meta span {
  margin-right: 16px;
}
.clan-links {
  min-width: 160px;
  margin-left: 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.links-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 8px;
}
.clan-link {
  display: block;
  color: #4fc3f7;
  margin-bottom: 2px;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}
.clan-link:hover {
  color: #2196f3;
  text-decoration: underline;
}

.clan-details-body {
  margin-top: 0;
}
.clan-details-content {
  display: flex;
  gap: 48px;
  margin-bottom: 32px;
  background: rgba(35, 39, 42, 0.92);
  border-radius: 20px;
  box-shadow: 0 4px 24px 0 rgba(0,0,0,0.12);
  padding: 40px 36px;
}
.clan-description-block {
  flex: 2;
}
.clan-section-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  letter-spacing: 0.2px;
}
.clan-section-text {
  color: #fff;
  font-size: 1.13rem;
  line-height: 1.6;
  font-weight: 400;
}
.clan-members-block {
  flex: 1;
  min-width: 220px;
  margin-left: 24px;
}
.members-title {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.members-count {
  background: #23272a;
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 0.95rem;
  margin-left: 6px;
  font-weight: 600;
}
.members-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.member-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  font-size: 1.08rem;
  font-weight: 500;
  transition: background 0.18s;
  border-radius: 10px;
  padding: 4px 8px;
}
.member-item:hover {
  background: rgba(79,195,247,0.08);
}
.member-avatar-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.member-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #23272a;
  box-shadow: 0 2px 8px 0 rgba(0,0,0,0.18);
  background: #23272a;
}
.crown {
  display: inline-block;
  vertical-align: middle;
  margin-left: 0;
  margin-right: 6px;
  z-index: 2;
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
}
.crown-owner svg {
  filter: drop-shadow(0 0 6px #FFD600);
}
.crown-admin svg {
  opacity: 0.7;
  filter: drop-shadow(0 0 3px #FFD600);
}
.member-name {
  margin-left: 2px;
}
.clan-gallery-block {
  margin-top: 36px;
}
.gallery-title {
  font-size: 1.08rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #4fc3f7;
  letter-spacing: 0.5px;
}
.gallery-list {
  display: flex;
  gap: 18px;
}
.gallery-img {
  width: 150px;
  height: 150px;
  border-radius: 22px;
  object-fit: cover;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.18);
  background: #23272a;
  transition: transform 0.18s, box-shadow 0.18s;
  cursor: pointer;
}
.gallery-img:hover {
  transform: scale(1.07) rotate(-2deg);
  box-shadow: 0 6px 24px 0 rgba(79,195,247,0.18);
}
.clan-quote-block {
  margin-top: 36px;
  background: rgba(79,195,247,0.10);
  border-radius: 14px;
  padding: 18px 18px 14px 18px;
  box-shadow: 0 2px 12px 0 rgba(79,195,247,0.10);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 260px;
}
.quote-title {
  font-size: 1.02rem;
  font-weight: 700;
  color: #4fc3f7;
  margin-bottom: 8px;
}
.quote-text {
  font-size: 1.08rem;
  color: #fff;
  font-style: italic;
  line-height: 1.4;
}

@media (max-width: 900px) {
  .clan-header-card, .clan-details-content {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px 12px;
    gap: 24px;
  }
  .clan-logo {
    width: 100px;
    height: 100px;
    border-radius: 16px;
  }
  .clan-details-main {
    padding-top: 60px;
  }
}
@media (max-width: 600px) {
  .clan-header-card, .clan-details-content {
    padding: 12px 2px;
    gap: 12px;
  }
  .clan-logo {
    width: 70px;
    height: 70px;
    border-radius: 12px;
  }
  .clan-details-main {
    padding-top: 32px;
  }
}
</style> 