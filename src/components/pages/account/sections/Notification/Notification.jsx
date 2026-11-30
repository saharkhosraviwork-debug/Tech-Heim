import { useState } from "react";
import { Mail, Truck, Smartphone, Radar } from "lucide-react";

export default function Notification() {
  const [emails, setEmails] = useState(true);
  const [orderDelivered, setOrderDelivered] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [productAvailability, setProductAvailability] = useState(true);

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Notification</h2>

        <p className="mt-1 text-[14px] text-blog">
          Manage your notification settings
        </p>
      </div>

      <div className="flex max-w-[650px] flex-wrap gap-y-7 ">
        <div className="flex w-full items-start justify-between gap-3 sm:w-1/2 sm:pr-6">
          <div className="flex items-start gap-2">
            <Mail size={20} className="mt-0.5 shrink-0 text-black" />

            <div>
              <h3 className="text-[14px] text-black">Emails</h3>

              <p className="mt-1 text-[13px] leading-[20px] text-blog">
                We write emails to let you know what's important, like: new
                order, confirmations
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEmails(!emails)}
            className={`relative mt-0.5 h-[25px] w-[55px] shrink-0 cursor-pointer rounded-full ${
              emails ? "bg-hover" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white ${
                emails ? "left-[34px]" : "left-[4px]"
              }`}
            />
          </button>
        </div>

        <div className="flex w-full items-start justify-between gap-3 sm:w-1/2">
          <div className="flex items-start gap-2">
            <Truck size={20} className="mt-0.5 shrink-0 text-black" />

            <div>
              <h3 className="text-[14px] text-black">Order Delivered</h3>

              <p className="mt-1 text-[13px] leading-[20px] text-blog">
                You will be noticed once the order is delivered
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOrderDelivered(!orderDelivered)}
            className={`relative mt-0.5 h-[25px] w-[55px] shrink-0 cursor-pointer rounded-full ${
              orderDelivered ? "bg-hover" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white ${
                orderDelivered ? "left-[34px]" : "left-[4px]"
              }`}
            />
          </button>
        </div>

        <div className="flex w-full items-start justify-between gap-3 sm:w-1/2 sm:pr-6">
          <div className="flex items-start gap-2">
            <Smartphone size={20} className="mt-0.5 shrink-0 text-black" />

            <div>
              <h3 className="text-[14px] text-black">Push to your Device</h3>

              <p className="mt-1 text-[13px] leading-[20px] text-blog">
                Receive notifications about your order status, promotions and
                other updates
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPushNotifications(!pushNotifications)}
            className={`relative mt-0.5 h-[25px] w-[55px] shrink-0 cursor-pointer rounded-full ${
              pushNotifications ? "bg-hover" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white ${
                pushNotifications ? "left-[34px]" : "left-[4px]"
              }`}
            />
          </button>
        </div>

        <div className="flex w-full items-start justify-between gap-3 sm:w-1/2">
          <div className="flex items-start gap-2">
            <Radar size={20} className="mt-0.5 shrink-0 text-black" />

            <div>
              <h3 className="text-[14px] text-black">Product's availability</h3>

              <p className="mt-1 text-[13px] leading-[20px] text-blog">
                You will be noticed when product gets available
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setProductAvailability(!productAvailability)}
            className={`relative mt-0.5 h-[25px] w-[55px] shrink-0 cursor-pointer rounded-full ${
              productAvailability ? "bg-hover" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white ${
                productAvailability ? "left-[34px]" : "left-[4px]"
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
