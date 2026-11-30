import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FilterSection({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="border-b border-gray-300 py-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between cursor-pointer"
      >
        <span className="text-[15px] font-medium text-black">{title}</span>

        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {isOpen && <div className="mt-4">{children}</div>}
    </section>
  );
}
