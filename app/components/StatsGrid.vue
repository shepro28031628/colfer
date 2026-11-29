<template>
  <div class="stats">
    <div v-for="st in stats" :key="st.title" class="stat">
      <strong>{{ st.title }}</strong><span>{{ st.text }}</span>
    </div>
  </div>
</template>
