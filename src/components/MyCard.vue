<template>
  <div class="user-card" :class="{ 'is-gold': level === 'gold' }">
    <img :src="avatar" alt="User Avatar" class="avatar" />
    <div class="info">
      <h3>{{ name }}</h3>
      <p>{{ description }}</p>
    </div>
    <button @click="$emit('add-friend')">加好友</button>
  </div>
</template>

<script setup>
defineProps({
  name: { type: String, default: "未知名稱" },
  avatar: { type: String, default: "https://via.placeholder.com/150" },
  description: { type: String, default: "這個人很懶，什麼都沒留下。。" },
  level: { type: String, default: "normal" }, // normal or gold
});
defineEmits(["add-friend"]);
</script>

<style scoped>
.user-card {
  border: 1px solid #ddd;
  padding: 16px;
  border-radius: 12px;
  width: 250px;
  transition: transform 0.2s; /* 為了 hover 效果 */
}
/* 驗證你提過的 Hover 效果 */
.user-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}
.is-gold {
  border-color: gold;
  background-color: #fffdf0;
}
.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}
button {
  margin-top: 10px;
  cursor: pointer;
}
</style>
