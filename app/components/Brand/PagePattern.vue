<template>
  <div
    class="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <div class="absolute inset-0" :style="layerStyle" />
  </div>
</template>

<script setup lang="ts">
import tileUrl from "~/assets/vectors/brand/pattern-tile.svg";

const props = withDefaults(
  defineProps<{
    color?: string;
    opacity?: number;
    tileWidth?: number;
    tileHeight?: number;
  }>(),
  {
    color: "#2B2F44",
    opacity: 0.12,
    tileWidth: 69.47,
    tileHeight: 70,
  },
);

const layerStyle = computed(() => {
  const size = `${props.tileWidth}px ${props.tileHeight}px`;
  const offset = `${props.tileWidth / 2}px ${props.tileHeight / 2}px`;

  return {
    backgroundColor: props.color,
    opacity: String(props.opacity),
    maskImage: `url("${tileUrl}"), url("${tileUrl}")`,
    maskSize: `${size}, ${size}`,
    maskPosition: `0 0, ${offset}`,
    maskRepeat: "repeat",
    "-webkit-mask-image": `url("${tileUrl}"), url("${tileUrl}")`,
    "-webkit-mask-size": `${size}, ${size}`,
    "-webkit-mask-position": `0 0, ${offset}`,
    "-webkit-mask-repeat": "repeat",
  };
});
</script>
