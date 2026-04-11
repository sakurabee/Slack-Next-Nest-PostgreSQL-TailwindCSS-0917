import { attachmentsData } from '../../../../temp/permissions.constants';

export function PermissionsAttachmentsTab() {
  const { intro, title, description, overview } = attachmentsData;
  return (
    <div className="max-w-3xl space-y-4 p-10   ">
      <p className="text-sm text-gray-700">{intro}</p>
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <p className="text-sm text-gray-700 leading-relaxed">{description}</p>
      <p className="text-sm text-gray-700">{overview}</p>
    </div>
  );
}
