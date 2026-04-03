"use client";

// DKH

import { useState } from "react";
import { X } from "lucide-react";
import { api } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";

type Props = {
  modal: boolean;
  onClose: () => void;
  /** Called after a channel is created successfully (e.g. refresh channel list). */
  onChannelCreated?: () => void | Promise<void>;
};

type Step = 1 | 2;
type Visibility = "public" | "private";


const CreateChannelModal = ({ modal, onClose, onChannelCreated }: Props) => {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("public");
  const { user } = useAuth();
  const maxLength = 80;

  const reset = () => {
    setStep(1);
    setName("");
    setVisibility("public");
    onClose();
  };

  const handleCreate = async () => {
    const slug = name
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9_-]/g, "");
    if (!slug) return;

    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) {
      console.error("No workspace selected");
      return;
    }

    try {
      const res = (await api.post("/channel", {
        name: slug,
        isPrivate: visibility === "private",
        workspace_id: Number(wsId),
      })) as { ok?: boolean; error?: string };
      if (res?.ok === false) {
        console.error("Create channel failed:", res.error);
        return;
      }
      await onChannelCreated?.();
      reset();
    } catch (e) {
      console.error("Create channel failed:", e);
    }
  };

  const isStep1 = step === 1;

  return (
    <>
      {/* BACKDROP */}
      {modal &&
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 bg-black/50
        }`}
        >
          {/* MODAL */}
          <div
            className={`w-[520px] h-[300px] bg-white rounded-xl shadow-2xl p-7 flex flex-col transform transition-all duration-300 scale-100 opacity-100 translate-y-0 `}
          >
            {/* HEADER */}
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="text-[23px] font-semibold text-gray-800">
                  Create a channel
                </h2>
                {!isStep1 && (
                  <p className="text-sm text-gray-500 transition-opacity duration-300">
                    # {name}
                  </p>
                )}
              </div>

              <button onClick={reset}>
                <X className="w-5 h-5 text-gray-500 hover:text-gray-700 transition" />
              </button>
            </div>

            {/* CONTENT */}
            <div className="flex-1 relative overflow-hidden">
              {/* STEP 1 */}
              <div
                className={`absolute w-full transition-all duration-300 ${isStep1
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4 pointer-events-none"
                  }`}
              >
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Name
                </label>

                <div className="relative mb-2">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    #
                  </span>

                  <input
                    autoFocus
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value.slice(0, maxLength))
                    }
                    placeholder="e.g. plan-budget"
                    className="w-full pl-8 pr-14 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                  />

                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                    {maxLength - name.length}
                  </span>
                </div>

                <p className="text-xs text-gray-500">
                  Channels are where conversations happen around a topic.
                </p>
              </div>

              {/* STEP 2 */}
              <div
                className={`absolute w-full transition-all duration-300 ${!isStep1
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-4 pointer-events-none"
                  }`}
              >
                <p className="text-sm font-semibold mb-3">Visibility</p>

                {(["public", "private"] as Visibility[]).map((v) => (
                  <label
                    key={v}
                    className="flex gap-3 mb-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition"
                  >
                    <input
                      type="radio"
                      checked={visibility === v}
                      onChange={() => setVisibility(v)}
                    />
                    <span className="text-sm">
                      <b className="capitalize">{v}</b> –{" "}
                      {v === "public"
                        ? "anyone in MIDAS"
                        : "only specific people"}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">
                Step {step} of 2
              </span>

              {isStep1 ? (
                <button
                  disabled={!name.trim()}
                  onClick={() => setStep(2)}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${name.trim()
                    ? "bg-green-800 text-white hover:bg-green-900 hover:scale-105"
                    : "bg-gray-200 text-gray-400"
                    }`}
                >
                  Next
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setStep(1)}
                    className="px-5 py-2 border rounded-lg text-sm hover:bg-gray-100 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      console.log({ name, visibility });
                      handleCreate();
                    }}
                    className="px-4 py-2 bg-green-800 text-white rounded-lg text-sm hover:bg-green-900 hover:scale-105 transition"
                  >
                    Create
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      }
    </>
  );
}

export default CreateChannelModal;