<template>
  <div class="clans-bg">
    <main class="clans-main">
      <h1 class="clans-title">Общины</h1>
      <div class="clans-list">
        <RouterLink
          v-for="clan in clans"
          :key="clan.id"
          :to="`/clan/${clan.id}`"
          style="text-decoration: none; color: inherit;"
        >
          <CommunityCard
            :avatar-url="clan.avatar"
            :username="clan.creator"
            :title="clan.name"
            :description="clan.desc"
            :members="clan.members"
            :hours="0"
            :isRecruiting="clan.isRecruiting"
          />
        </RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup>
import CommunityCard from '../components/CommunityCard.vue'
import { RouterLink } from 'vue-router'

const clans = [
  {
    id: 1,
    name: 'Брагбург',
    avatar: '/assets/flag.png',
    creator: 'Steve',
    desc: 'Крупнейшая община сервера.',
    members: 24,
    isRecruiting: true
  },
  {
    id: 2,
    name: 'Redstone Club',
    avatar: '/assets/flag.png',
    creator: 'Redstoneer',
    desc: 'Любители механизмов и автоматизации.',
    members: 12
  },
  {
    id: 3,
    name: 'Котики',
    avatar: '/assets/flag.png',
    creator: 'CatQueen',
    desc: 'Милые, но опасные.',
    members: 7
  }
]
</script>

<style scoped>
.clans-bg {
  min-height: 100vh;
  background: #181818;
  font-family: 'Roboto', Arial, sans-serif;
}
.clans-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 16px 0 16px;
  margin-top: 80px;
}
.clans-title {
  color: #fff;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 32px;
  border-bottom: 3px solid #2196f3;
  padding-bottom: 8px;
  letter-spacing: 1px;
}
.clans-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px 48px;
  margin-top: 32px;
  align-items: stretch;
  justify-content: center;
  grid-auto-rows: 1fr;
}
.clan-card {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  background: #232323;
  border-radius: 18px;
  box-shadow: 0 4px 24px 0 rgba(0,0,0,0.10);
  padding: 18px 18px;
  gap: 18px;
  min-width: 0;
  width: 100%;
  flex: 1 1 0;
}
.clan-avatar-wrap {
  display: flex;
  align-items: stretch;
  justify-content: flex-start;
  height: 162px;
  min-width: 80px;
  max-width: 80px;
}
.clan-avatar {
  width: 80px;
  height: 162px;
  border-radius: 14px;
  object-fit: cover;
  background: #444;
  display: block;
}
.clan-info {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 2px;
  color: #fff;
  min-width: 0;
  width: 100%;
}
.clan-label {
  font-size: 13px;
  color: #b0b0b0;
  font-weight: 400;
  margin-bottom: 0px;
  margin-top: 4px;
}
.clan-value {
  font-size: 16px;
  color: #fff;
  font-weight: 500;
  margin-bottom: 0px;
  margin-top: 0px;
}
.clan-name {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 2px;
}
.clan-creator {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  color: #b0b0b0;
  margin-bottom: 2px;
}
.clan-creator-icon {
  width: 16px;
  height: 16px;
  background: #b0b0b0;
  border-radius: 4px;
  display: inline-block;
}
.clan-desc {
  font-size: 15px;
  color: #d9d9d9;
}
.clan-members {
  font-size: 15px;
  color: #b0b0b0;
  margin-top: 2px;
}
@media (max-width: 1200px) {
  .clans-list {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 900px) {
  .clans-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .clans-list {
    grid-template-columns: 1fr;
  }
  .clan-card {
    padding: 14px 8px;
    gap: 10px;
    max-width: 100%;
    height: auto;
  }
  .clan-avatar-wrap, .clan-avatar {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    margin-right: 10px;
  }
}
</style> 