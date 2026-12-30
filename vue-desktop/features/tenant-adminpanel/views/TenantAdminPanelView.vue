<script setup lang="ts">
import { computed, onUnmounted, useTemplateRef, watchEffect } from 'vue'

import AppLayout from '@/commons/components/AppLayout.vue'
import { subscribeLogout } from '@/commons/composables/useLogout'
import { hideLoading, showLoading } from '@/commons/composables/useReportPanel'
import { API_PATH } from '@/commons/config/api'
import { t } from '@/commons/i18n/i18n'

const title = computed(() => t('TENANTADMINPANELWEBCLIENT/HEADING_BROWSER_TAB'))
const frame = useTemplateRef<HTMLIFrameElement>('frame')
const frameUrl = import.meta.env.DEV ? '/adminpanel/' : `${API_PATH}adminpanel/`

watchEffect(() => {
  document.title = title.value
})

let finishPanelLogout: (() => void) | undefined
const unsubscribeLogout = subscribeLogout(({ logoutPromises }) => {
  const frameWindow = frame.value?.contentWindow
  if (!frameWindow) {
    return
  }

  if (finishPanelLogout) {
    logoutPromises.push(Promise.reject())
    return
  }

  logoutPromises.push(
    new Promise<void>((resolve) => {
      const origin = window.location.origin
      const loadingTimer = window.setTimeout(() => {
        showLoading(t('TENANTADMINPANELWEBCLIENT/INFO_LOGOUT_FROM_ADMINPANEL'))
      }, 1000)
      const timeout = window.setTimeout(finish, 10000)

      function onMessage(event: MessageEvent): void {
        if (
          event.origin === origin &&
          event.source === frameWindow &&
          event.data?.eventName === 'after-logout'
        ) {
          finish()
        }
      }

      function finish(): void {
        window.removeEventListener('message', onMessage)
        window.clearTimeout(loadingTimer)
        window.clearTimeout(timeout)
        hideLoading()
        finishPanelLogout = undefined
        resolve()
      }

      finishPanelLogout = finish
      window.addEventListener('message', onMessage)
      frameWindow.postMessage({ eventName: 'logout' }, origin)
    }),
  )
})

onUnmounted(() => {
  unsubscribeLogout()
  finishPanelLogout?.()
})
</script>

<template>
  <AppLayout screen-class="AdminPanelLayout" screen-test-id="tenant-admin-screen">
    <iframe
      id="adminpanel_iframe"
      ref="frame"
      data-test-id="tenant-admin-iframe"
      :src="frameUrl"
      :title="title"
      width="100%"
      height="100%"
    ></iframe>
  </AppLayout>
</template>

<style scoped>
iframe {
  display: block;
  overflow: hidden;
  border: 0;
}
</style>
