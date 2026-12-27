<script setup>
defineProps(['player'])
</script>

<template>
  <tr>
    <td>{{ player.name }}</td>
    <td>{{ player.age }}</td>
    <td>{{ player.isHealthy ? 'Ja' : 'Nej' }}</td>
  </tr>
</template>