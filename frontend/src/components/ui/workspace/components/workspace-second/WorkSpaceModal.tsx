"use client";

import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { UploadArea } from "./WorkSpaceModal/UploadArea";
import { ModalFooter } from "./WorkSpaceModal/ModalFooter";

interface Props {
  onClose: () => void;
  onSave: (img: string | null) => void;
}

export default function WorkSpaceModal({ onClose, onSave }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const url = URL.createObjectURL(file);
    setTimeout(() => { setImage(url); setIsUploading(false); }, 1200);
  };

  const handleSave = () => {
    if (isLoading) return;
    setIsLoading(true);
    onSave(image);
    setTimeout(() => onClose(), 1200);
  };

  return (
    <div
      className="fixed absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] inset-0 z-50 flex items-center justify-center w-full h-full"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div className="w-[600px] rounded-[12px] bg-[#1d1c1d] shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-[24px] pt-[20px] pb-[12px]">
          <h2 className="text-[18px] text-[#ffff] font-semibold">Add a profile photo</h2>
          <button onClick={onClose} className="border-none cursor-pointer hover:opacity-70 transition-opacity duration-150" style={{ background: "none" }}>
            <FontAwesomeIcon icon={faClose} style={{ color: "white", background: "none" }} />
          </button>
        </div>

        {/* Body */}
        <div className="px-[24px] pb-[20px]">
          <div className="mb-[20px]">
            <UploadArea image={image} isUploading={isUploading} onTrigger={() => fileInputRef.current?.click()} />
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
          <ModalFooter image={image} isLoading={isLoading} onClose={onClose} onSave={handleSave} />
        </div>
      </div>
    </div>
  );
}
