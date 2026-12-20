<template>
  <div class="page-background-pattern" aria-hidden="true">
    <img
      class="page-background-pattern__image"
      :src="patternSrc"
      alt=""
      width="1024"
      height="320"
      draggable="false"
      decoding="async"
    />
  </div>
</template>

<script setup lang="ts">
import patternSrc from "~/assets/images/patterns/page-bg-pattern.png";
</script>

<style scoped>
/*
  One supplied tile (1024×320). Viewports narrower than the asset crop the
  center so the mark stays the same size; wider viewports scale it up to the
  page width. The fade is already in the file.
*/
.page-background-pattern {
  --page-bg-pattern-min-width: 64rem;
  /* Dominant color of the supplied image's bottom edge: rgb(249, 249, 250). */
  --page-bg-pattern-color: #f9f9fa;

  pointer-events: none;
  position: absolute;
  z-index: -1;
  inset: 0;
  background-color: var(--page-bg-pattern-color);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  /* Keep the crop centered on RTL pages. */
  direction: ltr;
  overflow: hidden;
}

/* Fill the viewport, including the gutters beside the centered page on large screens. */
.page-background-pattern::before {
  content: "";
  position: fixed;
  z-index: -1;
  inset: 0;
  background-color: var(--page-bg-pattern-color);
}

.page-background-pattern__image {
  display: block;
  flex: none;
  width: max(100%, var(--page-bg-pattern-min-width));
  max-width: none;
  height: auto;
  user-select: none;
}
</style>
