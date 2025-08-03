<template>
  <div class="bank-bg">
    <main class="bank-main">
      <section class="bank-section">
        <div class="bank-tabs">
          <button :class="['bank-tab', {active: activeTab === 'transfer'}]" @click="activeTab = 'transfer'">Перевести</button>
          <button :class="['bank-tab', {active: activeTab === 'invoice'}]" @click="activeTab = 'invoice'">Выставить счет</button>
        </div>
        <div class="bank-transfer-row">
          <div class="bank-card-large">
            <div class="bank-card-large-bg" :style="{backgroundImage: `url(${senderCard.bg})`}" />
            <div class="bank-card-large-content">
              <img v-if="senderCard.avatar" :src="senderCard.avatar" class="bank-card-large-avatar" />
              <div class="bank-card-large-title">{{ senderCard.name }}</div>
              <div class="bank-card-large-number">{{ senderCard.number }}</div>
              <div class="bank-card-large-balance">
                <img src="/assets/diamond.png" alt="diamond" class="bank-balance-diamond" />
                {{ senderCard.balance }}
              </div>
            </div>
          </div>
          <div class="bank-arrow-block">
            <span class="bank-arrow">{{ activeTab === 'invoice' ? '←' : '→' }}</span>
            <div v-if="amount" class="bank-arrow-amount-currency">
              <img src="/assets/diamond.png" alt="diamond" class="bank-arrow-diamond" />
              <span class="bank-arrow-amount">{{ amount }}</span>
            </div>
          </div>
          <div class="bank-card-select" @click="showReceiverSelect = true">
            <div v-if="receiver" class="bank-card-select-content">
              <img :src="receiver.avatar" class="bank-card-select-avatar" />
              <div>
                <div class="bank-card-select-name">{{ receiver.name }}</div>
                <div class="bank-card-select-number">{{ receiver.number }} — {{ receiver.type }}</div>
              </div>
            </div>
            <div v-else class="bank-card-select-placeholder">Карта не выбрана</div>
          </div>
          <div v-if="showReceiverSelect" class="bank-receiver-autocomplete">
            <input v-model="receiverSearch" class="bank-receiver-input" placeholder="Поиск получателя..." />
            <div class="bank-receiver-list">
              <div v-for="user in filteredReceivers" :key="user.id" class="bank-receiver-item" @click="selectReceiver(user)">
                <img :src="user.avatar" class="bank-receiver-avatar" />
                <div>
                  <div class="bank-receiver-name">{{ user.name }}</div>
                  <div class="bank-receiver-number">{{ user.number }} — {{ user.type }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bank-form-row">
          <div class="bank-form-group">
            <label class="bank-form-label">Карта отправителя</label>
            <select v-model="senderCardId" class="bank-form-select">
              <option v-for="card in cards" :key="card.id" :value="card.id">
                {{ card.name }} ({{ card.number }})
              </option>
            </select>
          </div>
          <div class="bank-form-group">
            <label class="bank-form-label">Сумма</label>
            <input v-model="amount" type="number" class="bank-form-input" placeholder="Сумма" />
          </div>
        </div>
        <div class="bank-form-group">
          <label class="bank-form-label">Комментарий</label>
          <textarea v-model="comment" class="bank-form-textarea" maxlength="350" placeholder="Комментарий"></textarea>
          <div class="bank-form-counter">Символов {{ comment.length }}/350</div>
        </div>
        <div class="bank-bottom-btns">
          <button class="bank-btn bank-btn--cancel">Отменить</button>
          <template v-if="activeTab === 'transfer'">
            <button class="bank-btn bank-btn--main" :disabled="!canTransfer">
              Перевести
              <img src="/assets/diamond.png" alt="diamond" class="bank-btn-diamond" />
              {{ amount }}
            </button>
          </template>
          <template v-else>
            <button class="bank-btn bank-btn--main bank-btn--invoice" :disabled="!canTransfer">
              <span>Выставить</span>
              <img src="/assets/diamond.png" alt="diamond" class="bank-btn-diamond" />
              <span>{{ amount }}</span>
            </button>
          </template>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('transfer')
const amount = ref('')
const comment = ref('')
const showReceiverSelect = ref(false)
const receiverSearch = ref('')
const senderCardId = ref('1')
const receiver = ref(null)

const cards = [
  { id: '1', name: 'Брагбург', number: 'EB-0006', type: 'Казна общины', balance: 9799, bg: 'https://static.wikia.nocookie.net/minecraft_gamepedia/images/5/5e/Grass_Block_JE4_BE3.png', avatar: 'https://mc-heads.net/avatar/Bragburg/64' },
  { id: '2', name: 'Личная карта', number: 'EB-1234', type: 'Личная', balance: 1200, bg: 'https://static.wikia.nocookie.net/minecraft_gamepedia/images/5/5e/Grass_Block_JE4_BE3.png', avatar: 'https://mc-heads.net/avatar/Steve/64' }
]
const receivers = [
  { id: 'a', name: 'Apehum', number: 'EB-4264', type: 'Личная карта', avatar: 'https://mc-heads.net/avatar/Apehum/32' },
  { id: 'b', name: 'Apehum', number: 'EB-6219', type: 'Карта хусесоса', avatar: 'https://mc-heads.net/avatar/Apehum/32' },
  { id: 'c', name: 'Apehum', number: 'EB-6912', type: 'Личная карта', avatar: 'https://mc-heads.net/avatar/Apehum/32' }
]
const senderCard = computed(() => cards.find(c => c.id === senderCardId.value))
const filteredReceivers = computed(() => {
  if (!receiverSearch.value) return receivers
  return receivers.filter(u => 
    u.name.toLowerCase().includes(receiverSearch.value.toLowerCase()) ||
    u.number.toLowerCase().includes(receiverSearch.value.toLowerCase())
  )
})
function selectReceiver(user) {
  receiver.value = user
  showReceiverSelect.value = false
  receiverSearch.value = ''
}
const canTransfer = computed(() => !!amount.value && !!receiver.value && !!senderCard.value)
</script>

<style scoped>
.bank-bg {
  min-height: 100vh;
  background: #181818;
  font-family: 'Roboto', Arial, sans-serif;
}
.bank-main {
  padding-top: 120px;
  display: flex;
  justify-content: center;
}
.bank-section {
  background: #232323;
  border-radius: 24px;
  width: 100%;
  max-width: 1200px;
  min-height: 700px;
  padding: 48px 32px 32px 32px;
  box-sizing: border-box;
  margin: 0 auto;
  box-shadow: 0 8px 40px 0 rgba(0,0,0,0.10);
  display: flex;
  flex-direction: column;
  align-items: stretch;
}
.bank-card-large, .bank-card-select {
  width: 320px;
  height: 180px;
  border-radius: 18px;
  background: #232323;
  box-shadow: 0 4px 32px 0 rgba(0,0,0,0.10);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border: none;
  transition: box-shadow 0.2s, border 0.2s;
}
.bank-card-large:focus-within, .bank-card-large:hover {
  border: 2.5px solid #FFD700;
  box-shadow: 0 0 0 4px rgba(232,193,48,0.10), 0 12px 48px 0 rgba(232,48,48,0.18);
}
.bank-card-large-avatar, .bank-card-select-avatar {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #232323;
  margin-bottom: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  border: 3px solid #fff;
}
.bank-card-large-avatar:hover, .bank-card-select-avatar:hover {
  box-shadow: 0 0 0 4px #FFD700, 0 2px 12px rgba(0,0,0,0.18);
  transform: scale(1.08) rotate(-2deg);
}
.bank-arrow {
  transition: color 0.2s, transform 0.2s;
  cursor: pointer;
}
.bank-arrow:hover {
  color: #FFD700;
  transform: scale(1.2) translateY(-2px);
}
.bank-tabs {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 32px;
}
.bank-tab {
  background: #181818;
  color: #fff;
  font-size: 22px;
  font-weight: 500;
  border: none;
  border-radius: 16px;
  padding: 8px 32px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  position: relative;
}
.bank-tab.active {
  color: #E83030;
}
.bank-tab.active::after {
  content: '';
  display: block;
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: -8px;
  height: 8px;
  background: #E83030;
  border-radius: 8px 8px 16px 16px;
}
.bank-transfer-row {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 32px;
  margin-bottom: 32px;
}
.bank-card-large {
  position: relative;
  width: 340px;
  height: 200px;
  border-radius: 28px;
  overflow: hidden;
  background: rgba(35,35,35,0.92);
  box-shadow: 0 8px 40px 0 rgba(0,0,0,0.18), 0 1.5px 0 0 #393939;
  display: flex;
  align-items: flex-end;
  border: 2.5px solid #232323;
  transition: box-shadow 0.25s, border 0.25s;
}
.bank-card-large:hover {
  box-shadow: 0 12px 48px 0 rgba(232,48,48,0.18), 0 2px 0 0 #E83030;
  border: 2.5px solid #E83030;
}
.bank-card-large-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.7;
}
.bank-card-large-content {
  position: relative;
  z-index: 1;
  padding: 24px;
  width: 100%;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bank-card-large-title {
  font-size: 22px;
  font-weight: 600;
}
.bank-card-large-number {
  font-size: 16px;
  opacity: 0.9;
}
.bank-card-large-balance {
  margin-top: auto;
  font-size: 20px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
}
.bank-card-large-balance-icon {
  font-size: 18px;
}
.bank-balance-diamond {
  width: 22px;
  height: 22px;
  margin-right: 6px;
  vertical-align: middle;
  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.12));
}
.bank-arrow-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-width: 100px;
}
.bank-arrow {
  font-size: 32px;
  color: #fff;
  margin-bottom: 4px;
}
.bank-arrow-input {
  width: 90px;
  font-size: 22px;
  color: #fff;
  background: #232323;
  border: 1.5px solid #444;
  border-radius: 8px;
  text-align: center;
  padding: 8px 0;
  outline: none;
  font-weight: 600;
  transition: border 0.2s, background 0.2s;
}
.bank-arrow-input:focus {
  border: 1.5px solid #E83030;
  background: #181818;
}
.bank-arrow-input::placeholder {
  color: #888;
  font-weight: 400;
  opacity: 1;
}
.bank-card-select {
  width: 340px;
  height: 200px;
  border-radius: 28px;
  background: #232323;
  border: 2.5px dashed #444;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  transition: border 0.2s, box-shadow 0.2s;
  box-shadow: 0 8px 40px 0 rgba(0,0,0,0.10);
}
.bank-card-select:hover {
  border: 2.5px solid #E83030;
  box-shadow: 0 12px 48px 0 rgba(232,48,48,0.10);
}
.bank-card-select-placeholder {
  color: #888;
  font-size: 18px;
  text-align: center;
}
.bank-card-select-content {
  display: flex;
  align-items: center;
  gap: 20px;
}
.bank-card-select-avatar {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: #232323;
  border: 3px solid #fff;
}
.bank-card-select-name {
  font-size: 18px;
  color: #fff;
  font-weight: 500;
}
.bank-card-select-number {
  font-size: 14px;
  color: #D9D9D9;
  opacity: 0.9;
}
.bank-receiver-autocomplete {
  position: absolute;
  right: 0;
  top: 220px;
  width: 340px;
  background: #232323;
  border-radius: 16px;
  box-shadow: 0 4px 32px 0 rgba(0,0,0,0.10);
  z-index: 10;
  padding: 12px 0 0 0;
}
.bank-receiver-input {
  width: 90%;
  margin: 0 5%;
  margin-bottom: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1.5px solid #444;
  background: #181818;
  color: #fff;
  font-size: 16px;
  outline: none;
}
.bank-receiver-list {
  max-height: 220px;
  overflow-y: auto;
}
.bank-receiver-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  cursor: pointer;
  transition: background 0.15s;
}
.bank-receiver-item:hover {
  background: #292929;
}
.bank-receiver-avatar {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #D9D9D9;
}
.bank-receiver-name {
  font-size: 16px;
  color: #fff;
  font-weight: 500;
}
.bank-receiver-number {
  font-size: 13px;
  color: #D9D9D9;
  opacity: 0.9;
}
.bank-form-row {
  display: flex;
  gap: 32px;
  margin-bottom: 16px;
}
.bank-form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
.bank-form-label {
  color: #D9D9D9;
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 2px;
}
.bank-form-select, .bank-form-input {
  background: #232323;
  color: #fff;
  border: 1.5px solid #444;
  border-radius: 8px;
  font-size: 18px;
  padding: 10px 16px;
  outline: none;
  transition: border 0.2s;
}
.bank-form-select:focus, .bank-form-input:focus {
  border: 1.5px solid #E83030;
}
.bank-form-textarea {
  background: #232323;
  color: #fff;
  border: 1.5px solid #444;
  border-radius: 8px;
  font-size: 16px;
  padding: 12px 16px;
  outline: none;
  min-height: 64px;
  resize: vertical;
  transition: border 0.2s;
  width: 100%;
}
.bank-form-textarea:focus {
  border: 1.5px solid #E83030;
}
.bank-form-counter {
  color: #888;
  font-size: 13px;
  text-align: right;
  margin-top: 2px;
}
.bank-bottom-btns {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: auto;
}
.bank-btn {
  font-size: 18px;
  font-weight: 500;
  border: none;
  border-radius: 10px;
  padding: 12px 32px;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
  box-shadow: 0 2px 12px rgba(232,48,48,0.04);
}
.bank-btn--main {
  background: #E83030;
  color: #fff;
  letter-spacing: 0.5px;
}
.bank-btn--main:disabled {
  background: #444;
  color: #bbb;
  cursor: not-allowed;
}
.bank-btn--main:hover:not(:disabled) {
  background: #ba2626;
  box-shadow: 0 4px 24px rgba(232,48,48,0.10);
  transform: translateY(-2px) scale(1.03);
}
.bank-btn--cancel {
  background: #232323;
  color: #fff;
  border: 2px solid #393939;
}
.bank-btn--cancel:hover {
  background: #444;
  box-shadow: 0 4px 24px rgba(44,44,44,0.10);
  transform: translateY(-2px) scale(1.03);
}
.bank-arrow-amount-currency {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 8px;
}
.bank-arrow-diamond {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.12));
}
.bank-arrow-amount {
  color: #fff;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 1px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.10);
}
.bank-btn--invoice {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #2563eb;
  color: #fff;
  font-weight: 700;
  font-size: 20px;
  padding: 12px 36px;
  box-shadow: 0 2px 12px rgba(37,99,235,0.10);
  border-radius: 10px;
  transition: background 0.2s, box-shadow 0.2s;
}
.bank-btn--invoice:disabled {
  background: #444;
  color: #bbb;
  cursor: not-allowed;
  box-shadow: none;
}
.bank-btn--invoice:hover:not(:disabled) {
  background: #1d4ed8;
  box-shadow: 0 4px 24px rgba(37,99,235,0.18);
}
.bank-btn-diamond {
  width: 22px;
  height: 22px;
  margin: 0 2px 0 2px;
  vertical-align: middle;
  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.12));
}
@media (max-width: 900px) {
  .bank-section {
    padding: 16px 4px;
    min-width: 0;
  }
  .bank-transfer-row {
    flex-direction: column;
    gap: 20px;
    margin-bottom: 24px;
    align-items: stretch;
  }
  .bank-card-large, .bank-card-select {
    width: 100%;
    min-width: 0;
    height: 120px;
    border-radius: 12px;
  }
  .bank-arrow-block {
    min-width: 40px;
  }
  .bank-bottom-btns {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
}
</style> 