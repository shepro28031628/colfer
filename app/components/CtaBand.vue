<template>
  <section class="band cta-band">
    <div class="wrap cta-box rv">
      <div>
        <span class="tag">¿Tienes un evento en mente?</span>
        <h2>Hagamos que suceda</h2>
        <p class="lead" style="margin-top: 14px">Cuéntanos qué necesitas y te enviamos una propuesta a la medida.</p>
      </div>
      <div class="btns">
        <NuxtLink class="btn p" to="/contacto">Cotiza tu evento</NuxtLink>
        <a class="btn g" :href="WHATSAPP_URL" target="_blank" rel="noopener"><WhatsAppIcon width="20" height="20" />WhatsApp</a>
      </div>
    </div>
  </section>
</template>
