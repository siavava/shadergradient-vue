<script setup lang="ts">
import { ref } from 'vue'
import SiteLogo from '../components/SiteLogo.vue'

const interval = ref<'year' | 'month'>('year')

const plans = [
  {
    name: 'Free',
    price: { year: '$0', month: '$0' },
    blurb: 'For the web component and unlimited gradients.',
    features: [
      'React / Vue component',
      'Unlimited web gradients',
      'Full customizer access',
      'Copy gradient as code',
    ],
    cta: 'Start for free',
    href: '/customize',
    highlight: false,
  },
  {
    name: 'Pro',
    price: { year: '$4 / mo', month: '$6 / mo' },
    blurb: 'For exporting GIF / video from the Figma plugin.',
    features: [
      'Everything in Free',
      'Export GIF & WebM',
      'High frame-rate capture',
      'Priority support',
    ],
    cta: 'Go Pro',
    href: 'https://www.figma.com/community/plugin/1203016883447870818',
    highlight: true,
  },
]
</script>

<template>
  <div class="pricing">
    <header class="topbar">
      <SiteLogo />
    </header>

    <div class="head">
      <h1>Simple, fair pricing</h1>
      <p>
        Gradients on the web are free forever. Pay only to export from Figma.
      </p>
      <div class="toggle">
        <button :class="{ on: interval === 'year' }" @click="interval = 'year'">
          Yearly
        </button>
        <button
          :class="{ on: interval === 'month' }"
          @click="interval = 'month'"
        >
          Monthly
        </button>
      </div>
    </div>

    <div class="plans">
      <div
        v-for="plan in plans"
        :key="plan.name"
        class="plan"
        :class="{ highlight: plan.highlight }"
      >
        <h2>{{ plan.name }}</h2>
        <div class="price">{{ plan.price[interval] }}</div>
        <p class="blurb">{{ plan.blurb }}</p>
        <ul>
          <li v-for="f in plan.features" :key="f">{{ f }}</li>
        </ul>
        <a class="cta" :href="plan.href">{{ plan.cta }}</a>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.pricing {
  min-height: 100vh;
  background: var(--sg-black);
  padding: 120px 24px 90px;
}

.topbar {
  position: fixed;
  top: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 30;
}

.head {
  text-align: center;
  max-width: 560px;
  margin: 0 auto 56px;

  h1 {
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: 2.8rem;
  }

  p {
    margin-top: 16px;
    font-size: 0.94rem;
    opacity: 0.65;
  }
}

.toggle {
  display: inline-flex;
  margin-top: 26px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);

  button {
    padding: 7px 18px;
    border-radius: 999px;
    font-size: 0.82rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.6);

    &.on {
      color: #fff;
      background: var(--sg-orange);
    }
  }
}

.plans {
  display: flex;
  gap: 24px;
  justify-content: center;
  flex-wrap: wrap;
  max-width: 760px;
  margin: 0 auto;
}

.plan {
  flex: 1;
  min-width: 280px;
  padding: 32px;
  border-radius: 16px;
  background: #161616;
  border: 1px solid rgba(255, 255, 255, 0.08);

  &.highlight {
    border-color: var(--sg-orange);
  }

  h2 {
    font-size: 1.2rem;
    font-weight: 600;
  }

  .price {
    margin-top: 12px;
    font-size: 2rem;
    font-weight: 600;
  }

  .blurb {
    margin-top: 8px;
    font-size: 0.86rem;
    opacity: 0.6;
  }

  ul {
    margin: 22px 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 11px;

    li {
      font-size: 0.86rem;
      opacity: 0.85;
      padding-left: 22px;
      position: relative;

      &::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--sg-orange);
      }
    }
  }

  .cta {
    display: block;
    text-align: center;
    padding: 11px;
    border-radius: 999px;
    font-size: 0.86rem;
    font-weight: 600;
    color: #fff;
    background: rgba(255, 255, 255, 0.12);
  }

  &.highlight .cta {
    background: var(--sg-orange);
  }
}
</style>
