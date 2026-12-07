import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
import contest from './modules/contest'
import api from '@oj/api'
import types from './types'
import i18n from '@/i18n'

Vue.use(Vuex)
const debug = process.env.NODE_ENV !== 'production'
// Último título pedido (refreshDomTitle lo reutiliza al cambiar de idioma).
let lastTitlePayload = null

const rootState = {
  website: {},
  modalStatus: {
    mode: 'login', // or 'register',
    visible: false
  }
}

const rootGetters = {
  'website' (state) {
    return state.website
  },
  'modalStatus' (state) {
    return state.modalStatus
  }
}

const rootMutations = {
  [types.UPDATE_WEBSITE_CONF] (state, payload) {
    state.website = payload.websiteConfig
  },
  [types.CHANGE_MODAL_STATUS] (state, {mode, visible}) {
    if (mode !== undefined) {
      state.modalStatus.mode = mode
    }
    if (visible !== undefined) {
      state.modalStatus.visible = visible
    }
  }
}

const rootActions = {
  getWebsiteConfig ({commit}) {
    api.getWebsiteConf().then(res => {
      commit(types.UPDATE_WEBSITE_CONF, {
        websiteConfig: res.data.data
      })
    }, () => {})  // el aviso ya lo muestra la capa de API
  },
  refreshDomTitle ({dispatch}) {
    // Al cambiar de idioma: el título de la pestaña se vuelve a calcular con el último dato recibido.
    dispatch('changeDomTitle', lastTitlePayload)
  },
  changeModalStatus ({commit}, payload) {
    commit(types.CHANGE_MODAL_STATUS, payload)
  },
  changeDomTitle ({commit, state}, payload) {
    lastTitlePayload = payload
    // Antes de cargar la configuración el atajo es undefined, y el valor de fábrica «oj»
    // no identifica al sitio: en ambos casos se muestra la marca.
    const configured = String(state.website.website_name_shortcut || '').trim()
    const brand = configured && configured.toLowerCase() !== 'oj' ? configured : 'LizardJudge'
    if (payload && payload.title) {
      window.document.title = brand + ' | ' + payload.title
    } else {
      // Los títulos de ruta están en inglés; se traducen si hay clave en el idioma activo.
      const title = state.route.meta.title || ''
      const key = 'm.Route_' + title.replace(/ /g, '_')
      window.document.title = brand + ' | ' + (i18n.te(key) ? i18n.t(key) : title)
    }
  }
}

export default new Vuex.Store({
  modules: {
    user,
    contest
  },
  state: rootState,
  getters: rootGetters,
  mutations: rootMutations,
  actions: rootActions,
  strict: debug
})

export { types }
