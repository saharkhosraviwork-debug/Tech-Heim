import Breadcrumb from "../../common/Breadcrumb";
import AccountSlider from "./AccountSlider";

export default function AccountLayout({
  children,
  activeSection,
  onSectionChange,
  user,
  onLogout,
}) {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 py-8">
      <div className="mb-7">
        <Breadcrumb
          items={[
            { label: "Account", to: "/account" },
            { label: activeSection },
          ]}
        />
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        <AccountSlider
          activeSection={activeSection}
          onSectionChange={onSectionChange}
          user={user}
          onLogout={onLogout}
        />

        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </main>
  );
}
