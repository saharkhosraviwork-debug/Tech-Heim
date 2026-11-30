import {
  UserRound,
  UserRoundPen,
  CircleDollarSign,
  ShoppingBasket,
  Heart,
  Gift,
  ShieldCheck,
  Bell,
  MessageCircle,
  LogOut,
} from "lucide-react";

const menuItems = [
  { title: "Personal Data", icon: UserRoundPen },
  { title: "Payment & Installments", icon: CircleDollarSign },
  { title: "Orders", icon: ShoppingBasket },
  { title: "Wish list", icon: Heart },
  { title: "Discounts", icon: Gift },
  { title: "Security & access", icon: ShieldCheck },
  { title: "Notification", icon: Bell },
  { title: "Contact us", icon: MessageCircle },
];


export default function AccountSlider({
  activeSection,
  onSectionChange,
  user,
  onLogout,
}) {
  return (
    <section className="h-fit w-full rounded-[8px] bg-account py-3  md:w-[280px]">
      <div className="mb-2 flex gap-4 pl-3">
        <div className="flex items-center justify-center rounded-full border-2 border-gray-300">
          <UserRound size={30} className="text-gray-400" />
        </div>

        <p className="truncate text-[18px] font-semibold text-blue">
          {user?.fullName || "User"}
        </p>
      </div>

      <div className="flex flex-col">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.title;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onSectionChange(item.title)}
              className={`flex items-center gap-4 border-l-2 px-2 py-4.5 text-left text-[16px] transition cursor-pointer ${
                isActive
                  ? "border-hover text-hover"
                  : "border-transparent text-black hover:text-hover hover:bg-gray-100"
              }`}
            >
              <Icon size={20} strokeWidth={1.7} />
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onLogout}
        className="flex w-full items-center gap-2 border-l-2 border-transparent px-2 py-5 text-left text-[16px] text-red-600 transition hover:text-red-600 cursor-pointer"
      >
        <LogOut size={20} strokeWidth={1.7} />
        <span>Log out</span>
      </button>
    </section>
  );
}
