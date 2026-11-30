import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  Van,
  BadgeCheck,
  ShoppingCart,
  X,
} from "lucide-react";

import Overlay from "../../common/Overlay";
import { useCart } from "../../../context/CartContext";

export default function CartButton() {
  const [isOpen, setIsOpen] = useState(false);

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalQuantity,
    grandTotal,
  } = useCart();

  const navigate = useNavigate();

  const formatPrice = (price) =>
    price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex cursor-pointer items-center"
      >
        <img src="/icon/bag.svg" alt="Shopping cart" className="h-5 w-5" />

        {totalQuantity > 0 && (
          <span className="absolute -right-2 -bottom-1.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-hover px-1 text-[12px] text-white">
            {totalQuantity}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="hidden md:block">
            <Overlay onClick={() => setIsOpen(false)} />
          </div>

          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
          />
        </>
      )}

      {isOpen && (
        <div
          className="
            fixed inset-0 z-50 flex h-vh w-full flex-col overflow-hidden bg-white
            md:absolute md:inset-auto md:right-0 md:top-full md:mt-8
            md:h-[580px] md:w-[420px] md:rounded-b-[8px]
          "
        >
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 md:py-2">
            <h3 className="text-[17px] font-semibold text-black">
              My Cart ({totalQuantity} items)
            </h3>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gray-100 md:hidden"
            >
              <X size={20} />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-[14px] text-gray-500">Your cart is empty.</p>
            </div>
          ) : (
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 cart-scrollbar">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex min-h-[125px] items-center gap-3 rounded-[8px] bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.07)]"
                >
                  <div className="flex h-[115px] w-[125px] shrink-0 items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full scale-120 object-contain"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                    <div>
                      <h4 className="line-clamp-2 text-[13px] font-semibold leading-5 text-black">
                        {item.name}
                      </h4>

                      <p className="mt-1 text-[12px] text-gray-500">
                        {item.selectedColor || "Default"}
                      </p>

                      <div className="mt-1 flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                          <Van size={16} className="text-hover" />
                          <span className="text-[10px] font-semibold text-blog lg:text-[9px]">
                            Free Delivery
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <BadgeCheck size={16} className="text-hover" />
                          <span className="text-[10px] font-semibold text-blog lg:text-[9px]">
                            Guaranteed
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="mt-2 text-[12px] font-semibold text-blog">
                        ${formatPrice(item.price * item.quantity)}
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="ml-1 flex cursor-pointer items-center justify-center text-red-500 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>

                        <div className="flex flex-row-reverse items-center gap-2 border-b border-black p-1">
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.id)}
                            className="flex cursor-pointer items-center justify-center text-black transition-colors hover:text-hover"
                          >
                            <Plus size={15} />
                          </button>

                          <span className="min-w-[14px] text-center text-[14px] text-blog">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.id)}
                            className="flex cursor-pointer items-center justify-center text-black transition-colors hover:text-hover"
                          >
                            <Minus size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4">
            <div className="flex flex-col items-start justify-between">
              <span className="text-[14px] text-blog">Grand Total</span>

              <span className="text-[14px] font-bold text-black">
                ${formatPrice(grandTotal)}
              </span>
            </div>

            <button
              type="button"
              disabled={cartItems.length === 0}
              onClick={() => {
                setIsOpen(false);
                navigate("/cart");
              }}
              className="flex h-[42px] w-[65%] cursor-pointer items-center justify-center gap-3 rounded-[8px] bg-hover text-[14px] text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Proceed to Cart
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
