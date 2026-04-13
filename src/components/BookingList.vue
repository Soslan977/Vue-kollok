<template>
  <div>
    <BookingItem
      v-for="item in bookings"
      :key="item.id"
      :booking="item"
      @toggle="$emit('toggle-status', item.id)"
      @delete="$emit('delete-booking', item.id)"
    />
  </div>
</template>

<script setup>
import BookingItem from './BookingItem.vue'

defineProps(['bookings'])
defineEmits(['toggle-status', 'delete-booking'])
</script>
