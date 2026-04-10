"use client";

import SecurityActionButton from "./SecurityActionButton";

type props = {
    label : string,
    lines : string[],
    action : string
}

export default function AuthList({label , lines , action} : props) {
    return (
        <div key={label} className="flex px-5 py-4 gap-4 border-t border-gray-300">
            <div className="shrink-0 w-[25%]">
                <p className="text-sm font-medium text-gray-900">{label}</p>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-500 w-[65%]">
                {lines.map((line : string) => (
                    <li>{line}</li>
                ))}
            </ul>
            <SecurityActionButton label = {action} />
        </div>
    )
}