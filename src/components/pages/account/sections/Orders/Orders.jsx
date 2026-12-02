import { useState } from "react";
import { PackageOpen } from "lucide-react";

const ordersData = [];

const orderFilters = ["Current", "Delivered", "Canceled", "Returned"];

export default function Orders() {
  const [activeFilter, setActiveFilter] = useState("Current");

  const getOrdersByFilter = (filter) => {
    if (filter === "Current") {
      return ordersData.filter(
        (order) => order.status === "Processing" || order.status === "Shipped"
      );
    }

    return ordersData.filter((order) => order.status === filter);
  };

  const getOrderCount = (filter) => {
    return getOrdersByFilter(filter).length;
  };

  const filteredOrders = getOrdersByFilter(activeFilter);

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Order History</h2>

        <p className="mt-1 text-[14px] text-blog">
          Track, return or purchase items
        </p>
      </div>

      <div className="mb-6 flex items-center gap-6 overflow-x-auto border-b border-gray-200">
        {orderFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`relative flex shrink-0 items-center gap-2 pb-3 text-[13px] transition-colors ${
              activeFilter === filter
                ? "font-semibold text-hover"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {filter}

            <span
              className={`flex h-[20px] min-w-[20px] items-center justify-center rounded-full px-1 text-[10px] ${
                activeFilter === filter
                  ? "bg-hover text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {getOrderCount(filter)}
            </span>

            {activeFilter === filter && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-hover" />
            )}
          </button>
        ))}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="flex flex-col gap-5">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-[8px] border border-gray-200 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[12px] text-gray-400">Order ID</p>

                  <p className="mt-1 text-[13px] font-semibold text-black">
                    {order.id}
                  </p>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] text-blog">
                  {order.status}
                </span>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4">
                {order.products.map((product) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-[65px] w-[65px] rounded-md bg-gray-50 object-contain p-2"
                    />

                    <div>
                      <p className="text-[13px] font-medium text-black">
                        {product.name}
                      </p>

                      <p className="mt-1 text-[12px] text-gray-400">
                        Quantity: {product.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center px-4 text-center">
          <img src="/image/order.svg" className="mb-5" />

          <h3 className="text-[15px] font-medium text-blog">
            You have not placed any orders yet
          </h3>
        </div>
      )}
    </section>
  );
}
