
"use client";

import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

interface Props {
  onClose: () => void;
  onSave:(img:string|null)=>void;
}

export default function WorkSpaceModal({ onClose,onSave }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleTrigger = () => {
    fileInputRef.current?.click();
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const url = URL.createObjectURL(file);
    setImage(url);
    setTimeout(() => {
      setImage(url);
      setIsUploading(false);
    }, 1200);
  };

  const handleSave = () => {
    if (isLoading) return;

    setIsLoading(true);
    onSave(image);
    setTimeout(() => {
      onClose();
    }, 1200); // simulate async
  };

  return (
    <div
      className="fixed absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] inset-0 z-50 flex items-center justify-center w-full h-full"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="w-[600px] rounded-[12px] bg-[#1d1c1d]  shadow-xl "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-[24px] pt-[20px] pb-[12px] ">
          <h2 className="text-[18px] text-[#ffff]  font-semibold">
            Add a profile photo
          </h2>

          <button
            onClick={onClose}
            className="
              border-none
              cursor-pointer
              hover:opacity-70
              transition-opacity duration-150
            "
            style={{ background: "none" }}
          >
            <FontAwesomeIcon icon={faClose} style={{ color: "white", background: "none" }} />
          </button>

        </div>

        {/* Body */}
        <div className="px-[24px] pb-[20px]">

          {/* Upload Area */}
          <div className="mb-[20px]">
            <div className="relative w-full h-[450px] rounded-[10px] border border-dashed border-[#3f3f3f] flex items-center justify-center overflow-hidden">

              {!isUploading && image &&(
                <img
                  src={image}
                  alt="preview"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )} 
              {!isUploading&& !image &&(
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="mb-[16px] w-[64px] h-[64px] bg-[#2b2a2b] rounded-[12px] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-[32px] h-[32px] fill-[#9b9b9b]">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                    </svg>
                  </div>

                  <p className="text-[14px] text-[#b9b9b9] mb-[12px]">
                    Drag and drop your photo
                  </p>

                  <button
                    onClick={handleTrigger}
                    className="h-[32px] px-[14px] rounded-[6px] cursor-pointer border border-[#3f3f3f] text-[13px] text-[#ffffff] font-medium bg-[#2b2a2b] hover:bg-[#343334] hover:text-[#A9A9A9]"
                  >
                    Upload file
                  </button>
                </div>
              )}
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-[50px] h-[50px] spinner"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="3"
                    />
                    <path
                      d="M22 12a10 10 0 00-10-10"
                      stroke="#ffffff"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Hidden Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />

          {/* ✅ FIXED: Preview Section */}
          <div className="mb-[20px]">
            <p className="text-[12px] text-[#9b9b9b] mb-[10px]">
              Preview
            </p>

            <div className="flex items-center gap-[12px]">

              {/* Thumbnail */}
              <div className="w-[40px] h-[40px] rounded-[8px] overflow-hidden bg-[#2b2a2b] flex-shrink-0">
                {image && (
                  <img
                    src={image}
                    alt="thumbnail"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Text (Pixel-perfect baseline alignment) */}
              <div className="flex items-baseline gap-[8px] leading-none">
                <span className="text-[14px] font-medium text-[#ffff]">
                  Takumi Sakamoto
                </span>
                <span className="text-[12px] text-[#9b9b9b]">
                  11:02 PM
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-[12px]">
            <button
              onClick={onClose}
              className="h-[36px] px-[16px] text-[#ffffff] rounded-[8px] bg-[#2b2a2b] cursor-pointer border border-[#3f3f3f] text-[14px] font-medium hover:bg-[#ffff] hover:text-[#2b2a2b] transition-all duration-150 "
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              disabled={isLoading}
              className="
                h-[36px]
                px-[16px]
                rounded-[8px]

                bg-[#007a5a]
                text-[#ffffff]
                text-[14px]
                font-semibold
                border-none
                focus:outline-none
                focus:ring-2
                focus:ring-[#1f4655]
                focus:ring-offset-2
                focus:ring-offset-[#1f4655]
                cursor-pointer
                transition-all duration-150
              "
            >
              {isLoading ? (
                <svg
                  className="w-[16px] h-[16px] spinner"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="3"
                  />
                  <path
                    d="M22 12a10 10 0 00-10-10"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                "Save"
              )}
            </button>
          </div>

        </div>
      </div>
    </div >
  );
}