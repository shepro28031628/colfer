<script setup lang="ts">
const PHONE_PATH =
  'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z'

const phones = [
  { number: '573118763552', label: '311 876 3552' },
  { number: '573115701626', label: '311 570 1626' },
]

const form = reactive({
  name: '',
  tel: '',
  type: eventTypes[0],
  date: '',
  msg: '',
})

const nameInput = ref<HTMLInputElement>()
const msgInput = ref<HTMLTextAreaElement>()
const showError = ref(false)

// Mensaje prellenado para WhatsApp con los datos del formulario
const sendHref = computed(() => {
  const msg =
    'Hola COLFEK, quiero cotizar un evento.\n\n' +
    `Nombre: ${form.name.trim()}\n` +
    `Teléfono: ${form.tel.trim()}\n` +
    `Tipo de evento: ${form.type}` +
    (form.date ? `\nFecha: ${form.date}` : '') +
    `\n\n${form.msg.trim()}`
  return `${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`
})

function onSend(e: MouseEvent) {
  const missingName = !form.name.trim()
  if (missingName || !form.msg.trim()) {
    e.preventDefault()
    showError.value = true
    ;(missingName ? nameInput.value : msgInput.value)?.focus()
  } else {
    showError.value = false
  }
}
</script>

<template>
  <section class="band contact">
    <div class="wrap">
      <div class="ct-g" style="margin-top: 0">
        <div class="info rv">
          <a v-for="p in phones" :key="p.number" class="ii" :href="`https://wa.me/${p.number}`" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="PHONE_PATH" />
            </svg>
            <div><small>Teléfono / WhatsApp</small><strong>{{ p.label }}</strong></div>
          </a>
          <a class="ii" href="https://www.instagram.com/colfek_sas/" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
            <div><small>Instagram</small><strong>@colfek_sas</strong></div>
          </a>
          <div class="ii">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" />
            </svg>
            <div><small>Ubicación</small><strong>Bogotá D.C. – Colombia</strong></div>
          </div>
          <a class="qr" href="https://wa.me/message/QKJELMCLSJX3J1?src=qr" target="_blank" rel="noopener">
            <div class="qr-box"><WhatsAppQr /></div>
            <div>
              <strong>Escanea y escríbenos</strong>
              <span>Apunta la cámara de tu celular al código para abrir nuestro WhatsApp. En el celular también puedes tocarlo.</span>
            </div>
          </a>
        </div>

        <form class="rv" novalidate @submit.prevent>
          <div class="row">
            <label>Nombre<input ref="nameInput" v-model="form.name" name="nombre" required autocomplete="name" placeholder="Tu nombre"></label>
            <label>Teléfono<input v-model="form.tel" name="telefono" type="tel" autocomplete="tel" placeholder="300 000 0000"></label>
          </div>
          <div class="row">
            <label>Tipo de evento
              <select v-model="form.type" name="tipo">
                <option v-for="t in eventTypes" :key="t">{{ t }}</option>
              </select>
            </label>
            <label>Fecha aproximada<input v-model="form.date" name="fecha" type="date"></label>
          </div>
          <label>¿Qué necesitas?
            <textarea
              ref="msgInput"
              v-model="form.msg"
              name="mensaje"
              required
              placeholder="Ej.: sonido e iluminación para 500 personas, tarima de 8×6 m, pantalla LED…"
            />
          </label>
          <a class="btn p" :href="sendHref" target="_blank" rel="noopener" style="justify-content: center" @click="onSend">
            <WhatsAppIcon width="22" height="22" />Enviar por WhatsApp
          </a>
          <p v-if="showError" class="ok" role="alert" style="display: block; color: #ffb27a">
            Escribe tu nombre y lo que necesitas para enviar la solicitud.
          </p>
          <p class="form-note">Tu mensaje se abre en WhatsApp listo para enviar al equipo de COLFEK.</p>
        </form>
      </div>
    </div>
  </section>
</template>
