import React, { useState } from "react";
import CreateChannelModal from "../../Modal/CreateChannelModal";

interface AddPeopleModalProps {
  onClose: () => void;
  channelName?: string;
}

export default function AddPeopleModal({
  onClose,
  channelName = "task-news",
}: AddPeopleModalProps) {
  const [selectedOption, setSelectedOption] = useState<string>("add");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // 👉 If switching to create modal, hide this one
  if (showCreateModal) {
    return (
      <CreateChannelModal
        modal={true}
        onClose={() => setShowCreateModal(false)}
      />
    );
  }


  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Modal Container */}
        <div
          className="bg-white rounded-lg shadow-xl w-[580px] max-w-[90vw] z-50 flex flex-col overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}

          {/* Header */}
          <div className="px-6 pt-6 flex items-center pb-4">
            <h2 className="text-lg w-119 font-semibold text-gray-900">
              Anyone you add will be able to see all of the channel&apos;s contents
            </h2>
            <button
              onClick={onClose}
              className="absolute cursor-pointer w-8 h-8 font-bold text-[20px] top-5  right-4 text-gray-700 hover:text-gray-900 transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div className="px-6 pb-4">
            <p className="text-sm text-gray-600 mb-5">
              New members will be able to see all of <span className="text-[#1264a3] cursor-pointer hover:underline">#{channelName}</span> history, including any files that have been shared in the channel. If you&apos;d like, you can create a new channel instead.
            </p>

            {/* Radio Option 1 */}
            <label className="flex  items-start gap-3 py-2 cursor-pointer group">
              <input
                type="radio"
                name="channelAction"
                value="add"
                checked={selectedOption === "add"}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="mt-1.5 w-3 h-3 text-[#1264a3] focus:ring-[#1264a3] focus:ring-1"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">Add to #{channelName}</div>
                <div className="text-sm text-gray-500">
                  Add new members to the existing channel
                </div>
              </div>
            </label>

            {/* Radio Option 2 */}
            <label className="flex items-start gap-3 py-2 cursor-pointer group">
              <input
                type="radio"
                name="channelAction"
                value="create"
                checked={selectedOption === "create"}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="mt-1.5 w-3 h-3 text-[#1264a3] focus:ring-[#1264a3] focus:ring-1"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">Create a new channel</div>
                <div className="text-sm text-gray-500">
                  Slack will archive the existing channel and automatically invite all of its members to a new channel.
                </div>
              </div>
            </label>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-white border-t border-gray-200 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 cursor-pointer py-2  text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50  transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
              if (selectedOption === "create") {
                setShowCreateModal(true); // ✅ switch modal
              }
              else if (selectedOption === "add") {
                setShowCreateModal(true);
              }
              else {
                console.log("Add people flow");
                onClose(); // optional: close after action
              }
            }}
              className="px-4 cursor-pointer py-2 text-sm font-medium text-white bg-[#007a5a] rounded-md hover:bg-[#017053] transition-colors"
            >
              Continue
            </button>
          </div>
        </div>

      </div>
    </>
  );
}

