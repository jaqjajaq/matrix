import { defineNuxtPlugin } from '#app';
// @ts-expect-error The katex extension doesn't have any types
import renderMathInElement from 'katex/dist/contrib/auto-render.mjs'; 
import 'katex/dist/katex.min.css';

export default defineNuxtPlugin((nuxtApp) => {
  const executeAutoRender = (el: HTMLElement) => {
    renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  };

  nuxtApp.vueApp.directive('math', {
    mounted(el, binding) {
      // 1. Instantly drop the raw LaTeX string into the element container text track
      el.textContent = binding.value ?? '';
      // 2. Compile delimiters safely on client-side mount lines
      executeAutoRender(el);
    },
    updated(el, binding) {
      // 3. Keep quiz canvas text tracking fully reactive across question changes
      if (binding.value !== binding.oldValue) {
        el.textContent = binding.value ?? '';
        executeAutoRender(el);
      }
    }
  });
});