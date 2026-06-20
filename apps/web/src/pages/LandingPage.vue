<script setup lang="ts">
import SiteLogo from '../components/SiteLogo.vue'
import HeroSection from '../components/landing/HeroSection.vue'
import GallerySection from '../components/landing/GallerySection.vue'
import MarketingSection from '../components/landing/MarketingSection.vue'
import BrowserMockup from '../components/landing/BrowserMockup.vue'
import InteractionCards from '../components/landing/InteractionCards.vue'
import ExportPanelMockup from '../components/landing/ExportPanelMockup.vue'
</script>

<template>
  <div class="landing">
    <header class="topbar">
      <SiteLogo />
    </header>

    <HeroSection />
    <GallerySection />

    <MarketingSection
      badge="framer"
      title-top="Make live websites"
      title-bottom="on Framer"
      subtitle="Create unique websites on Framer with moving gradients."
      primary-label="Framer Plugin"
      primary-href="https://www.framer.com/marketplace/plugins/shadergradient/"
      secondary-label="Remix Link"
      secondary-href="https://www.framer.com/marketplace/plugins/shadergradient/"
    >
      <BrowserMockup />
    </MarketingSection>

    <MarketingSection
      badge="framer"
      title-top="Make cool interactions"
      title-bottom="on Framer"
      subtitle="Not just as a background, imagine new interactions with gradients."
      primary-label="Framer Plugin"
      primary-href="https://www.framer.com/marketplace/plugins/shadergradient/"
      secondary-label="Remix Link"
      secondary-href="https://www.framer.com/marketplace/plugins/shadergradient/"
    >
      <InteractionCards />
    </MarketingSection>

    <MarketingSection
      badge="figma"
      title-top="Create visuals"
      title-bottom="with Figma Plugin"
      subtitle="Extract moving gradients into webm/gif for more creative visual design."
      accent
      primary-label="Figma Plugin"
      primary-href="https://www.figma.com/community/plugin/1203016883447870818"
      secondary-label="Pricing"
      secondary-href="/pricing"
    >
      <ExportPanelMockup />
    </MarketingSection>

    <footer class="foot">
      <SiteLogo />
      <span>Made for the web — a Vue port of ShaderGradient.</span>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.landing {
  width: 100%;
}

.topbar {
  position: fixed;
  top: 20px;
  left: 0;
  right: 0;
  z-index: 30;
  display: flex;
  justify-content: center;
  pointer-events: none;

  :deep(a) {
    pointer-events: auto;
  }
}

.foot {
  background: var(--sg-black);
  padding: 70px 24px 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  span {
    font-size: 0.8rem;
    opacity: 0.45;
  }
}
</style>
