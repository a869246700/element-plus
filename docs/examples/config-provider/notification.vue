<template>
  <div>
    <el-config-provider :notification="config">
      <el-button @click="open">OPEN</el-button>
    </el-config-provider>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { ElNotification } from 'element-plus'

import type { NotificationConfigContext } from 'element-plus'

const config = reactive<NotificationConfigContext>({
  position: 'bottom-right',
  progress: true,
  closeOnPressEscape: false,
  pauseOnKeydown: false,
})

const open = () => {
  ElNotification({
    title: 'Notification',
    message: 'This is a notification configured via ConfigProvider.',
  })
}
</script>
