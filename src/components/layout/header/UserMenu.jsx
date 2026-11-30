import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShoppingBag,
  Heart,
  CircleDollarSign,
  LogOut,
  CircleUserRound,
} from "lucide-react";

import Overlay from "../../common/Overlay";
import LoginModal from "../../pages/login/LoginModal";
import { useLoginState } from "../../../context/StateLogin";

export default function UserMenu() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const { user, isLogin, logOut } = useLoginState();

  const navigate = useNavigate();

  function handleUserClick() {
    if (isLogin) {
      setIsAccountMenuOpen((prev) => !prev);
    } else {
      setIsLoginOpen(true);
    }
  }

  function handleLogout() {
    logOut();
    setIsAccountMenuOpen(false);
  }

  function handleAccountClick(section) {
    navigate(`/account?section=${encodeURIComponent(section)}`);
    setIsAccountMenuOpen(false);
  }

  return (
    <>
      <div className="relative">
        <button
          type="button"
          onClick={handleUserClick}
          className="cursor-pointer"
        >
          <img src="/icon/user.svg" alt="user" className="h-5 w-5" />
        </button>

        {isLogin && isAccountMenuOpen && (
          <Overlay onClick={() => setIsAccountMenuOpen(false)} />
        )}

        {/* منوی حساب کاربری */}
        {isLogin && isAccountMenuOpen && (
          <div className="absolute right-0 top-full z-50 mt-8 w-64 rounded-b-[8px] bg-white p-4 shadow-lg">
            <div
              onClick={() => handleAccountClick("Personal Data")}
              className="mb-4 cursor-pointer pb-3"
            >
              <p className="flex items-center gap-3 text-[17px]  text-hover">
                <CircleUserRound size={28} className="text-gray-700" />
                {user?.fullName}
              </p>

              <p className="mt-1 pl-9 text-[13px] text-blog">{user?.email}</p>
            </div>

            <div className="flex flex-col gap-5">
              <button
                type="button"
                onClick={() => handleAccountClick("Orders")}
                className="flex cursor-pointer items-center gap-2 text-[16px] text-blog hover:text-hover"
              >
                <ShoppingBag size={18} />
                Orders
              </button>

              <button
                type="button"
                onClick={() => handleAccountClick("Wish list")}
                className="flex cursor-pointer items-center gap-2 text-[16px] text-blog hover:text-hover"
              >
                <Heart size={18} />
                Wish List
              </button>

              <button
                type="button"
                onClick={() => handleAccountClick("Payment & Installments")}
                className="flex cursor-pointer items-center gap-2 text-[16px] text-blog hover:text-hover"
              >
                <CircleDollarSign size={18} />
                Payments
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-2 pt-2 text-[16px] text-gray-600 hover:text-red-600"
              >
                <LogOut size={18} />
                Log out
              </button>
            </div>
          </div>
        )}
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
