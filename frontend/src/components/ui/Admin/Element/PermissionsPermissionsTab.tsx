import { permissionsRows } from '../../../../temp/permissions.constants';
import SettingItem from '@/app/admin/Settings/Perimissions/SettingItem';

export function PermissionsPermissionsTab() {
  return (
    <div className="divide-y divide-gray-200">
      {permissionsRows.map((row) => (
        <SettingItem key={row.id} item={row} />
      ))}
    </div>
  );
}
