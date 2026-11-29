<template>
  <section class="band why">
    <div class="wrap why-g">
      <div class="rv">
        <span class="tag" style="color: #ffd76a">Nuestra diferencia</span>
        <h2>¿Por qué elegirnos?</h2>
        <p class="lead" style="margin-top: 16px">
          Cada montaje lo planeamos, instalamos y operamos con nuestro propio equipo técnico, de principio a fin.
        </p>
      </div>
      <ul class="rv">
        <li v-for="reason in reasons" :key="reason">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6.5" />
          </svg>
          {{ reason }}
        </li>
      </ul>
    </div>
  </section>
</template>
