// Website measurement is inactive for local previews.
if (!['localhost','127.0.0.1',''].includes(location.hostname)) {
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  window.gtag('js',new Date());window.gtag('config','G-3EXLYTNN9G');
  const analytics=document.createElement('script');analytics.async=true;analytics.src='https://www.googletagmanager.com/gtag/js?id=G-3EXLYTNN9G';document.head.append(analytics);
}
(() => {
  'use strict';

  const wrapper = document.querySelector('.gtranslate_wrapper');
  if (!wrapper) return;

  wrapper.classList.add('notranslate');
  wrapper.setAttribute('translate', 'no');

  window.gtranslateSettings = {
    default_language: 'en',
    languages: [
      'ar', 'bg', 'bn', 'cs', 'de', 'el', 'en', 'es', 'fa', 'fi', 'tl', 'fr',
      'iw', 'hi', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'pl', 'ps', 'pt', 'ro',
      'ru', 'sk', 'sr', 'sv', 'th', 'tr', 'uk', 'ur', 'vi', 'zh-CN', 'zh-TW'
    ],
    native_language_names: true,
    detect_browser_language: false,
    wrapper_selector: '.gtranslate_wrapper',
    switcher_horizontal_position: 'right',
    switcher_vertical_position: 'bottom',
    float_switcher_open_direction: 'top'
  };

  const labels = document.createElement('script');
  labels.src = new URL('translation-selector.js?v=2.1-build11', document.currentScript.src).href;
  document.head.append(labels);

  const widget = document.createElement('script');
  widget.src = 'https://cdn.gtranslate.net/widgets/latest/float.js';
  widget.addEventListener('load', () => {
    wrapper.dispatchEvent(new Event('focusin', { bubbles: true }));
  }, { once: true });
  document.head.append(widget);
})();
