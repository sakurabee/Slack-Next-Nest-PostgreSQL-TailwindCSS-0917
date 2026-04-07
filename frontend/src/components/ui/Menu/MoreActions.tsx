"use client";

import { useState } from "react";
import { menuConfig } from "@/temp/menuConfig";

export default function Moreactions() {
  const [hoveredItem, setHoveredItem] = useState(null);

  const baseItem ="relative px-4 py-2 flex justify-between cursor-pointer hover:bg-blue-600 hover:text-white";

  return (
    <div className="relative w-72 bg-[#ffffff] border border-gray-200 rounded-md shadow-lg z-20">
      <ul className="text-sm text-gray-700">

        {menuConfig.map((item:any, index) => {
          if (item.divider) {
            return (
              <div key={index} className="my-1 border-t border-gray-200" />
            );
          }

          return (
            <li
              key={index}
              className={`${baseItem} ${
                item.danger ? "text-red-400" : ""
              }`}
              onMouseEnter={() => item.key && setHoveredItem(item.key)}
              onMouseLeave={() => item.key && setHoveredItem(null)}
            >
              {/* right */}
              <div className="flex flex-col text-[15px] font-sans">
                <span>{item.label}</span>
                {item.subLabel && (
                  <span className="text-xs text-gray-400">
                    {item.subLabel}
                  </span>
                )}
              </div>

              {/* RIGHT ARROW */}
              {item.children && <span>›</span>}

              {/* SUBMENU */}
              {item.children && hoveredItem === item.key && (
                <div className="absolute top-0 right-full ml-1 w-64 bg-white border border-gray-200 rounded-md shadow-lg text-gray-700">
                  <ul>
                    {item.children.map((child:any, i:number) => {
                      if (child.divider) {
                        return (
                          <div
                            key={i}
                            className="my-1 border-t border-gray-200"
                          />
                        );
                      }

                      return (
                        <li
                          key={i}
                          className={`${baseItem} ${
                            child.header
                              ? "font-medium"
                              : "flex items-start gap-2"
                          }`}
                        >
                          {child.icon && <span>{child.icon}</span>}

                          <div className="flex flex-col">
                            <span>{child.label}</span>
                            {child.description && (
                              <span className="text-xs text-gray-400">
                                {child.description}
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </li>
          );
        })}

      </ul>
    </div>
  );
}