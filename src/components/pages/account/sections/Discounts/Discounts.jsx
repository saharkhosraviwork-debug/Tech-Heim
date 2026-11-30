import { useEffect, useState } from "react";
import { SquarePen, Eye, EyeOff, ChevronDown } from "lucide-react";

export default function Discounts() {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">
          Discounts & Voucher
        </h2>

        <p className="mt-1 text-[14px] text-blog">
          Add discount code to apply a discount in your purchase
        </p>
      </div>

      <div>
        <div className="w-full max-w-[320px]">
          <div className="flex items-center gap-2 rounded-[8px] bg-input px-4">
            <input
              type="text"
              placeholder="label"
              // value={user?.fullName || ""}
              className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
            />

            {/* <button
              type="button"
            //   onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <Eye size={20} className="text-hover" />
              ) : (
                <EyeOff size={20} className="text-hover" />
              )}
            </button> */}
          </div>
          <div className="flex items-center gap-2 text-blog text-[14px] mt-2 cursor-pointer">
            <h2>Where can I find the discount code ?</h2>
            <ChevronDown size={22}/>
          </div>
        </div>
      </div>
    </section>
  );
}
