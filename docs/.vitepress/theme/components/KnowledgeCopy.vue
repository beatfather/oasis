<script setup lang="ts">
import { useEnglish } from '../lang'

const en = useEnglish()
</script>

<template>
  <figure class="knowledge-copy">
    <svg viewBox="0 0 800 300" aria-hidden="true">
      <rect width="800" height="300" fill="#10151c" />
      <line class="ground" x1="48" y1="214" x2="360" y2="214" />
      <line class="ground" x1="440" y1="214" x2="752" y2="214" />
      <line class="split" x1="400" y1="36" x2="400" y2="248" />

      <g class="person" transform="translate(118 214)">
        <circle class="ink" cx="0" cy="-78" r="10" />
        <path class="ink" d="M-9 -64 H9 L7 -28 H-7 Z" />
        <path class="limb" d="M-6 -28 L-12 0 M6 -28 L12 0" />
        <path class="limb" d="M-8 -52 L-22 -40 M8 -52 L18 -58" />
      </g>

      <g class="stack">
        <rect x="188" y="202" width="92" height="12" />
        <rect x="190" y="188" width="88" height="12" />
        <rect x="186" y="174" width="94" height="12" />
        <rect x="191" y="160" width="86" height="12" />
        <rect x="187" y="146" width="92" height="12" />
        <rect x="190" y="132" width="88" height="12" />
        <rect x="188" y="118" width="90" height="12" />
        <rect class="leaf" x="189" y="106" width="88" height="10" />
      </g>
      <text class="label" x="232" y="248" text-anchor="middle">{{ en ? 'Years of schooling' : '多年教育' }}</text>

      <g class="file" transform="translate(470 92)">
        <path class="sheet-body" d="M0 8 Q0 0 8 0 H46 L72 26 V112 Q72 120 64 120 H8 Q0 120 0 112 Z" />
        <path class="fold" d="M46 0 L72 26 H54 Q46 26 46 18 Z" />
        <path class="line" d="M14 48 H56 M14 64 H50 M14 80 H44" />
      </g>
      <g class="file arrived" transform="translate(656 92)">
        <path class="sheet-body" d="M0 8 Q0 0 8 0 H46 L72 26 V112 Q72 120 64 120 H8 Q0 120 0 112 Z" />
        <path class="fold" d="M46 0 L72 26 H54 Q46 26 46 18 Z" />
        <path class="line" d="M14 48 H56 M14 64 H50 M14 80 H44" />
      </g>
      <g class="flying">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="488 118; 488 118; 674 118; 674 118"
          keyTimes="0;0.18;0.48;1"
          dur="7s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0;0;1;1;0;0"
          keyTimes="0;0.1;0.2;0.48;0.62;1"
          dur="7s"
          repeatCount="indefinite"
        />
        <path class="sheet-body" d="M0 6 Q0 0 6 0 H34 L52 18 V78 Q52 84 46 84 H6 Q0 84 0 78 Z" />
        <path class="fold" d="M34 0 L52 18 H40 Q34 18 34 12 Z" />
      </g>
      <text class="label" x="600" y="248" text-anchor="middle">{{ en ? 'Copy a file' : '复制文件' }}</text>
    </svg>
    <figcaption>
      {{ en ? 'Once knowledge is encoded, copies do not have to be made from scratch.' : '知识写成文件后，每一份副本不必从头做起。' }}
    </figcaption>
  </figure>
</template>

<style scoped>
.knowledge-copy {
  margin: 1.15rem 0 1.5rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  background: #10151c;
}

.knowledge-copy svg {
  display: block;
  width: 100%;
  height: auto;
}

.ground,
.limb {
  fill: none;
  stroke: rgba(232, 226, 214, 0.5);
  stroke-width: 1.6;
  stroke-linecap: round;
}

.split {
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 1;
}

.ink {
  fill: #f3efe6;
}

.stack rect {
  fill: #d7d1c5;
}

.stack rect:nth-child(odd) {
  fill: #c4a15a;
}

.leaf {
  fill: #f3efe6;
  transform-box: fill-box;
  transform-origin: 0% 50%;
  animation: turn 7s ease-in-out infinite;
}

.sheet-body {
  fill: #f3efe6;
}

.fold {
  fill: #e6a817;
}

.line {
  fill: none;
  stroke: rgba(16, 21, 28, 0.35);
  stroke-width: 2;
  stroke-linecap: round;
}

.label {
  fill: rgba(243, 239, 230, 0.78);
  font-size: 16px;
  letter-spacing: 0.12em;
}

figcaption {
  margin: 0;
  padding: 0.55rem 0.95rem 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  color: rgba(243, 239, 230, 0.74);
  font-size: 0.88rem;
  line-height: 1.55;
}

@keyframes turn {
  0%,
  62%,
  100% {
    transform: scaleX(1);
  }
  82% {
    transform: scaleX(0.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .leaf {
    animation: none;
  }

  .flying {
    display: none;
  }
}
</style>
