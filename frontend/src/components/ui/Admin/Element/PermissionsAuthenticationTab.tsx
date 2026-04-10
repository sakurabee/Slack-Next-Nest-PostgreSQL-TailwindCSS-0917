import { authenticationRows } from '../../../../temp/permissions.constants';
import { InfoBanner } from './AdminUI';

export function PermissionsAuthenticationTab() {
  return (
    <div className="divide-y divide-gray-200">
      {authenticationRows.map((row) => (
        <InfoBanner key={row.id} text={row.text} linkText={row.linkText} linkHref={row.linkHref} />
      ))}
    </div>
  );
}
