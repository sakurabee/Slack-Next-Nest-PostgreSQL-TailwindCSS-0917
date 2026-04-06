"use client";

type Props = {
    name: string; slug: string; isDuplicate: boolean; createError: string | null;
    maxLength: number; onChange: (v: string) => void;
};

export function StepName({ name, slug, isDuplicate, createError, maxLength, onChange }: Props) {
    return (
        <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Name</label>
            <div className="relative mb-2">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">#</span>
                <input autoFocus value={name} onChange={(e) => onChange(e.target.value.slice(0, maxLength))} placeholder="e.g. plan-budget"
                    className={`w-full pl-8 pr-14 py-2.5 border rounded-lg outline-none transition focus:ring-2 ${isDuplicate ? "border-red-400 focus:ring-red-300/50" : "focus:ring-blue-500/50"}`} />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">{maxLength - name.length}</span>
            </div>
            {isDuplicate && <p className="text-xs text-red-500 mb-1">⚠ A channel named <strong>#{slug}</strong> already exists.</p>}
            {createError && !isDuplicate && <p className="text-xs text-red-500 mb-1">{createError}</p>}
            <p className="text-xs text-gray-500">Channels are where conversations happen around a topic.</p>
        </div>
    );
}
