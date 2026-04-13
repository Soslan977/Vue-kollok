<template>
  <div class="container">
    <h1>Бронирование столиков</h1>

    <router-link class="btn" to="/add"> + Добавить бронь </router-link>

    <BookingList
      :bookings="bookings"
      @toggle-status="$emit('toggle-status', $event)"
      @delete-booking="$emit('delete-booking', $event)"
    />
  </div>
</template>

<script setup>
import BookingList from '../components/BookingList.vue'

defineProps(['bookings'])
defineEmits(['toggle-status', 'delete-booking'])
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 16px;
}

h1 {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 18px;
  color: #111827;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 12px 16px;
  border-radius: 12px;

  background: linear-gradient(135deg, #4f46e5, #6366f1);
  color: white;

  font-size: 14px;
  font-weight: 600;

  box-shadow: 0 10px 22px rgba(79, 70, 229, 0.25);

  transition: 0.25s;
  margin-bottom: 20px;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(79, 70, 229, 0.35);
}
</style>
