type Props = { label: string };

export function PlaceholderTab({ label }: Props) {
  return (
    <div className="py-12 text-center text-gray-400 text-sm">
      {label} settings coming soon.
    </div>
  );
}
