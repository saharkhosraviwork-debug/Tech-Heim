import { useParams } from "react-router-dom";
import Header from "../../../layout/header/Header";
import { productsData } from "../productsData";
import Breadcrumb from "../../../common/Breadcrumb";
import ProductGallery from "./section/ProductGallery";
import ProductInfo from "./section/ProductInfo";
import ProductPurchase from "./section/ProductPurchase";
import TechnicalDetails from "./section/TechnicalDetails";
import SimilarProducts from "./section/SimilarProducts";
import Comments from "./section/comment";
import { useCart } from "../../../../context/CartContext";

export default function ProductDetails() {
  const { category, productInfo } = useParams();
  const { addToCart } = useCart();
  const productId = productInfo?.replace("id=", "");

  const product = productsData.find(
    (item) => item.id === Number(productId) && item.category === category
  );

  if (!product) {
    return <p>Product not found!</p>;
  }

  return (
    <div>
      <Header />

      <div className="mx-auto max-w-[1200px] px-4 py-8 cursor-pointer">
        <Breadcrumb
          items={[
            { label: "Products", to: "/products" },
            {
              label:
                product.category === "laptop" ? "Laptop" : product.category,
            },
          ]}
        />

        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="w-full lg:w-[38%]">
            <ProductGallery product={product} />
          </div>

          <div className="w-full lg:w-[30%]">
            <ProductInfo product={product} />
          </div>

          <div className="w-full lg:w-[30%]">
            <ProductPurchase product={product} />
          </div>
        </div>
        <div>
          <TechnicalDetails product={product} />
        </div>
        <div id="similar-products">
          <SimilarProducts
            product={product}
            onAddToCart={(item) => addToCart(item)}
          />
        </div>

        <div id="comments">
          <Comments />
        </div>
      </div>
    </div>
  );
}
