var e=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),t=function(e){return`/Portfolio/`+e},n={},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=function(o,s,c){let l=Promise.resolve();if(s&&s.length>0){let o,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(s.map(s=>{s=t(s,c);let l=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}(s),u=i(l);return a(n,l.href,()=>{if(o===void 0){o={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];o.all.add(n.href),n.rel===`stylesheet`&&o.styles.add(n.href)}}let t=u?o.styles:o.all,n=u?r[l.href]:void 0;if(!n&&t.has(l.href))return;let i=document.createElement(`link`);if(i.rel=u?`stylesheet`:e,u||(i.as=`script`),i.crossOrigin=``,i.href=l.href,d&&i.setAttribute(`nonce`,d),n&&delete r[l.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),u)return new Promise((e,t)=>{let n=a=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),a.type===`error`?(r[l.href]=i,t(Error(`Unable to preload CSS for ${l}`))):e(a)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(e=>{for(let t of e||[])t.status===`rejected`&&u(t.reason);return o().catch(u)})},s=1600,c=900,l=1200;function u({canvas:e,fallback:t,frame:n,slider:r}){let i=document.createElement(`canvas`);i.width=s,i.height=c;let a=i.getContext(`2d`);a&&(a.fillStyle=`#0b0a0c`,a.fillRect(0,0,s,c));let u=i,d=i,f=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,p=.5,m=3.6,h=p,g=h,_=!f,v=!1,y=!1,b=0,x=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,S=e=>p+-.44*x(Math.min(1,e/m)),C=null,w=t.getContext(`2d`);function T(e){if(!w)return;let t=Math.round(s*e);w.clearRect(0,0,s,c),w.drawImage(u,0,0,s,c),w.save(),w.beginPath(),w.rect(t,0,s-t,c),w.clip(),w.drawImage(d,0,0,s,c),w.restore();let n=w.createLinearGradient(t-90,0,t+90,0);n.addColorStop(0,`rgba(255,61,119,0)`),n.addColorStop(.5,`rgba(255,61,119,0.5)`),n.addColorStop(1,`rgba(255,61,119,0)`),w.fillStyle=n,w.fillRect(t-90,0,180,c),w.fillStyle=`#ff3d77`,w.fillRect(t-3,0,6,c)}T(h);function E(){f&&(h=g,T(h))}function D(e){let t=n.getBoundingClientRect(),i=(e-t.left)/t.width;g=Math.max(.03,Math.min(.97,i)),r.value=String(Math.round(g*100)),E()}let O,k=!1;function A(){O!==void 0&&(clearTimeout(O),O=void 0)}function j(){f||y||b>=m||(A(),O=window.setTimeout(()=>{O=void 0,k||y||document.activeElement===r||(_=!0)},l))}let M=e=>e===`mouse`||e===`pen`;n.querySelectorAll(`[data-reveal]`).forEach(e=>{e.addEventListener(`pointerdown`,e=>e.stopPropagation()),e.addEventListener(`click`,()=>{y=!0,_=!1,A(),g=e.dataset.reveal===`before`?.97:.03,r.value=String(Math.round(g*100)),E()})}),n.addEventListener(`pointerdown`,e=>{v=!0,y=!0,_=!1,A(),D(e.clientX);try{n.setPointerCapture(e.pointerId)}catch{}}),n.addEventListener(`pointermove`,e=>{v&&D(e.clientX)});let N=e=>{v&&(v=!1,M(e.pointerType)||j())};window.addEventListener(`pointerup`,N),window.addEventListener(`pointercancel`,N),n.addEventListener(`pointerenter`,e=>{M(e.pointerType)&&(k=!0,_=!1,A())}),n.addEventListener(`pointerleave`,e=>{M(e.pointerType)&&(k=!1,v||j())}),r.addEventListener(`input`,()=>{y=!0,_=!1,A(),g=Number(r.value)/100,E()}),r.addEventListener(`focus`,()=>{_=!1,A()}),r.addEventListener(`blur`,()=>{v||j()});let P=!1;new IntersectionObserver(e=>{for(let t of e)P=t.isIntersecting},{rootMargin:`200px`}).observe(n);let F=0;if(window.addEventListener(`scroll`,()=>{F=performance.now()+140},{passive:!0}),!f){let e=performance.now(),t=()=>{let n=performance.now();!P||n<F?(e=n,requestAnimationFrame(t)):(_&&(b+=Math.min(n-e,50)/1e3,g=S(b),b>=m&&(_=!1),r.value=String(Math.round(Math.max(.03,Math.min(.97,g))*100))),e=n,h+=(g-h)*.1,C?C.render(h):T(h),requestAnimationFrame(t))};requestAnimationFrame(t)}function I(e){u=e.before,d=e.after,C?.swap(u,d),f?T(h):(A(),h=g=p,r.value=`50`,y=!1,b=0,_=!0,C||T(h))}if(f)return I;let L=async()=>{try{let t=await o(()=>import(`./three.module.DgPU_9Qh.js`),[]),r=e.getContext(`webgl2`)??e.getContext(`webgl`);if(!r)return;let i=new t.WebGLRenderer({canvas:e,context:r,antialias:!1,alpha:!1,powerPreference:`low-power`});i.setPixelRatio(1),i.setSize(s,c,!1);let a=new t.Scene,l=new t.OrthographicCamera(-.5,.5,.5,-.5,0,1),f=e=>{let n=new t.Texture(e);return n.colorSpace=t.SRGBColorSpace,n.minFilter=t.LinearFilter,n.generateMipmaps=!1,n.needsUpdate=!0,n},p=f(u),m=f(d),g=new t.ShaderMaterial({uniforms:{uA:{value:p},uB:{value:m},uSplit:{value:h},uTime:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
          }
        `,fragmentShader:`
          precision highp float;
          varying vec2 vUv;
          uniform sampler2D uA;
          uniform sampler2D uB;
          uniform float uSplit;
          uniform float uTime;

          // cheap value noise
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }

          void main() {
            // ragged dissolve edge instead of a hard wipe
            float n = noise(vUv * vec2(9.0, 5.0) + uTime * 0.06);
            float edge = uSplit + (n - 0.5) * 0.055;
            float d = vUv.x - edge;

            // width of the transition band
            float band = 0.045;
            float m = smoothstep(-band, band, d);

            // pixels near the seam get pulled and colour-split
            float pull = exp(-abs(d) * 26.0);
            vec2 uvA = vUv + vec2(pull * 0.02, 0.0);
            vec2 uvB = vUv - vec2(pull * 0.02, 0.0);

            vec3 a = texture2D(uA, uvA).rgb;
            vec3 b;
            b.r = texture2D(uB, uvB + vec2(pull * 0.006, 0.0)).r;
            b.g = texture2D(uB, uvB).g;
            b.b = texture2D(uB, uvB - vec2(pull * 0.006, 0.0)).b;

            vec3 col = mix(a, b, m);

            // magenta glow along the seam
            float glow = exp(-abs(d) * 38.0);
            col += vec3(1.0, 0.24, 0.47) * glow * 0.55;

            gl_FragColor = vec4(col, 1.0);
          }
        `}),_=new t.Mesh(new t.PlaneGeometry(1,1),g);a.add(_),C={render(e){g.uniforms.uSplit.value=e,g.uniforms.uTime.value=performance.now()/1e3,i.render(a,l)},swap(e,t){p.dispose(),m.dispose(),p=f(e),m=f(t),g.uniforms.uA.value=p,g.uniforms.uB.value=m},dispose(){g.dispose(),_.geometry.dispose(),p.dispose(),m.dispose(),i.dispose()}},C.render(h),n.classList.add(`transformer__frame--gl`),window.addEventListener(`pagehide`,()=>{C?.dispose(),C=null,n.classList.remove(`transformer__frame--gl`)}),e.addEventListener(`webglcontextlost`,()=>{C=null,n.classList.remove(`transformer__frame--gl`)})}catch{C=null}},R=window.requestIdleCallback??(e=>setTimeout(e,900)),z=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(z.disconnect(),R(()=>void L()))},{rootMargin:`200px`});return z.observe(n),I}var d=document.getElementById(`tx-canvas`),f=document.getElementById(`tx-fallback`),p=document.getElementById(`tx-frame`),m=document.getElementById(`tx-slider`);if(d&&f&&p&&m){let e=function(e){let t=null,n,r=()=>requestAnimationFrame(()=>{t=u(e),n!==void 0&&t(n)});return document.readyState===`complete`?r():window.addEventListener(`load`,r,{once:!0}),{setPair(e){t?t(e):n=e}}}({canvas:d,fallback:f,frame:p,slider:m}),t=p.closest(`figure`),n=t.dataset.base??``,r=[...t.querySelectorAll(`.transformer__btn`)],i=[...t.querySelectorAll(`.transformer__now [data-for]`)],a=new Map,o=async e=>{let t=new Image;return t.decoding=`async`,t.src=e,await t.decode(),t},s=e=>{let t=a.get(e);return t||((t=Promise.all([o(`${n}/images/relaunch/${e}-before.webp`),o(`${n}/images/relaunch/${e}-after.webp`)])).catch(()=>a.delete(e)),a.set(e,t)),t},c=r[0]?.dataset.key??``,l=``,h=``,g=e=>{for(let t of r)t.setAttribute(`aria-pressed`,String(t.dataset.key===e));for(let t of i)t.hidden=t.dataset.for!==e},_=async n=>{let r=n.dataset.key??``;if(r&&r!==l){l=r,g(r),t.classList.add(`is-loading`);try{let[t,i]=await s(r);if(l!==r)return;e.setPair({before:t,after:i}),h=r,d.setAttribute(`aria-label`,n.dataset.alt??``)}catch{l===r&&(l=h,g(h||r))}finally{(l===r||l===h)&&t.classList.remove(`is-loading`)}}};for(let e of r){e.addEventListener(`click`,()=>void _(e));let t=()=>{let t=e.dataset.key;t&&s(t).catch(()=>{})};e.addEventListener(`pointerenter`,t,{once:!0}),e.addEventListener(`focus`,t,{once:!0})}let v=()=>{let e=r.find(e=>e.dataset.key===c);e&&!l&&_(e)};document.readyState===`complete`?v():window.addEventListener(`load`,v,{once:!0})}