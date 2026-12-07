import api from '@oj/api'

export default {
  data () {
    return {
      captchaSrc: ''
    }
  },
  watch: {
    '$i18n.locale' () {
      // Las reglas guardan el mensaje ya traducido: al cambiar de idioma sin recargar se rehacen
      // y los campos con error se validan de nuevo para mostrar el texto en el idioma nuevo.
      const fresh = this.$options.data.call(this)
      Object.keys(fresh).forEach(key => {
        if (/^rule/.test(key) && fresh[key] && typeof fresh[key] === 'object') this[key] = fresh[key]
      })
      this.$nextTick(() => {
        Object.keys(this.$refs).forEach(ref => {
          const form = this.$refs[ref]
          if (!form || !Array.isArray(form.fields)) return
          form.fields.forEach(field => {
            if (field.validateState === 'error') field.validate('', () => {})
          })
        })
      })
    }
  },
  methods: {
    validateForm (formName) {
      return new Promise((resolve, reject) => {
        this.$refs[formName].validate(valid => {
          if (!valid) {
            this.$error(this.$t('m.Please_validate_the_error_fields'))
          } else {
            resolve(valid)
          }
        })
      })
    },
    refreshCaptcha (formName) {
      this[formName].captcha = ''
      this.getCaptchaSrc()
    },
    getCaptchaSrc () {
      api.getCaptcha().then(res => {
        this.captchaSrc = res.data.data
      })
    }
  }
}
