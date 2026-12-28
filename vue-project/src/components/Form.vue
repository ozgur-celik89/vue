<script setup>
import { ref } from 'vue'

const emit = defineEmits(['added'])

const name = ref('')
const age = ref('')
const isHealthy = ref(true)

async function addPlayer() {
  await fetch('https://backend-ramverk.vercel.app/players', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: name.value,
      age: age.value,
      isHealthy: isHealthy.value
    })
  })

  name.value = ''
  age.value = ''
  isHealthy.value = true

  emit('added')
}
</script>

<template>
  <form class="mb-4" @submit.prevent="addPlayer">
    <h2>Lägg till spelare</h2>

    <div class="mb-3">
      <label for="name" class="form-label">Namn</label>
      <input id="name" class="form-control" v-model="name" required />
    </div>

    <div class="mb-3">
      <label for="age" class="form-label">Ålder</label>
      <input id="age" type="number" class="form-control" v-model="age" required />
    </div>

    <div class="form-check mb-3">
      <input id="isHealthy" type="checkbox" class="form-check-input" v-model="isHealthy" />
      <label for="isHealthy" class="form-check-label">Skadefri</label>
    </div>

    <button type="submit" class="btn btn-primary">Lägg till</button>
  </form>
</template>