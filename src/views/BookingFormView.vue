<template>
  <div>
    <h2>{{ isEdit ? 'Редактирование' : 'Добавление' }}</h2>

    <form @submit.prevent="submitForm">
      <input v-model="form.client" placeholder="Имя клиента" />
      <p>{{ errors.client }}</p>

      <input v-model.number="form.table" type="number" placeholder="Столик" />
      <p>{{ errors.table }}</p>

      <input v-model="form.date" type="date" />
      <p>{{ errors.date }}</p>

      <input v-model="form.time" type="time" />
      <p>{{ errors.time }}</p>

      <input v-model.number="form.guests" type="number" placeholder="Гости" />
      <p>{{ errors.guests }}</p>

      <button>Сохранить</button>
    </form>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const props = defineProps(['bookings'])
const emit = defineEmits(['save-booking'])

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)

const current = props.bookings.find((item) => item.id == route.params.id)

const form = reactive(
  current
    ? { ...current }
    : {
        client: '',
        table: '',
        date: '',
        time: '',
        guests: '',
      },
)

const errors = reactive({})

function validate() {
  errors.client = ''
  errors.table = ''
  errors.date = ''
  errors.time = ''
  errors.guests = ''

  const isConflict = props.bookings.some((b) => {
    if (isEdit.value && b.id === route.params.id) return false

    return b.table === form.table && b.date === form.date && b.time === form.time
  })

  if (isConflict) {
    errors.time = 'Это время уже занято на этом столике'
  }

  const nameRegex = /^[A-ZА-ЯЁ][a-zа-яё]+ [A-ZА-ЯЁ][a-zа-яё]+$/

  if (!nameRegex.test(form.client)) errors.client = 'Введите имя и фамилию'

  if (form.table < 1 || form.table > 20) errors.table = 'Столик 1-20'

  const today = new Date().toISOString().split('T')[0]

  if (form.date < today) errors.date = 'Дата не раньше сегодня'

  if (!form.time) errors.time = 'Введите время'

  if (form.guests < 1 || form.guests > 10) errors.guests = 'Гостей 1-10'

  return !Object.values(errors).some(Boolean)
}

function submitForm() {
  if (!validate()) return

  emit('save-booking', {
    ...form,
    id: current?.id,
  })

  router.push('/')
}
</script>

<style scoped>
form {
  max-width: 420px;
  margin: 0 auto;

  background: white;
  padding: 22px;

  border-radius: 18px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
}

h2 {
  text-align: center;
  margin-bottom: 15px;
  font-weight: 700;
}

input {
  width: 100%;
  padding: 10px 12px;

  margin-bottom: 10px;

  border: 1px solid #e5e7eb;
  border-radius: 10px;

  outline: none;

  transition: 0.2s;
}

input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

/* кнопка */
button {
  width: 100%;
  padding: 12px;

  border: none;
  border-radius: 12px;

  background: linear-gradient(135deg, #4f46e5, #6366f1);
  color: white;

  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;
}

button:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(79, 70, 229, 0.25);
}

p {
  color: #dc2626;
  font-size: 12px;
  margin-top: -6px;
  margin-bottom: 8px;
}
</style>
