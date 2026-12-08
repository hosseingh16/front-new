export default defineNuxtPlugin(() => {
  const direction = usePageDirection();

  useHead(
    computed(() => ({
      htmlAttrs: {
        lang: "fa",
        dir: direction.value,
      },
    })),
  );
});
