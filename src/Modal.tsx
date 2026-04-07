import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: "center" | "bottom-right";
}

export default function Modal({
  isOpen,
  onClose,
  children,
  position = "center",
}: ModalProps) {
  if (!isOpen) return null;

  const isCenter = position === "center";

  return (
    <>
      {/* Overlay only for center modal */}
      {isCenter && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Modal container */}
      <div
        className={
          isCenter
            ? "fixed inset-0 flex items-center justify-center z-50"
            : "fixed bottom-4 right-4 z-50"
        }
      >
        <div className="bg-white p-8 rounded-lg shadow-lg w-80 relative">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-500 hover:text-black"
          >
            ✕
          </button>

          <div className="space-y-4 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}