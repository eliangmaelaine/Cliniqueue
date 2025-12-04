import React, { useEffect } from "react";

interface ModalServiceProps {
  header: string;
  subHeader?: string;
  bodyText?: string;
  buttonText: string;
  onButtonClick: () => void;
  onClose?: () => void;
  readonly?: boolean;
  showCancelButton?: boolean;
  cancelButtonText?: string;
  onCancelClick?: () => void;
  icon?: React.ReactNode;
}

export default function ModalService({
  header,
  subHeader,
  bodyText,
  buttonText,
  onButtonClick,
  onClose,
  readonly = false,
  showCancelButton = false,
  cancelButtonText = "Cancel",
  onCancelClick,
  icon,
}: ModalServiceProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!readonly && e.key === "Enter") {
        e.preventDefault();
        onButtonClick();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onButtonClick, readonly]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md transform transition-all scale-100 hover:scale-[1.01]"
        onClick={(e) => e.stopPropagation()}
      >
        {icon && <div className="mb-4 flex justify-center">{icon}</div>}

        <h2 className="text-2xl font-semibold text-gray-800 mb-1">{header}</h2>
        {subHeader && (
          <h3 className="text-sm text-gray-500 mb-4">{subHeader}</h3>
        )}

        <p className="text-gray-700 mb-6">{bodyText}</p>

        <div className="flex justify-end gap-3 mt-4">
          {showCancelButton && !readonly && (
            <button
              onClick={onCancelClick || onClose}
              className="w-28 px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"
            >
              {cancelButtonText}
            </button>
          )}

          <button
            onClick={onButtonClick}
            disabled={readonly}
            className={`w-28 px-4 py-2 rounded-md text-white transition-colors ${readonly ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
