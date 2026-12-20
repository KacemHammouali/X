import keysSrc from '../../js/00-keys.js?raw';
import katexSrc from '../../js/02-katex.min.js?raw';
import katexAutoSrc from '../../js/03-katex-auto.min.js?raw';
import appSrc from '../../js/x-app.js?raw';

function inject(src) {
  var s = document.createElement('script');
  s.text = src;
  document.head.appendChild(s);
}

[keysSrc, katexSrc, katexAutoSrc, appSrc].forEach(inject);
