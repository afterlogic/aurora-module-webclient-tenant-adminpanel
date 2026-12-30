import { isAppModuleConfigured } from '@/commons/utils/appModules'
import { getNumberSetting } from '@/commons/utils/settings'

export function isTenantAdminPanelAvailable(): boolean {
  const tenantAdminRole = getNumberSetting('Core.EUserRole.TenantAdmin', 1)

  return (
    isAppModuleConfigured('tenant-adminpanel') &&
    getNumberSetting('User.Role', -1) === tenantAdminRole
  )
}
