<template>
  <div class="card">
    <div class="info">
      <p class="name">{{ booking.client }}</p>

      <p class="meta">Столик: {{ booking.table }}</p>

      <p class="status" @click="$emit('toggle', booking.id)">
        {{ booking.status }}
      </p>
    </div>

    <router-link class="link" :to="'/edit/' + booking.id"> Редактировать </router-link>
    <button class="delete" @click="$emit('delete', booking.id)">Удалить</button>
  </div>
</template>

<script setup>
defineProps(['booking'])
defineEmits(['toggle', 'delete'])
</script>

<style scoped>
.card {
  background: white;
  border-radius: 18px;
  padding: 16px 18px;
  margin-bottom: 12px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);

  display: flex;
  justify-content: space-between;
  align-items: center;

  transition: 0.25s;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 35px rgba(0, 0, 0, 0.1);
}

.info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.name {
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

.meta {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}

.status {
  display: inline-block;
  width: fit-content;

  padding: 6px 10px;
  border-radius: 999px;

  font-size: 12px;
  font-weight: 600;

  cursor: pointer;
  user-select: none;

  background: #eef2ff;
  color: #4f46e5;

  transition: 0.2s;
}

.status:hover {
  background: #e0e7ff;
}

.link {
  padding: 8px 12px;
  border-radius: 10px;

  background: #4f46e5;
  color: white;

  font-size: 13px;
  font-weight: 600;

  transition: 0.2s;
}

.link:hover {
  background: #4338ca;
  transform: translateY(-1px);
}

.delete {
  padding: 8px 12px;
  border-radius: 10px;

  border: none;
  cursor: pointer;

  background: #fee2e2;
  color: #991b1b;

  font-size: 13px;
  font-weight: 600;

  transition: 0.2s;
}

.delete:hover {
  background: #fecaca;
  transform: translateY(-1px);
}
</style>
