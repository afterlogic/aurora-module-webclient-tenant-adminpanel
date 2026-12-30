import type { RouteRecordRaw } from 'vue-router'

import { getAppModuleHashRoute } from '@/commons/utils/appModules'

import { isTenantAdminPanelAvailable } from '../utils/isTenantAdminPanelAvailable'

export function createTenantAdminRoutes(): RouteRecordRaw[] {
  if (!isTenantAdminPanelAvailable()) {
    return []
  }

  return [
    {
      path: `/${getAppModuleHashRoute('tenant-adminpanel')}`,
      name: 'tenant-adminpanel',
      component: () => import('../views/TenantAdminPanelView.vue'),
    },
  ]
}
