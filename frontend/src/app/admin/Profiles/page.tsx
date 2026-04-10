'use client';

import { AdminHeader } from "@/components/ui/Admin/Element/AdminHeader";
import FieldRow from "@/components/ui/Admin/Element/FieldRow";
import SectionCard from "@/components/ui/Admin/Element/SectionCard";
import { Button } from "@/components/ui/Admin/Element/Button";

const sections = [
  {
    title: "Header",
    checked: "",
    fields: [
      { label: "Profile Picture", img_src: "/images/MessageInput/image.png", type: "Image", API: "", fieldId: "", editDelete: "", checked: "" },
      { label: "Name", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "", checked: "" },
      { label: "Title", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "" },
      { label: "Pronouns", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "", checked: "off" },
      { label: "Name Recording", img_src: "/images/MessageInput/LuMic.svg", type: "Audio Clip", API: "edit", fieldId: "", editDelete: "", checked: "on" },
      { label: "Name Procunciation", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "on" },
      { label: "City", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARZL8S8TT", editDelete: "edit", checked: "off" },
      { label: "State", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "off" },
      { label: "Country", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "edit", checked: "off" }
    ]
  },
  {
    title: "Contact information",
    checked: "",
    fields: [
      { label: "Email Address", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "", checked: "on" },
      { label: "Phone", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "edit", fieldId: "", editDelete: "delete", checked: "on" }
    ]
  },
  {
    title: "People",
    checked: "on",
    fields: [
      { label: "Manager", img_src: "/images/MessageInput/person.png", type: "Person", API: "api", fieldId: "Xf0AR5A2R1JT", editDelete: "edit", checked: "off" }
    ],
    button: "+ Add people"
  },
  {
    title: "Affiliations",
    checked: "on",
    fields: [
      { label: "Organization", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0AREC2PQFM", editDelete: "edit", checked: "off" },
      { label: "Division", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARHBB3SFP", editDelete: "edit", checked: "off" },
      { label: "Department", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARQBCB004", editDelete: "edit", checked: "off" },
      { label: "Cost Center", img_src: "/images/MessageInput/Aa.svg", type: "Short Text", API: "api", fieldId: "Xf0ARZL8L9FB", editDelete: "edit", checked: "off" }
    ]
  },
  {
    title: "About me",
    checked: "on",
    fields: [
      { label: "Start Date", img_src: "/images/MessageInput/date.png", type: "Date", API: "api", fieldId: "Work anniversary and new hire events are enabled", editDelete: "edit", checked: "on" }
    ],
    button: "+ Add data element"
  }
];

export default function ProfilesPage() {
  return (
    <div className="m-auto max-w-4xl">
      <div className='flex justify-between px-6 pt-6 pb-5'>
        <h1 className="text-3xl font-bold text-gray-900">Configure Profile</h1>
        <Button className="bg-gray-400 hover:bg-gray-400">Publish Changes</Button>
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
          <Button className="bg-gray-400 hover:bg-gray-400">Publish Changes</Button>
        </div>

      </div>
    </div>
  );
}