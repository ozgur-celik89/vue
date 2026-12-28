<script setup>
import { ref } from 'vue'
import PlayerRow from '../components/PlayerRow.vue'
import Form from '../components/Form.vue'



const players = ref([])

async function getPlayers() {
  const response = await fetch('https://backend-ramverk.vercel.app/players')
  players.value = await response.json()
}

async function deletePlayer(id) {
  await fetch('https://backend-ramverk.vercel.app/players/' + id, {
    method: 'DELETE'
  })
  getPlayers()
}         

getPlayers()
</script>

<template>
  <div class="container py-4">
    <h1>Fotbollsspelare</h1>
    <Form @added="getPlayers" />

    <div class="table-responsive">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Namn</th>
            <th>Ålder</th>
            <th>Skadefri</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <PlayerRow v-for="player in players" :key="player._id" :player="player" @delete="deletePlayer"/>
        </tbody>
      </table>
    </div>
  </div>
</template>