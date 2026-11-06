<script setup lang="ts">
// Logo servi tel quel depuis public/ ; décoratif, le nom de l’application est écrit dessous.
const LOGO = '/logo_app.webp'
</script>

<template>
  <div class="auth-page">
    <aside class="auth-panel" data-test="auth-panel">
      <div class="auth-logo">
        <img class="auth-logo-img" :src="LOGO" alt="" width="584" height="652" />
        <span class="auth-brand-name">ReWind</span>
      </div>
      <div>
        <p class="auth-tagline">Le journal de vos restaurations horlogères.</p>
        <ul class="auth-points">
          <li>Étapes de démontage et de remontage guidées</li>
          <li>Photos avant / après et mesures de marche</li>
          <li>Coûts, revente et marge par montre</li>
        </ul>
      </div>
    </aside>

    <div class="auth-form-panel">
      <header class="auth-brand">
        <img class="auth-logo-img" :src="LOGO" alt="" width="584" height="652" />
        <span class="auth-brand-name">ReWind</span>
      </header>
      <main class="auth-main">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  display: grid;
  grid-template-columns: 1fr;
  min-height: 100dvh;
  background: var(--bg);
}

/* Mobile : le panneau de marque est masqué (pas lu par les lecteurs d'écran), la marque est en haut, le formulaire ancré en bas. */
.auth-panel {
  display: none;
}

.auth-form-panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--space-6) var(--space-4);
}

.auth-brand,
.auth-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.auth-brand {
  margin-top: var(--space-6);
  margin-bottom: var(--space-6);
}

.auth-logo-img {
  flex: none;
  width: auto;
  height: 160px;
}

.auth-brand-name {
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.25;
}

.auth-main {
  display: grid;
  gap: var(--space-4);
  align-content: start;
  width: 100%;
  max-width: 380px;
  margin: auto auto 0;
}

@media (min-width: 900px) {
  .auth-page {
    grid-template-columns: 1.15fr 1fr;
  }

  .auth-panel {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: var(--space-7);
    border-right: 1px solid var(--border);
    background: var(--surface);
  }

  .auth-logo {
    margin: auto 0;
  }

  .auth-logo-img {
    width: min(280px, 100%);
    height: auto;
  }

  .auth-panel .auth-brand-name {
    font-size: 2rem;
  }

  .auth-tagline {
    max-width: 18ch;
    margin: 0 0 var(--space-3);
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.2;
    text-wrap: balance;
  }

  .auth-points {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    margin: 0;
    padding: 0;
    color: var(--text-secondary);
    font-size: 0.875rem;
    list-style: none;
  }

  .auth-form-panel {
    align-items: center;
    justify-content: center;
    padding: var(--space-7) var(--space-6);
  }

  .auth-brand {
    display: none;
  }

  .auth-main {
    margin: 0;
  }
}
</style>
