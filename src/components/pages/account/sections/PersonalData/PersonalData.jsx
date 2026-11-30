import { useEffect, useState } from "react";
import {
  SquarePen,
  UserRound,
  Mail,
  Phone,
  KeyRound ,
  MapPin,
  Map,
} from "lucide-react";
import { useLoginState } from "../../../../../context/StateLogin";
import Modal from "../../../../ui/Modal";

export default function PersonalData() {
  const { user, updateUser } = useLoginState();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedField, setSelectedField] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    postalCode: "",
  });

  // باز کردن مودال
  function openModal(field) {
    setSelectedField(field);
    setIsModalOpen(true);
  }

  // بستن مودال
  function closeModal() {
    setIsModalOpen(false);
    setSelectedField("");
  }

  // قرار دادن اطلاعات فعلیداخل فرم مودال
  useEffect(() => {
    if (isModalOpen) {
      const nameParts = (user?.fullName || "").trim().split(" ");

      setFormData({
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" "),
        email: user?.email || "",
        password: "",
        phone: user?.phone || "",
        address: user?.address || "",
        postalCode: user?.postalCode || "",
      });
    }
  }, [isModalOpen, user]);

  // مدیریت تغییر ورودی‌های مودال
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  //   ذخیره کردن اطلاعتی که تو موداله
  function handleSubmit(event) {
    event.preventDefault();

    if (selectedField === "name") {
      updateUser({
        fullName: `${formData.firstName} ${formData.lastName}`.trim(),
      });
    }

    if (selectedField === "email") {
      updateUser({
        email: formData.email,
      });
    }

    if (selectedField === "phone") {
      updateUser({
        phone: formData.phone,
      });
    }

    if (selectedField === "address") {
      updateUser({
        address: formData.address,
      });
    }

    if (selectedField === "postalCode") {
      updateUser({
        postalCode: formData.postalCode,
      });
    }

    closeModal();
  }
  let modalTitles = {
    name: "First name and Last name ",
    email: "Email",
    password: "Change Password",
    phone: " Phone Number",
    address: "Address",
    postalCode: "Postal Code",
  };

  return (
      <section>
        <div className="mb-6">
          <h2 className="text-[18px] font-semibold text-black">
            Identification
          </h2>
          <p className="mt-1 text-[14px] text-blog">Verify your identity</p>
        </div>

        <div className="flex flex-col gap-y-2 gap-x-5 sm:flex-row sm:flex-wrap">
          <div className="w-full max-w-[320px]">
            <label className="mb-2 ml-4 text-[13px] text-gray-500">
              Full name
            </label>

            <div className="flex items-center gap-2 rounded-[8px] bg-input px-4">
              <UserRound size={18} className="text-gray-700" />

              <input
                type="text"
                value={user?.fullName || ""}
                readOnly
                className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() => openModal("name")}
                className="cursor-pointer text-hover"
              >
                <SquarePen size={19} />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[320px]">
            <label className="mb-2 ml-4 text-[13px] text-gray-500">
              E-mail Address
            </label>

            <div className="flex items-center gap-2 rounded-[8px] bg-input px-3">
              <Mail size={18} className="text-gray-700" />

              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() => openModal("email")}
                className="cursor-pointer text-hover"
              >
                <SquarePen size={19} />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[320px]">
            <label className="mb-2 ml-4 text-[13px] text-gray-500">
              Phone number
            </label>

            <div className="flex items-center gap-2 rounded-[8px] bg-input px-3">
              <Phone size={18} className="text-gray-700" />

              <input
                type="tel"
                value={user?.phone || ""}
                onChange={(e) => updateUser({ phone: e.target.value })}
                placeholder="+12345678910"
                className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() => openModal("phone")}
                className="cursor-pointer text-hover"
              >
                <SquarePen size={19} />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[320px]">
            <label className="mb-2 ml-4 text-[13px] text-gray-500">
              Password
            </label>

            <div className="flex items-center gap-2 rounded-[8px] bg-input px-3">
              <KeyRound  size={18} className="text-gray-700" />

              <input
                type="password"
                value="password"
                readOnly
                className="h-14 flex-1  text-[14px] text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() => openModal("password")}
                className="cursor-pointer text-hover"
              >
                <SquarePen size={19} />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[320px]">
            <label className="mb-2 ml-4  text-[13px] text-gray-500">
              Address
            </label>

            <div className="flex items-center gap-2 rounded-[8px] bg-input px-3">
              <MapPin size={18} className=" text-gray-700" />

              <input
                type="text"
                value={user?.address || ""}
                onChange={(e) => updateUser({ address: e.target.value })}
                placeholder="HubSpot, 25 First Street, Cambridge MA 02141, United States"
                className="h-14 flex-1  text-[14px] text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() => openModal("address")}
                className="cursor-pointer text-hover"
              >
                <SquarePen size={19} />
              </button>
            </div>
          </div>

          <div className="w-full max-w-[320px]">
            <label className="mb-2 ml-4 text-[13px] text-gray-500">
              Postal code
            </label>

            <div className="flex items-center gap-2 rounded-[8px] bg-input px-3">
              <Map size={18} className="text-gray-700" />

              <input
                type="text"
                value={user?.postalCode || ""}
                onChange={(e) => updateUser({ postalCode: e.target.value })}
                placeholder="Postal code"
                className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
              />

              <button
                type="button"
                onClick={() => openModal("postalCode")}
                className="cursor-pointer text-hover"
              >
                <SquarePen size={19} />
              </button>
            </div>
          </div>
        </div>

        <Modal isOpen={isModalOpen} onClose={closeModal} width="max-w-[350px]">
          <form onSubmit={handleSubmit}>
            <h2 className="mb-5 text-center text-[18px] font-semibold text-black">
              {modalTitles[selectedField]}
            </h2>

            <div className="flex flex-col gap-4">
              {selectedField === "name" && (
                <>
                  <div>
                    <label className="text-[12px] ml-2 text-gray-600">
                      First name
                    </label>

                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="h-10 w-full rounded-[8px] border border-gray-200 px-3 text-[14px] outline-none focus:border-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[12px] ml-2 text-gray-600">
                      Last name
                    </label>

                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="h-10 w-full rounded-[8px] border border-gray-200 px-3 text-[14px] outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </>
              )}

              {selectedField === "email" && (
                <div>
                  <label className="text-[12px] ml-2 text-gray-600">
                    Email address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-10 w-full rounded-[8px] border border-gray-200 px-3 text-[16px] outline-none focus:border-blue-500"
                    required
                  />
                </div>
              )}

              {selectedField === "phone" && (
                <div>
                  <label className="text-[12px] ml-2 text-gray-600">
                    Phone number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="h-10 w-full rounded-[8px] border border-gray-200 px-3 text-[16px] outline-none focus:border-blue-500"
                    required
                  />
                </div>
              )}

              {selectedField === "address" && (
                <div>
                  <label className="text-[12px] ml-2 text-gray-600">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your address"
                    rows={3}
                    className="w-full resize-none rounded-[8px] border border-gray-200 p-3 text-[16px] outline-none focus:border-blue-500"
                    required
                  />
                </div>
              )}

              {selectedField === "postalCode" && (
                <div>
                  <label className="text-[12px] ml-2 text-gray-600">
                    Postal code
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="Enter postal code"
                    className="h-10 w-full rounded-[8px] border border-gray-200 px-3 text-[16px] outline-none focus:border-blue-500"
                    required
                  />
                </div>
              )}

              {selectedField === "password" && (
                <div>
                  <label className="text-[12px] ml-2 text-gray-600">
                    New password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter new password"
                    className="h-10 w-full rounded-[8px] border border-gray-200 px-3 text-[16px] outline-none focus:border-blue-500"
                  />
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={selectedField === "password"}
                className="min-w-[140px] cursor-pointer rounded-[8px] bg-blue-600 px-6 py-2.5 text-[15px] text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </form>
        </Modal>
      </section>
  );
}
