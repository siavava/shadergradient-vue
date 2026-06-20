<script setup lang="ts">
defineProps<{
  badge: 'framer' | 'figma'
  titleTop: string
  titleBottom: string
  subtitle: string
  accent?: boolean
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
}>()
</script>

<template>
  <section class="section">
    <div class="inner">
      <div v-reveal class="copy">
        <span class="badge" :class="badge">
          <svg
            v-if="badge === 'framer'"
            viewBox="0 0 24 24"
            width="22"
            height="22"
          >
            <path
              d="M6 4h12v6h-6l6 6v4l-6-6v6L6 16v-6l6 6V10L6 4Z"
              fill="#fff"
            />
          </svg>
          <svg v-else viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="3" fill="#A259FF" />
            <path
              d="M9 6h3v6H9a3 3 0 1 1 0-6ZM9 12a3 3 0 1 0 3 3v-3H9ZM9 18a3 3 0 1 1 0-6"
              fill="none"
              stroke="#0ACF83"
              stroke-width="1.4"
            />
          </svg>
        </span>
        <h2 :class="{ accent }">
          <span>{{ titleTop }}</span>
          <span>{{ titleBottom }}</span>
        </h2>
        <p class="sub">{{ subtitle }}</p>
        <div class="buttons">
          <a class="primary" :href="primaryHref" target="_blank" rel="noopener">
            {{ primaryLabel }} →
          </a>
          <a class="secondary" :href="secondaryHref">{{ secondaryLabel }}</a>
        </div>
      </div>
      <div v-reveal="0.12" class="visual">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.section {
  background: var(--sg-black);
  padding: 110px 24px;
}

.inner {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 60px;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 13px;
  background: #1c1c1e;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  margin-bottom: 26px;
}

h2 {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 3.2rem;
  line-height: 1.08;
  letter-spacing: -0.01em;

  span {
    display: block;
  }

  &.accent {
    color: #ff6a3d;
  }
}

.sub {
  margin-top: 22px;
  font-size: 0.92rem;
  line-height: 1.55;
  opacity: 0.7;
  max-width: 320px;
}

.buttons {
  margin-top: 30px;
  display: flex;
  gap: 12px;
}

.primary {
  padding: 11px 20px;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 500;
  color: #fff;
  background: var(--sg-orange);
}

.secondary {
  padding: 11px 20px;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--sg-orange);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.visual {
  display: flex;
  justify-content: center;
}

@media (max-width: 820px) {
  .inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  h2 {
    font-size: 2.4rem;
  }
}
</style>
