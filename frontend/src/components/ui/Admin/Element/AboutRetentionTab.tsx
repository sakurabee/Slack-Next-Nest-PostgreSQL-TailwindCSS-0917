import { RetentionItem, Divider } from './AdminUI';
import { RETENTION_ITEMS } from '../../../../temp/about.constants';

export function AboutRetentionTab() {
  return (
    <div className="space-y-6">
      {/* How long is data kept? */}
      <div>
        <h2 className="text-base font-bold text-gray-900 mb-2">How long is data kept?</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          On the free version of Slack, conversations and files are deleted after 1 year, and hidden
          after 90 days. Workspace Owners can set data to be deleted sooner.{' '}
          <a href="#" className="text-blue-600 hover:underline">Learn more</a>
        </p>
        <div className="border-l-2 border-gray-300 pl-4 space-y-4">
          {RETENTION_ITEMS.map((item) => (
            <RetentionItem key={item.title} title={item.title} body={item.body} />
          ))}
        </div>
      </div>

      <Divider />

      {/* What data can my admins access? */}
      <div>
        <h2 className="text-base font-bold text-gray-900 mb-3">What data can my admins access?</h2>
        <div>
          <p className="text-sm font-bold text-gray-900 mb-0.5">Public data can be exported</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            Workspace Owners and Admins can export messages and files from public channels.{' '}
            <a href="#" className="text-blue-600 hover:underline">Learn more</a>
          </p>
        </div>
      </div>
    </div>
  );
}
