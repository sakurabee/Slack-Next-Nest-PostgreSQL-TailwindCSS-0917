"use client";

import BooleanToggle from "./BooleanToggle";

type Props = {
    label: string;
    status: boolean;
    img_src: string;
    type: string;
    API: string;
    fieldId: string;
    editDelete: string;
    checked: "" | "on" | "off" ;
};

export default function FieldRow({
    label,
    status,
    img_src,
    API,
    fieldId,
    type,
    editDelete,
    checked,
}: Props) {
    return (
        <div className="flex items-center justify-between p-5 border-b last:border-b-0 border-gray-200">
            <div className="flex items-center gap-15">
                <div >
                    <div className="flex gap-3 items-center">
                        <p className="text-[19px] font-medium text-gray-800">{label}</p>
                        {status && <div className="w-2.5 h-2.5 bg-[#1D9BD1] rounded-full"></div>}
                    </div>
                    <div className="flex gap-1">
                        <img src={img_src} alt="asd" className="w-4 h-4 opacity-70" />
                        <p className="text-[13px] text-black opacity-60">{type}</p>
                    </div>
                </div>

                <div >
                    {API === "api" ? <div>
                        <p className="text-[19px] font-medium text-gray-800">API</p>
                        <p className="text-[13px] text-black opacity-60">Field ID: {fieldId}</p>
                    </div> : API === "edit" ? <p className="text-[18px]">User edit</p> : ""}
                </div>
            </div>

            <div className="flex gap-15 relative">
                <div >
                    {editDelete === "edit" ? <p className=" absolute cursor-pointer hover:underline right-30 text-[18px] text-[#1264A3]">Edit</p> : ""}
                </div>

                <div>
                    {editDelete === "delete" ? <div className="flex gap-8"><p className="text-[18px] cursor-pointer hover:underline text-[#1264A3]">Edit</p>  <p className="text-[18px] cursor-pointer hover:underline text-[#C21A43]">Delete</p> </div> : ""}
                </div>

                <div>
                    {checked === "on" ? <BooleanToggle checked /> : checked === "off" ? <BooleanToggle /> : <BooleanToggle disabled checked />}
                </div>
            </div>
        </div>
    );
}