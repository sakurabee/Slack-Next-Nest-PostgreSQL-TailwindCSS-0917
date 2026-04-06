"use client";

type Visibility = "public" | "private";
type Props = { visibility: Visibility; workspaceName: string | null; onChange: (v: Visibility) => void };

export function StepVisibility({ visibility, workspaceName, onChange }: Props) {
    return (
        <div>
            <p className="text-sm font-semibold mb-3">Visibility</p>
            {(["public", "private"] as Visibility[]).map((v) => (
                <label key={v} className="flex gap-3 mb-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
                    <input type="radio" checked={visibility === v} onChange={() => onChange(v)} />
                    <span className="text-sm">
                        <b className="capitalize">{v}</b> – {v === "public" ? `anyone in ${workspaceName ?? "this workspace"}` : "only specific people"}
                    </span>
                </label>
            ))}
        </div>
    );
}
