'use client';

import { AdminHeader } from "@/components/Layout/admin/adminHeader";
import FieldRow from "@/components/ui/Admin/Element/FieldRow";
import SectionCard from "@/components/ui/Admin/Element/SectionCard";
import { Button } from "@/components/ui/Admin/Element/Button";

const sections = [
  {
    title: "Header",
    checked: "" as "" | "on" | "off",
    fields: [
      { label: "Profile Picture", img_src: "/images/MessageInput/image.png", type: "Image", API: "", fieldId: "", editDelete: "", checked: "" as "" | "on" | "off" },
      { label: "Name", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "", checked: "" as "" | "on" | "off" },
      { label: "Title", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "" as "" | "on" | "off" },
      { label: "Pronouns", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "", checked: "off" as "" | "on" | "off" },
      { label: "Name Recording", img_src: "/images/MessageInput/LuMic.svg", type: "Audio Clip", API: "edit", fieldId: "", editDelete: "", checked: "on" as "" | "on" | "off" },
      { label: "Name Procunciation", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "on" as "" | "on" | "off" },
      { label: "City", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARZL8S8TT", editDelete: "edit", checked: "off" as "" | "on" | "off" },
      { label: "State", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "off" as "" | "on" | "off" },
      { label: "Country", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "off" as "" | "on" | "off" },
    ],
  },
  {
    title: "Contact information",
    checked: "" as "" | "on" | "off",
    fields: [
      { label: "Email Address", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "", checked: "on" as "" | "on" | "off" },
      { label: "Phone", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "delete", checked: "on" as "" | "on" | "off" },
    ],
  },
  {
    title: "People",
    checked: "on" as "" | "on" | "off",
    fields: [
      { label: "Manager", img_src: "/images/MessageInput/person.png", type: "Person", API: "api", fieldId: "Xf0AR5A2R1JT", editDelete: "edit", checked: "off" as "" | "on" | "off" },
    ],
    button: "+ Add people",
  },
  {
    title: "Affiliations",
    checked: "on" as "" | "on" | "off",
    fields: [
      { label: "Organization", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0AREC2PQFM", editDelete: "edit", checked: "off" as "" | "on" | "off" },
      { label: "Division", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARHBB3SFP", editDelete: "edit", checked: "off" as "" | "on" | "off" },
      { label: "Department", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARQBCB004", editDelete: "edit", checked: "off" as "" | "on" | "off" },
      { label: "Cost Center", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARZL8L9FB", editDelete: "edit", checked: "off" as "" | "on" | "off" },
    ],
  },
  {
    title: "About me",
    checked: "on" as "" | "on" | "off",
    fields: [
      { label: "Start Date", img_src: "/images/MessageInput/date.png", type: "Date", API: "api", fieldId: "Work anniversary and new hire events are enabled", editDelete: "edit", checked: "on" as "" | "on" | "off" },
    ],
    button: "+ Add data element",
  },
];

export default function ProfilesPage() {
  return (
    <div className="m-auto max-w-4xl">
      <div className='flex justify-between py-2'>
        <AdminHeader title="Configure Profile" buttonShow={false} />
        <div className="pt-4 pr-8 ">
          <button className="w-35 h-9 rounded p-1 text-[14px] font-bold text-gray-700 bg-gray-200">Publish Changes</button>
        </div>
      </div>

      <div className="px-6 py-8">

        {sections.map((section, index) => (
          <SectionCard key={index} title={section.title} checked={section.checked}>

            {section.fields.map((field, i) => (
              <FieldRow
                key={i}
                label={field.label}
                status={false}
                img_src={field.img_src}
                type={field.type}
                API={field.API}
                fieldId={field.fieldId}
                editDelete={field.editDelete}
                checked={field.checked}
              />
            ))}

            {section.button && (
              <button className="text-[#1264A3] text-[18px] pl-8 p-5 cursor-pointer hover:underline font-bold">
                {section.button}
              </button>
            )}

          </SectionCard>
        ))}

        <div className="flex justify-end">
          <button className="w-35 h-9 rounded p-1 text-[14px] font-bold text-gray-700 bg-gray-200">Publish Changes</button>
        </div>

      </div>
    </div>
  );
}