<template>
</template>

<script>
  import api from '../../api.js'

  export default {
    mounted () {
      api.logout().then(res => {
        this.$store.dispatch('clearProfile')
        // Una petición de perfil iniciada antes del cierre puede llegar después y
        // volver a marcar la sesión como abierta; se consulta de nuevo ya cerrada.
        this.$store.dispatch('getProfile')
        this.$router.replace({
          path: '/'
        })
      })
    }
  }
</script>
