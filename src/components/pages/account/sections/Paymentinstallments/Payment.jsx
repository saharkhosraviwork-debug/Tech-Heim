import { useEffect, useState } from "react";
import { SquarePen, MoveRight } from "lucide-react";
import Modal from "../../../../ui/Modal";

export default function PaymentInstallments() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // دریافت کارت‌های ذخیره‌شده
  const [cards, setCards] = useState(() => {
    try {
      const savedCards = localStorage.getItem("paymentMethods");
      return savedCards ? JSON.parse(savedCards) : [];
    } catch {
      return [];
    }
  });

  // دریافت ایمیل PayPal
  const [paypalEmail, setPaypalEmail] = useState(
    () => localStorage.getItem("paypalEmail") || ""
  );

  // اطلاعات فرم مودال
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardName: "",
    expirationDate: "",
    cvv: "",
  });

  // ذخیره کارت‌ها در Local Storage
  useEffect(() => {
    localStorage.setItem("paymentMethods", JSON.stringify(cards));
  }, [cards]);

  // ذخیره ایمیل PayPal
  useEffect(() => {
    localStorage.setItem("paypalEmail", paypalEmail);
  }, [paypalEmail]);

  // تغییر اطلاعات فرم
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // باز کردن مودال
  function openModal() {
    setIsModalOpen(true);
  }

  // بستن مودال
  function closeModal() {
    setIsModalOpen(false);

    setFormData({
      cardNumber: "",
      cardName: "",
      expirationDate: "",
      cvv: "",
    });
  }

  // ذخیره کارت
  function handleSubmit(e) {
    e.preventDefault();

    const cardNumber = formData.cardNumber.replace(/\s/g, "");

    if (!/^\d{12,19}$/.test(cardNumber)) {
      alert("Please enter a valid card number.");
      return;
    }

    if (!formData.cardName.trim()) {
      alert("Please enter the name on your card.");
      return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expirationDate)) {
      alert("Please enter expiration date in MM/YY format.");
      return;
    }

    if (!/^\d{3,4}$/.test(formData.cvv)) {
      alert("Please enter a valid CVV.");
      return;
    }

    const newCard = {
      id: Date.now(),
      cardName: formData.cardName.trim(),
      lastFourDigits: cardNumber.slice(-4),
      expirationDate: formData.expirationDate,
    };

    setCards((previousCards) => [...previousCards, newCard]);

    closeModal();
  }

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Cards</h2>

        <p className="mt-1 text-[14px] text-blog">manage payment methods</p>
      </div>

      <div className="flex flex-col gap-y-7 sm:flex-row sm:flex-wrap">
        <div className="flex items-center gap-3">
          <div className="flex w-[340px] items-center gap-2 rounded-[8px] bg-input px-4">
            <input
              type="text"
              placeholder={
                cards.length > 0
                  ? `•••• •••• •••• ${cards[cards.length - 1].lastFourDigits}`
                  : "Credit or Debit cards"
              }
              readOnly
              className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
            />

            <button
              type="button"
              onClick={openModal}
              className="cursor-pointer text-hover"
            >
              <SquarePen size={19} />
            </button>
          </div>

          <div className="flex items-center gap-2 cursor-pointer">
            <img
              src="/image/landing/footer/american.svg"
              alt="American Express"
              className="h-10 w-10"
            />

            <img
              src="/image/landing/footer/circle.svg"
              alt="Mastercard"
              className="h-12 w-12"
            />

            <img
              src="/image/landing/footer/visa.svg"
              alt="Visa"
              className="h-8 w-8"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex w-[340px] items-center gap-2 rounded-[8px] bg-input px-4">
            <input
              type="email"
              value={paypalEmail}
              onChange={(e) => setPaypalEmail(e.target.value)}
              placeholder="PayPal"
              className="h-14 flex-1 text-[14px] text-gray-700 outline-none"
            />

            <button
              type="button"
              onClick={() => setPaypalEmail("")}
              className="cursor-pointer text-hover"
              aria-label="Clear PayPal email"
            >
              <SquarePen size={19} />
            </button>
          </div>

          <div className="flex items-center gap-2 cursor-pointer">
            <img
              src="/image/landing/footer/paypol.svg"
              alt="PayPal"
              className="h-10 w-10"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <h2 className="text-[16px] font-semibold text-black">Instalments</h2>

        <button
          type="button"
          onClick={openModal}
          className="flex cursor-pointer items-center gap-2 text-[13px] text-hover"
        >
          Manage your instalment
          <MoveRight size={17} />
        </button>
      </div>

      {cards.length > 0 && (
        <div className="mt-6 flex flex-col gap-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="flex items-center justify-between text-[13px] text-blog"
            >
              <span>{card.cardName}</span>
              <span>•••• {card.lastFourDigits}</span>
              <span>{card.expirationDate}</span>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={closeModal} width="max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <h3 className="mb-2 text-[16px] font-semibold text-blue">
            Add your payment method
          </h3>

          <div className="mb-5 flex items-center justify-between">
            <div className="flex flex-col">
              <p className="text-[14px] text-gray-600 font-semibold">
                Credit or debit cards
              </p>
              <p className="text-[14px] text-gray-500">
                Tech Heim accepts major credit and debit cards.
              </p>
            </div>

            <div className="flex items-center gap-1 cursor-pointer ">
              <img
                src="/image/landing/footer/american.svg"
                alt="American Express"
                className="h-10 w-10"
              />

              <img
                src="/image/landing/footer/circle.svg"
                alt="Mastercard"
                className="h-12 w-12"
              />

              <img
                src="/image/landing/footer/visa.svg"
                alt="Visa"
                className="h-8 w-8"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative">
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder=""
                maxLength={23}
                required
                className="peer w-full rounded-[8px] border border-gray-400 px-3 py-3 text-[13px] outline-none focus:border-hover"
              />

              <label className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-white px-1 text-[13px] text-gray-400 transition-all peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-hover peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[11px]">
                Card number
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                name="cardName"
                value={formData.cardName}
                onChange={handleChange}
                placeholder=" "
                required
                className="peer w-full rounded-[8px] border border-gray-400 px-3 py-3 text-[13px] outline-none focus:border-hover"
              />

              <label className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-white px-1 text-[13px] text-gray-400 transition-all peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-hover peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[11px]">
                Name on card
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <input
                  type="text"
                  name="expirationDate"
                  value={formData.expirationDate}
                  onChange={handleChange}
                  placeholder=" "
                  maxLength={5}
                  required
                  className="peer w-full rounded-[8px] border border-gray-400 px-3 py-3 text-[13px] outline-none focus:border-hover"
                />

                <label className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-white px-1 text-[13px] text-gray-400 transition-all peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-hover peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[11px]">
                  MM/YY
                </label>
              </div>

              <div className="relative">
                <input
                  type="password"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder=" "
                  maxLength={4}
                  required
                  className="peer w-full rounded-[8px] border border-gray-400 px-3 py-3 text-[13px] outline-none focus:border-hover"
                />

                <label className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 bg-white px-1 text-[13px] text-gray-400 transition-all peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-hover peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[11px]">
                  CVV
                </label>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="rounded-[8px] border border-hover px-8 py-2.5 text-[13px] text-gray-600 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-[8px] bg-hover px-10 py-2.5 text-[13px] text-white cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
