import { Trash2, ShoppingCart } from "lucide-react";
import { useFavorites } from "../../../../../context/FavoritesContext";

export default function Wish_list() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-black">Wish list</h2>
        <p className="mt-1 text-[14px] text-blog">
          See your favorites list here
        </p>
      </div>

      {favorites.length === 0 ? (
        <p className="py-8 text-center text-[14px] text-blog">
          Your wish list is empty.
        </p>
      ) : (
        <div className="flex flex-wrap gap-5">
          {favorites.map((product) => (
            <div
              key={product.id}
              className="relative w-full h-[290px] max-w-[260px] rounded-[8px] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.07)]"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-[150px] w-full object-contain"
              />
              <div
                className="mt-2 h-[1px] w-full"
                style={{
                  background:
                    "linear-gradient(to right, #0C68F44D 0%, #0C68F4 30%, #0C68F4 70%, #0C68F44D 100%)",
                }}
              />

              <h3 className="mt-3 truncate text-[14px] text-black">
                {product.name}
              </h3>

              <button
                type="button"
                onClick={() => toggleFavorite(product)}
                className="absolute right-4 bottom-7 text-gray-500 hover:text-red-600 cursor-pointer"
              >
                <Trash2 size={19} />
              </button>

              <button
                type="button"
                // onClick={onAddToCart}
                className="flex items-center justify-center gap-2 rounded-[8px] border border-hover px-3 py-2 text-[13px] text-hover transition-colors hover:opacity-90 cursor-pointer mt-7"
              >
                <ShoppingCart size={17} />
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
