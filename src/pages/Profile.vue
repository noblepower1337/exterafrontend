<template>
  <div class="profile-bg">
    <main class="profile-main">
      <section class="profile-header">
        <div class="profile-avatar-section">
          <div class="profile-avatar-container">
            <img :src="userProfile.avatar" :alt="userProfile.username" class="profile-avatar" />
            <div class="profile-status" :class="userProfile.status">
              <div class="profile-status-dot"></div>
            </div>
          </div>
          <div class="profile-info">
            <h1 class="profile-username">{{ userProfile.username }}</h1>
            <div class="profile-rank admin">{{ userProfile.rankName }}</div>
            <div class="profile-level">
              <span class="profile-level-text">Уровень {{ userProfile.level }}</span>
              <div class="profile-level-bar">
                <div class="profile-level-progress" :style="{ width: userProfile.levelProgress + '%' }"></div>
              </div>
              <span class="profile-level-exp">{{ userProfile.currentExp }} / {{ userProfile.nextLevelExp }} XP</span>
            </div>
          </div>
        </div>
        <div class="profile-actions">
          <button class="profile-btn profile-btn--edit">Редактировать</button>
          <button class="profile-btn profile-btn--settings">Настройки</button>
        </div>
      </section>

      <section class="profile-section">
        <div class="profile-section-header">
          <h2 class="profile-section-title">Основная информация</h2>
        </div>
        <div class="profile-info-grid">
          <div class="profile-info-card">
            <div class="profile-info-label">Дата регистрации</div>
            <div class="profile-info-value">{{ userProfile.registrationDate }}</div>
          </div>
          <div class="profile-info-card">
            <div class="profile-info-label">Последний вход</div>
            <div class="profile-info-value">{{ userProfile.lastLogin }}</div>
          </div>
          <div class="profile-info-card">
            <div class="profile-info-label">Время в игре</div>
            <div class="profile-info-value">{{ userProfile.playTime }}</div>
          </div>
        </div>
      </section>

      <section class="profile-section">
        <div class="profile-section-header">
          <h2 class="profile-section-title">Статистика</h2>
        </div>
        <div class="profile-stats-grid">
          <div class="profile-stat-card">
            <div class="profile-stat-icon">⚔️</div>
            <div class="profile-stat-content">
              <div class="profile-stat-value">{{ userProfile.stats.kills }}</div>
              <div class="profile-stat-label">Убийств</div>
            </div>
          </div>
          <div class="profile-stat-card">
            <div class="profile-stat-icon">💀</div>
            <div class="profile-stat-content">
              <div class="profile-stat-value">{{ userProfile.stats.deaths }}</div>
              <div class="profile-stat-label">Смертей</div>
            </div>
          </div>
          <div class="profile-stat-card">
            <div class="profile-stat-icon">🧱</div>
            <div class="profile-stat-content">
              <div class="profile-stat-value">{{ userProfile.stats.blocksPlaced }}</div>
              <div class="profile-stat-label">Блоков поставлено</div>
            </div>
          </div>
        </div>
      </section>

      <section class="profile-section">
        <div class="profile-section-header">
          <h2 class="profile-section-title">Статистика онлайна</h2>
        </div>
        <div class="profile-online-summary">
          Наиграл: <b>{{ totalHours }} ч.</b> &nbsp; Месяц: <b>{{ monthHours }} ч.</b> &nbsp; Неделя: <b>{{ weekHours }} ч.</b> &nbsp; Сегодня: <b>{{ todayHours }} ч.</b>
        </div>
        <div class="profile-online-grid">
          <div v-for="(val, n) in onlineStats" :key="n" class="profile-online-cell"
            :style="{ background: getCellColor(val), cursor: 'pointer' }"
            @mousemove="e => showTooltip(e, n, val)"
            @mouseleave="hideTooltip"
          ></div>
        </div>
        <div class="profile-online-legend">
          <span class="legend-item"><span class="legend-color" style="background:#292929"></span>0 ч</span>
          <span class="legend-item"><span class="legend-color" style="background:#3a3a3a"></span>&lt;0.5 ч</span>
          <span class="legend-item"><span class="legend-color" style="background:#E83030cc"></span>&lt;1 ч</span>
          <span class="legend-item"><span class="legend-color" style="background:#E83030ee"></span>&lt;2 ч</span>
          <span class="legend-item"><span class="legend-color" style="background:#E83030"></span>2+ ч</span>
        </div>
        <div class="profile-online-activity">
          <h3>Динамика активности</h3>
          <svg ref="activitySvg" viewBox="0 0 600 60" class="online-activity-graph">
            <polyline
              :points="activityPoints"
              fill="none"
              stroke="url(#onlineGradient)"
              stroke-width="4"
              stroke-linecap="round"
              class="activity-animated-line"
            />
            <defs>
              <linearGradient id="onlineGradient" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
                <stop stop-color="#E83030" />
                <stop offset="1" stop-color="#FF6B6B" />
              </linearGradient>
            </defs>
            <circle
              v-for="(y, i) in activityY"
              :key="i"
              :cx="10 + i * 10"
              :cy="y"
              r="3"
              fill="#E83030"
              opacity="0.8"
              :class="['activity-animated-dot', { 'dot-visible': dotsVisible }]"
              :style="{ transitionDelay: (0.2 + i * 0.015) + 's' }"
            />
          </svg>
        </div>
      </section>

      <section class="profile-section">
        <div class="profile-section-header">
          <h2 class="profile-section-title">Общины</h2>
        </div>
        <div class="profile-clans">
          <div v-for="clan in userProfile.clans" :key="clan.id" class="profile-clan-card" @click="goToClan(clan.id)" style="cursor:pointer;">
            <img :src="clan.avatar" :alt="clan.name" class="profile-clan-avatar" />
            <div class="profile-clan-info">
              <div class="profile-clan-name">{{ clan.name }}</div>
              <div class="profile-clan-role">{{ clan.role }}</div>
            </div>
            <div class="profile-clan-status" :class="clan.status">
              {{ clan.statusText }}
            </div>
          </div>
          <div v-if="userProfile.clans.length === 0" class="profile-no-clans">
            <div class="profile-no-clans-icon">🏠</div>
            <div class="profile-no-clans-text">Вы не состоите ни в одной общине</div>
            <button class="profile-btn profile-btn--create-clan">Создать общину</button>
          </div>
        </div>
      </section>
    </main>
  </div>
  <Teleport to="body">
    <div v-if="tooltip.show" class="profile-online-tooltip" :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }">
      <div><b>{{ tooltip.date }}</b></div>
      <div>Онлайн: {{ tooltip.hours }} ч.</div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activityData = computed(() => onlineStats.value.slice(-60));
const activityY = computed(() => activityData.value.map(val => 50 - Math.min(val, 2.5) * 18));
const activityPoints = computed(() => activityY.value.map((y, i) => `${10 + i * 10},${y}`).join(' '));

const userProfile = ref({
  username: 'Bragburg',
  tag: 'Основатель сервера',
  avatar: 'https://mc-heads.net/avatar/Bragburg/128',
  status: 'online',
  level: 42,
  levelProgress: 78,
  currentExp: 15420,
  nextLevelExp: 20000,
  registrationDate: '15.03.2023',
  lastLogin: 'Сегодня, 14:30',
  playTime: '1,247 часов',
  rank: 'admin',
  rankName: 'Администратор',
  stats: {
    kills: 1247,
    deaths: 89,
    blocksPlaced: 15420
  },
  clans: [
    {
      id: 1,
      name: 'ExteraCraft',
      role: 'Основатель',
      avatar: 'https://mc-heads.net/avatar/Bragburg/32',
      status: 'active',
      statusText: 'Активна'
    }
  ]
})

const onlineStats = ref(Array.from({length: 196}, (_, i) => Math.random() * 3))

const totalHours = computed(() => onlineStats.value.reduce((a, b) => a + b, 0).toFixed(1))
const monthHours = computed(() => onlineStats.value.slice(-30).reduce((a, b) => a + b, 0).toFixed(1))
const weekHours = computed(() => onlineStats.value.slice(-7).reduce((a, b) => a + b, 0).toFixed(1))
const todayHours = computed(() => onlineStats.value[onlineStats.value.length - 1]?.toFixed(1) || '0.0')

function getCellColor(val) {
  if (val === 0) return '#292929';
  if (val < 0.5) return '#3a3a3a';
  if (val < 1) return '#E83030cc';
  if (val < 2) return '#E83030ee';
  return '#E83030';
}

const tooltip = ref({ show: false, x: 0, y: 0, date: '', hours: 0 })
function showTooltip(event, idx, hours) {
  const daysAgo = onlineStats.value.length - 1 - idx
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  
  let x = event.clientX + 16
  let y = event.clientY + 24
  const tooltipWidth = 160
  const tooltipHeight = 56
  
  if (x + tooltipWidth > window.innerWidth) x = window.innerWidth - tooltipWidth - 8
  if (y + tooltipHeight > window.innerHeight) y = window.innerHeight - tooltipHeight - 8
  
  tooltip.value = {
    show: true,
    x,
    y,
    date: date.toLocaleDateString('ru-RU'),
    hours: hours.toFixed(2)
  }
}
function hideTooltip() {
  tooltip.value.show = false
}

const activitySvg = ref(null)
const dotsVisible = ref(false)
onMounted(async () => {
  await nextTick()
  
  const polyline = activitySvg.value?.querySelector('polyline')
  if (polyline) {
    const length = polyline.getTotalLength()
    polyline.style.strokeDasharray = length
    polyline.style.strokeDashoffset = length
    polyline.getBoundingClientRect()
    polyline.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(.7,0,.3,1)'
    polyline.style.strokeDashoffset = 0
  }
  
  setTimeout(() => { dotsVisible.value = true }, 1100)
})

function goToClan(id) {
  router.push(`/clan/${id}`)
}
</script>

<style scoped>
.profile-bg {
  min-height: 100vh;
  background: #181818;
}
.profile-online-activity {
  margin: 32px auto 0 auto;
  max-width: 640px;
  background: #232323;
  border-radius: 18px;
  box-shadow: 0 4px 24px 0 rgba(232,48,48,0.10);
  padding: 18px 18px 10px 18px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.profile-online-activity h3 {
  color: #fff;
  font-size: 1.1rem;
  margin-bottom: 8px;
  font-weight: 600;
  letter-spacing: 0.5px;
}
.online-activity-graph {
  width: 100%;
  max-width: 600px;
  height: 60px;
  display: block;
  margin: 0 auto 8px auto;
  background: none;
}
.profile-main {
  padding-top: 120px;
  padding-bottom: 48px;
  max-width: 1200px;
  margin: 0 auto;
}

.profile-header {
  background: #232323;
  border-radius: 24px;
  padding: 48px 32px;
  margin-bottom: 32px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  box-shadow: 0 8px 40px 0 rgba(0,0,0,0.10);
}

.profile-avatar-section {
  display: flex;
  align-items: center;
  gap: 32px;
}

.profile-avatar-container {
  position: relative;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 20px;
  border: 4px solid #E83030;
  box-shadow: 0 8px 32px rgba(232, 48, 48, 0.3);
}

.profile-status {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #232323;
  border: 3px solid #232323;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-status.online .profile-status-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #4CAF50;
  box-shadow: 0 0 8px rgba(76, 175, 80, 0.6);
}

.profile-status-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #4CAF50;
  box-shadow: 0 0 8px rgba(76, 175, 80, 0.6);
}

.profile-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.profile-username {
  font-size: 2.5rem;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.profile-tag {
  font-size: 1.2rem;
  color: #E83030;
  font-weight: 500;
}

.profile-level {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.profile-level-text {
  font-size: 1.1rem;
  color: #fff;
  font-weight: 500;
}

.profile-level-bar {
  width: 300px;
  height: 8px;
  background: #181818;
  border-radius: 4px;
  overflow: hidden;
}

.profile-level-progress {
  height: 100%;
  background: linear-gradient(90deg, #E83030, #FF6B6B);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.profile-level-exp {
  font-size: 0.9rem;
  color: #9E9E9E;
}

.profile-actions {
  display: flex;
  gap: 16px;
}

.profile-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.profile-btn--edit {
  background: #E83030;
  color: #fff;
}

.profile-btn--edit:hover {
  background: #c41f1f;
  transform: translateY(-2px);
}

.profile-btn--settings {
  background: #181818;
  color: #fff;
  border: 2px solid #E83030;
}

.profile-btn--settings:hover {
  background: #E83030;
  transform: translateY(-2px);
}

.profile-section {
  background: #232323;
  border-radius: 24px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 8px 40px 0 rgba(0,0,0,0.10);
}

.profile-section-header {
  margin-bottom: 32px;
}

.profile-section-title {
  font-size: 1.8rem;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.profile-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
}

.profile-info-card {
  background: #181818;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid #333;
}

.profile-info-label {
  font-size: 0.9rem;
  color: #9E9E9E;
  margin-bottom: 8px;
}

.profile-info-value {
  font-size: 1.1rem;
  color: #fff;
  font-weight: 500;
}

.profile-rank {
  display: inline-block;
  padding: 4px 18px;
  border-radius: 20px;
  font-size: 1rem;
  font-weight: 700;
  margin-top: 8px;
  margin-bottom: 4px;
  line-height: 1.1;
  text-align: center;
}

.profile-rank.admin {
  background: #E83030;
  color: #fff;
  box-shadow: 0 2px 8px rgba(232,48,48,0.10);
}

.profile-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
}

.profile-stat-card {
  background: #181818;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid #333;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.profile-stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(232, 48, 48, 0.2);
}

.profile-stat-icon {
  width: 48px;
  height: 48px;
  background: #E83030;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.profile-stat-content {
  flex: 1;
}

.profile-stat-value {
  font-size: 1.5rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 4px;
}

  .profile-stat-label {
  font-size: 0.9rem;
  color: #9E9E9E;
}

/* Общины */
.profile-clans {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.profile-clan-card {
  background: #181818;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid #333;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: transform 0.2s;
}

.profile-clan-card:hover {
  transform: translateX(8px);
}

.profile-clan-avatar {
  width: 48px;
  height: 48px;
  border-radius: 12px;
}

.profile-clan-info {
  flex: 1;
}

.profile-clan-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 4px;
}

.profile-clan-role {
  font-size: 0.9rem;
  color: #E83030;
}

.profile-clan-status {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.profile-clan-status.active {
  background: #4CAF50;
  color: #fff;
}

.profile-clan-status.inactive {
  background: #9E9E9E;
  color: #fff;
}

.profile-no-clans {
  text-align: center;
  padding: 48px 24px;
  color: #9E9E9E;
}

.profile-no-clans-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.profile-no-clans-text {
  font-size: 1.1rem;
  margin-bottom: 24px;
}

.profile-btn--create-clan {
  background: #E83030;
  color: #fff;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.profile-btn--create-clan:hover {
  background: #c41f1f;
}

/* Достижения */
.profile-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.profile-achievements-count {
  font-size: 1rem;
  color: #9E9E9E;
  background: #181818;
  padding: 8px 16px;
  border-radius: 20px;
}

.profile-achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.profile-achievement-card {
  background: #181818;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid #333;
  display: flex;
  gap: 16px;
  opacity: 0.5;
  transition: all 0.2s;
}

.profile-achievement-card--unlocked {
  opacity: 1;
  border-color: #E83030;
}

.profile-achievement-card--unlocked:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(232, 48, 48, 0.2);
}

.profile-achievement-icon {
  width: 48px;
  height: 48px;
  background: #333;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.profile-achievement-card--unlocked .profile-achievement-icon {
  background: #E83030;
}

.profile-achievement-emoji {
  font-size: 24px;
}

.profile-achievement-content {
  flex: 1;
}

.profile-achievement-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
}

.profile-achievement-description {
  font-size: 0.9rem;
  color: #9E9E9E;
  margin-bottom: 8px;
  line-height: 1.4;
}

.profile-achievement-date {
  font-size: 0.8rem;
  color: #E83030;
}

.profile-online-summary {
  color: #bdbdbd;
  font-size: 1.1rem;
  margin-bottom: 18px;
}
.profile-online-summary b {
  color: #fff;
  font-weight: 700;
}
.profile-online-grid {
  display: grid;
  grid-template-columns: repeat(28, 26px);
  gap: 12px 6px !important;
  margin-top: 8px;
  justify-content: center;
}
.profile-online-cell {
  width: 26px;
  height: 26px;
  background: #292929;
  border-radius: 7px;
  opacity: 0.9;
  transition: box-shadow 0.18s, background 0.18s, transform 0.18s;
  cursor: pointer;
}
.profile-online-cell:hover {
  box-shadow: 0 0 0 2px #fff2, 0 2px 12px #E8303040;
  background: #E83030cc;
  transform: scale(1.08);
  z-index: 2;
}
@media (max-width: 600px) {
  .profile-online-grid {
    grid-template-columns: repeat(8, 14px);
    gap: 3px 2px !important;
  }
  .profile-online-cell {
    width: 14px;
    height: 14px;
    border-radius: 4px;
  }
  .legend-color {
    width: 12px;
    height: 12px;
  }
  .profile-online-tooltip {
    font-size: 0.85rem;
    padding: 7px 10px;
  }
}
.profile-online-legend {
  display: flex;
  gap: 18px;
  margin-top: 18px;
  font-size: 1rem;
  color: #bdbdbd;
  align-items: center;
  flex-wrap: wrap;
    justify-content: center;
  font-family: 'Unbounded', Arial, sans-serif;
  }
.profile-online-tooltip {
  position: fixed;
  z-index: 1000;
  background: #232323;
  color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px #0008;
  padding: 10px 16px;
  font-size: 1rem;
  pointer-events: none;
  transition: opacity 0.15s;
  opacity: 0.97;
  border: 1px solid #444;
  min-width: 140px;
  max-width: 220px;
  will-change: transform;
}
:deep(.legend-color) {
  display: inline-block;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  margin-right: 6px;
  vertical-align: middle;
}
.activity-animated-line {
  stroke-dasharray: 0;
  stroke-dashoffset: 0;
}
.activity-animated-dot {
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 0.4s, transform 0.4s;
}
.activity-animated-dot.dot-visible {
  opacity: 1;
  transform: scale(1);
}
</style> 