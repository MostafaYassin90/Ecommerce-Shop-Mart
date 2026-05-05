import AddToCart from "@/components/AddToCart/AddToCart";
import AddToWishlist from "@/components/AddToWishlist/AddToWishlist";
import ProductCard from "@/components/ProductCard/ProductCard";
import { formatCurrency } from "@/helpers/formatCurrency";
import { ProductsResponse } from "@/interfaces/productInterface";
import { Heart, ShoppingCart, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

async function Products() {
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products",
  );
  const data: ProductsResponse = await response.json();

  return (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {data.data.map((product) => {
            return (
              <ProductCard product={product}/>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Products;
