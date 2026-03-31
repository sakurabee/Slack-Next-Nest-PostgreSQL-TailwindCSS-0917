import Image from "next/image";

type UserCardProps = {
  name: string;
  imageUrl: string;
  isOnline?: boolean;
};

export default function DirectoriesProfilePanel({
  name,
  imageUrl,
  isOnline = false,
}: UserCardProps) {
  return (
    <div className="w-[180.797px] cursor-pointer rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm">
      {/* Image */}
      <div className="relative   h-[180.797px] w-[180.797px]">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      {/* Footer */}
      <div className="flex w-[180.797px] h-[84px] items-center gap-2 px-4 py-3 bg-gray-000">
        <span className="text-sm font-bold text-gray-800">{name}</span>


        <span
          className={`w-2.5 h-2.5 rounded-full ${isOnline ? "bg-green-500" : "border border-gray-600"
            }`}
        />
        
      </div>
    </div>
  );
}