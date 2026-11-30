import { CircleX } from "lucide-react";
import Overlay from "../common/Overlay";

export default function Modal({
  isOpen,
  onClose,
  children,
  width = "max-w-[440px]",
}) {
  if (!isOpen) return null;

  return (
    <>
      <Overlay onClick={onClose} />

      <div
        onClick={onClose}
        className="fixed inset-0 z-30 flex items-center justify-center md:p-2"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`
            relative h-dvh w-full overflow-y-auto bg-white p-5
            md:top-12 md:h-auto md:max-h-[90vh] md:rounded-[8px]
            ${width}
          `}
        >
          <button
            onClick={onClose}
            type="button"
            className="absolute right-4 top-4 z-10 cursor-pointer"
          >
            <CircleX size={20} />
          </button>

          {children}
        </div>
      </div>
    </>
  );
}
