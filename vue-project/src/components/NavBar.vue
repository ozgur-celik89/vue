  <template>
    <nav>
      <RouterLink to="/">Hem</RouterLink>
      <RouterLink to="/fotbollsspelare">Fotbollsspelare</RouterLink>
      <RouterLink to="/info">info</RouterLink>

    </nav>
  </template>
<style scoped>
nav {
  display: flex;
  gap: 1rem;
}

.router-link-active {
  font-weight: bold;
}
</style>