
import { Check, X } from "lucide-react";
import Modal from "../../ui/Modal";

export default function ResultModal({
  isOpen,
  onClose,
  type = "success",
}) {
  const isSuccess = type === "success";

  return (
    <Modal isOpen={isOpen} onClose={onClose}  width="max-w-[360px]">
      <div className="flex flex-col items-center py-5 text-center">

        <div
          className={`mb-5 flex h-22 w-22 items-center justify-center rounded-full shadow-xl ${
            isSuccess ? "bg-white" : "bg-white shadow-2xl"
          }`}
        >
          {isSuccess ? (
            <Check size={45} strokeWidth={3} className="text-green-700" />
          ) : (
            <X size={45} strokeWidth={3} className="text-red-700" />
          )}
        </div>

        <h2 className="mb-3 text-xl font-semibold">
          {isSuccess ? "Well done!" : "Oops!"}
        </h2>

        <p className="text-[14px]  text-blog">
          {isSuccess
            ? "Congratulation your account has been successfully created."
            : "Unfortunately, there was a problem during creating your account. try again later."}
        </p>

      </div>
    </Modal>
  );
}
