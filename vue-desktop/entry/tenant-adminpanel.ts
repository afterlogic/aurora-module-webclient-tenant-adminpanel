import type { DesktopModule } from '@/commons/desktopModules'
import { registerTenantAdminHeaderItem } from '@/features/tenant-adminpanel/registerHeader'
import { createTenantAdminRoutes } from '@/features/tenant-adminpanel/router'

export default {
  routes: createTenantAdminRoutes,
  registerMain: registerTenantAdminHeaderItem,
} satisfies DesktopModule
