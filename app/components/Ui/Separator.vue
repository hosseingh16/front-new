<template>
  <div
    class="ui-separator"
    :role="semantic ? 'separator' : undefined"
    :aria-hidden="semantic ? undefined : true"
  >
    <div class="ui-separator__frame">
      <div class="ui-separator__art">
        <img
          v-for="mark in marks"
          :key="mark"
          class="ui-separator__line"
          :class="`ui-separator__line--${mark}`"
          :src="lineUrl"
          width="15.5"
          height="1"
          alt=""
          draggable="false"
        />
        <span
          v-for="plus in pluses"
          :key="plus"
          class="ui-separator__plus"
          :class="`ui-separator__plus--${plus}`"
          >+</span
        >
        <img
          class="ui-separator__circle"
          :src="circleUrl"
          width="30"
          height="30"
          alt=""
          draggable="false"
        />
        <span class="ui-separator__icon">
          <slot>
            <img
              :src="calculatorUrl"
              width="20"
              height="20"
              alt=""
              draggable="false"
            />
          </slot>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import calculatorUrl from "~/assets/vectors/ui-separator/calculator.svg?url";
import circleUrl from "~/assets/vectors/ui-separator/circle.svg?url";
import lineUrl from "~/assets/vectors/ui-separator/line.svg?url";

withDefaults(
  defineProps<{
    semantic?: boolean;
  }>(),
  { semantic: false },
);

const marks = ["a", "b", "c", "d"] as const;
const pluses = ["inner-start", "inner-end", "outer-start", "outer-end"] as const;
</script>

<style scoped>
.ui-separator {
  display: flex;
  justify-content: center;
  width: 100%;
  max-width: 100%;
  container-type: inline-size;
}

.ui-separator__frame {
  display: flex;
  justify-content: center;
  width: min(178px, 100%);
  height: calc(30px * min(1, 100cqi / 178px));
  overflow: hidden;
}

.ui-separator__art {
  position: relative;
  flex: none;
  width: 178px;
  height: 30px;
  transform: scale(min(1, 100cqi / 178px));
  transform-origin: top center;
  user-select: none;
}

.ui-separator__line,
.ui-separator__circle,
.ui-separator__icon img {
  display: block;
  max-width: none;
}

.ui-separator__line,
.ui-separator__circle,
.ui-separator__plus,
.ui-separator__icon {
  position: absolute;
}

.ui-separator__line {
  top: 14.5px;
}

.ui-separator__line--a {
  left: 13.5px;
}

.ui-separator__line--b {
  left: 52px;
}

.ui-separator__line--c {
  left: 109px;
}

.ui-separator__line--d {
  left: 147.5px;
}

.ui-separator__plus {
  margin: 0;
  padding: 0;
  color: var(--color-brand-primary-16);
  font-family: "yekanBakh-regular", sans-serif;
  font-style: normal;
  font-weight: 400;
  text-align: center;
  white-space: nowrap;
}

.ui-separator__plus--inner-start,
.ui-separator__plus--inner-end {
  top: 2px;
  width: 10px;
  height: 25px;
  font-size: 16px;
  line-height: 25px;
}

.ui-separator__plus--inner-start {
  left: 35px;
}

.ui-separator__plus--inner-end {
  left: 131px;
}

.ui-separator__plus--outer-start,
.ui-separator__plus--outer-end {
  top: 4px;
  width: 9px;
  height: 22px;
  font-size: 14px;
  line-height: 22px;
}

.ui-separator__plus--outer-start {
  left: 0;
}

.ui-separator__plus--outer-end {
  left: 169px;
}

.ui-separator__circle {
  top: 0;
  left: 73px;
}

.ui-separator__icon {
  top: 5px;
  left: 78px;
  width: 20px;
  height: 20px;
}

.ui-separator__icon :slotted(img),
.ui-separator__icon :slotted(svg) {
  display: block;
  width: 20px;
  height: 20px;
}
</style>
