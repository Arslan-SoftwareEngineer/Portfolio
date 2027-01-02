/* Pauses the CSS animations inside an element while it is off screen (see [data-off] in styles.css).
   Use it as a ref, so the page only spends work on what the visitor can see. */
let io;
export const sleep = (el) => {
  if (!el) return;
  io ??= new IntersectionObserver((list) => { for (const e of list) e.target.toggleAttribute("data-off", !e.isIntersecting); }, { rootMargin: "60px" });
  io.observe(el);
  return () => io.unobserve(el);
};
