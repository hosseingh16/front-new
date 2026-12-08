export type PageDirection = "rtl" | "ltr";

/** Document direction when a page does not set `direction` in definePageMeta. */
export const defaultPageDirection: PageDirection = "rtl";

/**
 * Direction for the current route.
 * Set it per page with `definePageMeta({ direction: "rtl" })`.
 * Pages that omit it inherit `defaultPageDirection`.
 */
export function usePageDirection() {
  const route = useRoute();

  return computed<PageDirection>(() => {
    const direction = route.meta.direction;
    return direction === "ltr" || direction === "rtl"
      ? direction
      : defaultPageDirection;
  });
}

declare module "#app" {
  interface PageMeta {
    direction?: PageDirection;
  }
}
