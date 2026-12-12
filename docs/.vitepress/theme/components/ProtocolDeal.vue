<script setup lang="ts">
import { useEnglish } from '../lang'

const en = useEnglish()
</script>

<template>
  <figure class="protocol-deal">
    <svg viewBox="0 0 800 300" aria-hidden="true">
      <rect width="800" height="300" fill="#10151c" />
      <line class="ground" x1="48" y1="206" x2="752" y2="206" />

      <g class="person" transform="translate(150 206)">
        <circle class="ink" cx="0" cy="-78" r="10" />
        <path class="ink" d="M-9 -64 H9 L7 -28 H-7 Z" />
        <path class="limb" d="M-6 -28 L-12 0 M6 -28 L12 0" />
        <rect class="crate" x="16" y="-46" width="22" height="16" />
      </g>

      <g class="person" transform="translate(650 206)">
        <circle class="ink" cx="0" cy="-78" r="10" />
        <path class="ink" d="M-9 -64 H9 L7 -28 H-7 Z" />
        <path class="limb" d="M-6 -28 L-12 0 M6 -28 L12 0" />
        <rect class="crate" x="-38" y="-46" width="22" height="16" />
      </g>

      <g class="broker" transform="translate(400 168)">
        <circle class="broker-ink" cx="0" cy="-52" r="8" />
        <path class="broker-ink" d="M-7 -42 H7 L5 -16 H-5 Z" />
        <path class="broker-limb" d="M-5 -16 L-9 0 M5 -16 L9 0" />
        <text class="broker-label" x="0" y="22" text-anchor="middle">{{ en ? 'Personal guarantee' : '找人担保' }}</text>
      </g>

      <g class="protocol" transform="translate(400 118)">
        <rect class="card" x="-78" y="-46" width="156" height="92" rx="8" />
        <path class="rule" d="M-52 -16 H28 M-52 2 H18 M-52 20 H8" />
        <path class="check" d="M36 -8 L46 4 L64 -16" />
        <text class="label" x="0" y="64" text-anchor="middle">{{ en ? 'Protocol' : '协议' }}</text>
      </g>

      <text class="label price-name" x="292" y="252" text-anchor="end">{{ en ? 'Trading cost' : '交易成本' }}</text>
      <g transform="translate(308 242)">
        <rect class="price-track" width="196" height="8" rx="4" />
        <rect class="price-fill" width="196" height="8" rx="4" />
      </g>
    </svg>
    <figcaption>
      {{ en ? 'The platform holds the money and pays the seller after the buyer confirms delivery.' : '平台先保管货款，买家确认收货后再给卖家。' }}
    </figcaption>
  </figure>
</template>

<style scoped>
.protocol-deal {
  margin: 1.15rem 0 1.5rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  background: #10151c;
}

.protocol-deal svg {
  display: block;
  width: 100%;
  height: auto;
}

.ground,
.limb,
.broker-limb {
  fill: none;
  stroke: rgba(232, 226, 214, 0.5);
  stroke-width: 1.6;
  stroke-linecap: round;
}

.ink {
  fill: #f3efe6;
}

.crate {
  fill: none;
  stroke: #e6a817;
  stroke-width: 1.6;
}

.broker {
  animation: leave 8s ease-in-out infinite;
}

.broker-ink {
  fill: #8a8478;
}

.broker-label,
.label {
  fill: rgba(243, 239, 230, 0.78);
  font-size: 15px;
  letter-spacing: 0.14em;
}

.broker-label {
  fill: rgba(138, 132, 120, 0.95);
  font-size: 13px;
}

.card {
  fill: #161c26;
  stroke: #e6a817;
  stroke-width: 1.6;
}

.rule {
  fill: none;
  stroke: rgba(243, 239, 230, 0.55);
  stroke-width: 2;
  stroke-linecap: round;
}

.check {
  fill: none;
  stroke: #e6a817;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.price-track {
  fill: rgba(255, 255, 255, 0.08);
}

.price-fill {
  fill: #e6a817;
  transform-box: fill-box;
  transform-origin: 0% 50%;
  animation: cheapen 8s ease-in-out infinite;
}

figcaption {
  margin: 0;
  padding: 0.55rem 0.95rem 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  color: rgba(243, 239, 230, 0.74);
  font-size: 0.88rem;
  line-height: 1.55;
}

@keyframes leave {
  0%,
  18% {
    opacity: 1;
  }
  42%,
  82% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@keyframes cheapen {
  0%,
  18% {
    transform: scaleX(1);
  }
  42%,
  82% {
    transform: scaleX(0.42);
  }
  100% {
    transform: scaleX(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .broker,
  .price-fill {
    animation: none;
  }

  .broker {
    opacity: 0;
  }

  .price-fill {
    transform: scaleX(0.42);
  }
}
</style>
