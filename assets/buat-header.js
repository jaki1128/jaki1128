// Header profile: soft color mist + liquid glass panel. Usage: node assets/buat-header.js assets
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const NAMA = 'Dzaky Adiwangsa', SAPA = 'Hi, thanks for stopping by.';
const SANS = `-apple-system,BlinkMacSystemFont,'SF Pro Display','Segoe UI Variable Display','Segoe UI','Helvetica Neue',Arial,sans-serif`;
const W = 1000, H = 280, K = { x: 200, y: 52, w: 600, h: 176, r: 40 };

function kaca(t) {
  const terang = t === 'light';
  const p = terang
    ? { bg1: '#f3f6fa', bg2: '#e4ebf2', c: ['#8fb4ea', '#a9d1b4', '#f0cfa3', '#b9d6f2'], op: .85,
        isi: 'rgba(255,255,255,.34)', tepi1: 'rgba(255,255,255,.95)', tepi2: 'rgba(255,255,255,.15)', tepi3: 'rgba(255,255,255,.7)',
        kilap: .55, rim: .8, bayang: 'rgba(40,60,90,.16)', n: '#16202b', s: '#4f5d6c', kemilau: .5 }
    : { bg1: '#101720', bg2: '#0a0f15', c: ['#2d5488', '#2b5a48', '#6a5233', '#22466a'], op: .95,
        isi: 'rgba(255,255,255,.05)', tepi1: 'rgba(255,255,255,.42)', tepi2: 'rgba(255,255,255,.04)', tepi3: 'rgba(255,255,255,.22)',
        kilap: .14, rim: .2, bayang: 'rgba(0,0,0,.45)', n: '#eef3f8', s: '#9aa8b6', kemilau: .16 };
  const bercak = kls => `<circle class="a" cx="230" cy="70" r="130" fill="${p.c[0]}"/><circle class="b" cx="780" cy="210" r="150" fill="${p.c[1]}"/>`
    + `<circle class="c" cx="540" cy="20" r="110" fill="${p.c[2]}"/><circle class="e" cx="420" cy="250" r="95" fill="${p.c[3]}"/>`;
  const kartu = `<rect x="${K.x}" y="${K.y}" width="${K.w}" height="${K.h}" rx="${K.r}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<clipPath id="luar"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<clipPath id="kartu">${kartu}</clipPath>
<linearGradient id="dasar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient>
<filter id="kabut" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="46"/></filter>
<filter id="cair" x="-20%" y="-20%" width="140%" height="140%">
 <feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="2" seed="7" result="riak">
  <animate attributeName="baseFrequency" dur="18s" values="0.006 0.012;0.009 0.008;0.006 0.012" repeatCount="indefinite"/></feTurbulence>
 <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="buram"/>
 <feDisplacementMap in="buram" in2="riak" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="bayang" x="-20%" y="-30%" width="140%" height="170%"><feGaussianBlur stdDeviation="16"/></filter>
<linearGradient id="tepi" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${p.tepi1}"/><stop offset=".55" stop-color="${p.tepi2}"/><stop offset="1" stop-color="${p.tepi3}"/></linearGradient>
<linearGradient id="dalam" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="${p.rim}"/></linearGradient>
<radialGradient id="cahaya" cx=".22" cy="0" r=".7"><stop offset="0" stop-color="#fff" stop-opacity="${p.kilap}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="kilap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${p.kilap}"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="kemilau" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="${p.kemilau}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>
<style>
.a{animation:a 16s ease-in-out infinite alternate}.b{animation:b 20s ease-in-out infinite alternate}
.c{animation:c 24s ease-in-out infinite alternate}.e{animation:e 19s ease-in-out infinite alternate}
@keyframes a{to{transform:translate(210px,40px)}}@keyframes b{to{transform:translate(-240px,-30px)}}
@keyframes c{to{transform:translate(150px,50px)}}@keyframes e{to{transform:translate(220px,-60px)}}
.sapu{animation:sapu 9s cubic-bezier(.45,0,.2,1) infinite 1.2s}
@keyframes sapu{0%{transform:translateX(-420px) skewX(-18deg)}45%,100%{transform:translateX(760px) skewX(-18deg)}}
.naik{animation:naik 1.4s cubic-bezier(.2,.7,.2,1) both}@keyframes naik{from{opacity:0;transform:translateY(12px) scale(.985)}}
text{font-family:${SANS}}.n{font-size:54px;font-weight:600;letter-spacing:-1.3px;fill:${p.n}}.s{font-size:18px;fill:${p.s};letter-spacing:.2px}
</style>
<g clip-path="url(#luar)">
 <rect width="${W}" height="${H}" fill="url(#dasar)"/>
 <g filter="url(#kabut)" opacity="${p.op}">${bercak()}</g>
 <g class="naik">
  <rect x="${K.x + 14}" y="${K.y + 26}" width="${K.w - 28}" height="${K.h - 8}" rx="${K.r}" fill="${p.bayang}" filter="url(#bayang)"/>
  <g clip-path="url(#kartu)">
   <rect x="${K.x}" y="${K.y}" width="${K.w}" height="${K.h}" fill="url(#dasar)"/>
   <g filter="url(#cair)" opacity="${p.op}">${bercak()}</g>
   <rect x="${K.x}" y="${K.y}" width="${K.w}" height="${K.h}" fill="${p.isi}"/>
   <rect x="${K.x}" y="${K.y}" width="${K.w}" height="${K.h}" fill="url(#kilap)"/>
   <rect x="${K.x}" y="${K.y}" width="${K.w}" height="${K.h}" fill="url(#cahaya)"/>
   <rect class="sapu" x="${K.x}" y="${K.y - 20}" width="140" height="${K.h + 40}" fill="url(#kemilau)"/>
  </g>
  <rect x="${K.x + .75}" y="${K.y + .75}" width="${K.w - 1.5}" height="${K.h - 1.5}" rx="${K.r - .75}" fill="none" stroke="url(#tepi)" stroke-width="1.5"/>
  <rect x="${K.x + 4}" y="${K.y + 4}" width="${K.w - 8}" height="${K.h - 8}" rx="${K.r - 4}" fill="none" stroke="url(#dalam)" stroke-width="2"/>
  <text class="n" x="500" y="${K.y + 92}" text-anchor="middle">${NAMA}</text>
  <text class="s" x="500" y="${K.y + 130}" text-anchor="middle">${SAPA}</text>
 </g>
</g></svg>`;
}
for (const t of ['light', 'dark']) fs.writeFileSync(path.join(OUT, `header-${t}.svg`), kaca(t));
console.log('ok');
