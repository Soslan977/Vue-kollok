<template>
  <router-view
    :bookings="bookings"
    @save-booking="saveBooking"
    @toggle-status="toggleStatus"
    @delete-booking="deleteBooking"
  />
</template>

<script setup>
import { ref } from 'vue'

const bookings = ref([])

const saved = localStorage.getItem('bookings')

if (saved) {
  bookings.value = JSON.parse(saved)
} else {
  bookings.value = [
    {
      id: 1,
      client: 'Сослан Техов',
      table: 3,
      date: '20-04-2026',
      time: '18:00',
      guests: 2,
      status: 'Забронировано',
    },
  ]
}

function saveToLocalStorage() {
  localStorage.setItem('bookings', JSON.stringify(bookings.value))
}

function saveBooking(data) {
  const index = bookings.value.findIndex((item) => item.id === data.id)

  if (index !== -1) {
    bookings.value[index] = data
  } else {
    data.id = Date.now()
    data.status = 'Забронировано'
    bookings.value.push(data)
  }

  saveToLocalStorage()
}

function deleteBooking(id) {
  bookings.value = bookings.value.filter((item) => item.id !== id)

  localStorage.setItem('bookings', JSON.stringify(bookings.value))
}
function toggleStatus(id) {
  const booking = bookings.value.find((item) => item.id === id)
  const statuses = ['Забронировано', 'Подтверждено', 'Отменено']
  let current = statuses.indexOf(booking.status)

  booking.status = statuses[(current + 1) % statuses.length]

  saveToLocalStorage()
}
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f5f6fa;
}

a {
  text-decoration: none;
  color: inherit;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
</style>
