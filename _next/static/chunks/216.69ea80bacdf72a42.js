"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[216],{4216:(e,t,o)=>{o.d(t,{mountProfileNacre:()=>a});var i=o(4796),n=o(6691);let r=`
varying vec2 uvCard;
void main() {
  uvCard = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`,l=`
varying vec2 uvCard;
uniform vec2 size;
uniform vec2 tilt;
uniform float hoverLight;
uniform int finish;
const vec3 ivory = vec3(.982, .973, .953);
const vec3 peach = vec3(.931, .817, .793);
const vec3 opal = vec3(.765, .857, .889);

// Growth lines stay attached to the card. Light moves across their relief.
float strata(vec2 p) {
  return p.x + .36 * p.y + .095 * sin(5.1 * p.y + 1.2 * p.x)
       + .026 * sin(9.4 * p.y - p.x);
}
float ribbon(float distanceToLight, float width) {
  float d = distanceToLight / width;
  return exp(-d * d);
}
vec3 pearlTint(float phase) {
  return mix(peach, opal, .5 + .5 * sin(phase));
}
void main() {
  vec2 p = vec2(uvCard.x, 1. - uvCard.y);
  vec2 pixel = (p - .5) * size;
  // Distance to the rounded perimeter in CSS pixels, including its corners.
  vec2 q = abs(pixel) - .5 * size + 12.;
  float edge = 12. - length(max(q, 0.)) - min(max(q.x, q.y), 0.);
  float angle = dot(tilt, vec2(.19, -.10));
  float sweep = p.x + .47 * p.y + .12 * sin(3.8 * p.y) - angle;
  vec3 color = ivory;
  float opacity = 1.;
  if (finish == 0) {
    float glow = ribbon(sweep - .84, .20);
    float blush = ribbon(sweep - .57, .25);
    color = mix(ivory, peach, .36 * blush);
    color = mix(color, opal, .48 * ribbon(sweep - 1.06, .17));
    color = mix(color, vec3(1., .998, .985), .83 * glow);
    color -= .015 * smoothstep(.3, 1., length(p - vec2(.22, .26)));
  } else if (finish == 1) {
    float layer = strata(p);
    float exposed = smoothstep(.35, 1.15, layer);
    float bands = .5 + .5 * sin(40. * layer + .9 * sin(18. * layer));
    float reflection = ribbon(layer - .88 - angle, .30);
    color = mix(ivory, pearlTint(layer * 21. + angle * 9.), exposed * (.29 + .38 * reflection));
    color += exposed * (.032 * bands + .038 * pow(bands, 9.) - .026);
    color = mix(color, vec3(1.), .38 * ribbon(layer - 1.04 - angle, .083));
  } else if (finish == 2) {
    // Sample the same pearly backing through a beveled edge. Only the
    // perimeter offsets that sampling position; the text is a separate layer.
    float bevel = 1. - smoothstep(1., 11., edge);
    vec2 inward = -normalize(pixel + vec2(.001));
    vec2 backing = p + inward * bevel * .09 + tilt * .017;
    float vein = strata(backing);
    color = mix(ivory, opal, .19 + .25 * smoothstep(.25, 1.2, vein));
    color = mix(color, peach, .26 * ribbon(vein - .83, .17));
    float glint = ribbon(sweep - .78, .11);
    color += .062 * glint;
    float incidence = dot(inward, normalize(vec2(.75, .8) + tilt * .55));
    color += bevel * (.050 * incidence - .025);
    color += .12 * ribbon(edge - 2.2 - incidence, 1.15);
    color -= .056 * ribbon(edge - 5. + 1.8 * incidence, 1.7);
    opacity = .19 + .12 * glint + .43 * bevel;
    // Light gathers along a section of the bevel, leaving the clear centre open.
    vec2 lightDirection = vec2(-.58, -.82) + tilt * 1.28;
    float edgeFacing = dot(-inward, lightDirection) * inversesqrt(.10 + dot(lightDirection, lightDirection));
    float litEdge = smoothstep(-.22, .96, edgeFacing);
    float edgeLight = hoverLight * litEdge * exp(-max(edge, 0.) / 15.);
    float lip = ribbon(edge - 3., 1.8);
    vec3 edgeTint = mix(opal, peach, .5 + .42 * tilt.x);
    color = mix(color, edgeTint, edgeLight * .74);
    color = mix(color, vec3(1.), edgeLight * lip * .94);
    opacity += edgeLight * (.24 + .10 * lip);
    float paneLight = ribbon(sweep - .72, .16) * hoverLight;
    color = mix(color, vec3(1.), paneLight * .65);
    opacity += .06 * paneLight;
  } else {
    // Two scales of reflection: a soft glow within the nacre and a tighter
    // reflection on its polished surface. The whole sheet shares one curvature.
    vec2 bend = (p - vec2(.36, .32)) * vec2(.78, .64);
    float grain = sin(p.x * 25. + 4. * sin(8. * p.y)) * sin(p.y * 27. + 2. * sin(9. * p.x));
    vec3 normal = normalize(vec3(bend + .009 * grain, 1.));
    vec3 halfLight = normalize(vec3(vec2(-.14, -.12) + tilt * .17, 1.));
    float facing = max(dot(normal, halfLight), 0.);
    float glow = pow(facing, 15.);
    float overtone = .5 + .5 * sin(11. * bend.x + 6. * bend.y - angle * 8. + .12 * grain);
    color = mix(vec3(.83, .81, .81), mix(peach, opal, overtone), .32);
    color = mix(color, ivory, .30 + .63 * glow);
    // A curved strip of reflected studio light reveals the pearl's outer layer.
    float rimPath = p.x + .52 * p.y - .28 * p.y * p.y - angle * .62;
    float outerGlow = ribbon(rimPath - 1.03, .17);
    color = mix(color, mix(opal, peach, overtone), .31 * outerGlow);
    color = mix(color, vec3(.998, .994, .977), .46 * ribbon(rimPath - 1.08, .055));
    color = mix(color, vec3(1., .999, .984), .93 * pow(facing, 140.));
    // A broad, tinted return under a narrower softbox reflection.
    float path = bend.x + .48 * bend.y + .52 * bend.y * bend.y - angle * .84;
    float underglow = ribbon(path - .14, .22) * hoverLight;
    color = mix(color, pearlTint(8. * path + 3. * tilt.x), .32 * underglow);
    float lustre = ribbon(path - .10, .080) * (.70 + .30 * facing);
    color = mix(color, vec3(1., .995, .979), .76 * lustre * hoverLight);
  }
  gl_FragColor = vec4(clamp(color, 0., 1.), opacity);
}`;function a(e,t,o){let a=new i.JeP({canvas:e,alpha:"opal-glass"===o,premultipliedAlpha:!1,antialias:!1,powerPreference:"low-power"});a.setPixelRatio(Math.min(devicePixelRatio,1.5));let c=new n.I9Y,s=new n.I9Y,p=new n.I9Y,d={value:0},v=new n.BKk({vertexShader:r,fragmentShader:l,uniforms:{size:{value:c},tilt:{value:s},hoverLight:d,finish:{value:["pearl-satin","nacre-layers","opal-glass","pearl-lustre"].indexOf(o)}},depthTest:!1,depthWrite:!1}),h=new n.bdM(2,2),g=new n.Z58,f=new n.eaF(h,v);f.frustumCulled=!1,g.add(f);let m=new n.i7d,u=matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),b=0,x=0,w=0;function y(t){if(b=0,a.getContext().isContextLost()||!c.x||!c.y)return;let o=x?Math.min(t-x,64):16;x=t,s.lerp(p,1-Math.exp(-o/95));let i=w?150:245;d.value+=(w-d.value)*(1-Math.exp(-o/i));let n=s.distanceToSquared(p)>1e-5||Math.abs(w-d.value)>.002;n||(s.copy(p),d.value=w,x=0),a.render(g,m),e.dataset.ready="",n&&L()}function L(){b||(b=requestAnimationFrame(y))}function E(){let{clientWidth:t,clientHeight:o}=e;c.set(t,o),a.setSize(t,o,!1),L()}function C(e){if(!u.matches||"mouse"!==e.pointerType)return;let i=t.getBoundingClientRect();w=+("opal-glass"===o||"pearl-lustre"===o),p.set(2*(e.clientX-i.left)/i.width-1,2*(e.clientY-i.top)/i.height-1),L()}function T(){p.set(0,0),w=0,u.matches||(s.set(0,0),d.value=0),L()}function z(){delete e.dataset.ready}let P=new ResizeObserver(E);return P.observe(e),E(),e.addEventListener("webglcontextlost",z),e.addEventListener("webglcontextrestored",L),t.addEventListener("pointerenter",C),t.addEventListener("pointermove",C),t.addEventListener("pointerleave",T),u.addEventListener("change",T),()=>{P.disconnect(),cancelAnimationFrame(b),e.removeEventListener("webglcontextlost",z),e.removeEventListener("webglcontextrestored",L),t.removeEventListener("pointerenter",C),t.removeEventListener("pointermove",C),t.removeEventListener("pointerleave",T),u.removeEventListener("change",T),delete e.dataset.ready,h.dispose(),v.dispose(),a.dispose(),a.forceContextLoss()}}}}]);