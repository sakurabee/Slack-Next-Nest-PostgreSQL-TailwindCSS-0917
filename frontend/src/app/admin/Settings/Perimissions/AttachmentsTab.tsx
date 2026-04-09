import { AttachmentType } from "@/types/settingsTypes";
type props ={
  data : AttachmentType
}
export default function AttachmentsTab({data}:props) {
  return (
    <div className="px-6 py-5 max-w-3xl">
      {/* Intro text */}
      <p className="text-sm text-gray-700 mb-6">
        {data.intro}
      </p>

      {/* Section title */}
      <h2 className="text-xl font-semibold text-gray-900 mb-3">
        {data.title}
      </h2>

      {/* Description */}
      <p className="text-sm text-gray-700 mb-4 leading-relaxed">
        {data.description}
      </p>

      <p className="text-sm text-gray-700">
        {data.overview}
      </p>
    </div>
  );
}