<script setup>
defineProps(['player'])
defineEmits(['delete'])
</script>

<template>
  <tr>
    <td>{{ player.name }}</td>
    <td>{{ player.age }}</td>
    <td>{{ player.isHealthy ? 'Ja' : 'Nej' }}</td>
    <td> <button class="btn btn-danger btn-sm" @click="$emit('delete',player._id)">Radera</button>
    </td>
  </tr>
</template>