import { useAppHeaderStore } from '@/commons/store/appHeader.store'
import { buildModuleHash } from '@/commons/utils/appModules'

import { isTenantAdminPanelAvailable } from './utils/isTenantAdminPanelAvailable'

export function registerTenantAdminHeaderItem(): void {
  if (!isTenantAdminPanelAvailable()) {
    return
  }

  useAppHeaderStore().registerItem({
    moduleId: 'tenant-adminpanel',
    type: 'link',
    linkTextKey: 'TENANTADMINPANELWEBCLIENT/LABEL_SETTINGS_TAB',
    hash: buildModuleHash('tenant-adminpanel'),
  })
}
