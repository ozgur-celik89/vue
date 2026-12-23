<template>
  <nav class="navbar" data-bs-theme="dark">
    <div class="container">
      <span class="navbar-brand">Fotbollsspelare</span>

      <div class="navbar-nav flex-row gap-3">
        <RouterLink class="nav-link" to="/">Hem</RouterLink>
        <RouterLink class="nav-link" to="/fotbollsspelare">Fotbollsspelare</RouterLink>
        <RouterLink class="nav-link" to="/info">Info</RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #002471;
}

.nav-link {
  color: white;
}


.router-link-exact-active {
  font-weight: bold;
  color: #ecbbc0;
}
</style>