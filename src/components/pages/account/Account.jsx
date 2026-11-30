
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useLoginState } from "../../../context/StateLogin";
import AccountLayout from "./AccountLayout";
import PersonalData from "./sections/personaldata/PersonalData";
import PaymentInstallments from "./sections/Paymentinstallments/Payment";
import Orders from "./sections/Orders/Orders";
import Wish_list from "./sections/Wishlist/WishList";
import Discounts from "./sections/Discounts/Discounts";
import SecuritySetting from "./sections/Security/Security";
import Notification from "./sections/Notification/Notification";
import Contact_Us from "./sections/ContactUs-account/ContactUs";

export default function Account() {
  const { user, logout } = useLoginState();

  const [searchParams, setSearchParams] = useSearchParams();

  const sections = {
    "Personal Data": PersonalData,
    "Payment & Installments": PaymentInstallments,
    Orders: Orders,
    "Wish list": Wish_list,
    Discounts: Discounts,
    "Security & access": SecuritySetting,
    Notification: Notification,
    "Contact Us": Contact_Us,
  };

  const sectionFromUrl = searchParams.get("section");

  const [activeSection, setActiveSection] = useState(
    sections[sectionFromUrl] ? sectionFromUrl : "Personal Data"
  );

  function handleSectionChange(section) {
    setActiveSection(section);
    setSearchParams({ section });
  }

  const ActiveSection = sections[activeSection];

  return (
    <AccountLayout
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
      user={user}
      onLogout={logout}
    >
      <ActiveSection user={user} />
    </AccountLayout>
  );
}
