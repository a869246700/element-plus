import { defineComponent, renderSlot, watch } from 'vue'
import { provideGlobalConfig } from './hooks/use-global-config'
import { configProviderProps } from './config-provider-props'

import type { MessageConfigContext } from '@element-plus/components/message'
import type { NotificationConfigContext } from '@element-plus/components/notification'

export const messageConfig: MessageConfigContext = {
  placement: 'top',
}

export const notificationConfig: NotificationConfigContext = {}

const ConfigProvider = defineComponent({
  name: 'ElConfigProvider',
  props: configProviderProps,

  setup(props, { slots }) {
    const config = provideGlobalConfig(props)
    watch(
      () => props.message,
      (val) => {
        Object.assign(messageConfig, config?.value?.message ?? {}, val ?? {})
      },
      { immediate: true, deep: true }
    )
    watch(
      () => [config?.value?.notification, props.notification] as const,
      ([globalNotification, propNotification], oldValues) => {
        const prevPropNotification = oldValues?.[1]
        if (prevPropNotification) {
          for (const key of Object.keys(
            prevPropNotification
          ) as (keyof NotificationConfigContext)[]) {
            if (!propNotification || !(key in propNotification)) {
              ;(notificationConfig as Record<string, any>)[key] =
                globalNotification?.[key]
            }
          }
        }
        Object.assign(
          notificationConfig,
          globalNotification ?? {},
          propNotification ?? {}
        )
      },
      { immediate: true, deep: true }
    )
    return () => renderSlot(slots, 'default', { config: config?.value })
  },
})
export type ConfigProviderInstance = InstanceType<typeof ConfigProvider> &
  unknown

export default ConfigProvider
