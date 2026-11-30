import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import Header from "../../layout/header/Header";
import Breadcrumb from "../../common/Breadcrumb";
import ProductCategories from "./ProductCategories";
import ProductFilters from "./filters/ProductFilters";
import ProductCards from "./ProductCard";
import { productsData } from "./productsData";
import SelectedFilters from "./SelectedFilters";
import SortBy from "./SortBy";
import { useFavorites } from "../../../context/FavoritesContext";
import { useCart } from "../../../context/CartContext";

export default function Products() {
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  const [showFilters, setShowFilters] = useState(false);

  return (
    <div>
      <Header />

      <div className="mt-7">
        <Breadcrumb items={[{ label: "Products" }]} />
      </div>

      <div className="mt-8 flex justify-center lg:mt-12">
        <ProductCategories />
      </div>

      <div className="mt-8 flex justify-start lg:mt-12">
        <SelectedFilters />
      </div>

      {showFilters ? (
        <div className="fixed inset-0 z-50 w-screen overflow-y-auto bg-white px-3 py-6 md:hidden">
          <button
            type="button"
            onClick={() => setShowFilters(false)}
            className="absolute right-2 top-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-gray-300"
          >
            <X size={16} />
          </button>

          <ProductFilters />
        </div>
      ) : (
        <div className="mt-8 flex flex-row items-start gap-3 md:gap-5 lg:gap-10 lg:mt-12">
          <div className="hidden w-[150px] shrink-0 md:block lg:w-[270px]">
            <ProductFilters />
          </div>

          {/* محصولات */}
          <div className="min-w-0 flex-1">
            <div className="mr-0 flex items-center justify-end gap-3 md:mr-6">
              <button
                type="button"
                onClick={() => setShowFilters(true)}
                className="flex h-[35px] w-[145px] cursor-pointer items-center gap-3 rounded-[8px] bg-white px-2 text-[14px] text-black shadow-[0_2px_12px_rgba(0,0,0,0.07)] outline-none md:hidden"
              >
                <SlidersHorizontal size={17} />
                Filter
              </button>

              <SortBy />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-5">
              {productsData.map((product) => (
                <ProductCards
                  key={product.id}
                  product={product}
                  isFavorite={favorites.some((item) => item.id === product.id)}
                  onToggleFavorite={() => toggleFavorite(product)}
                  onAddToCart={() => addToCart(product)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
