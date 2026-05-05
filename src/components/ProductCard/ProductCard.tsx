import AddToWishlist from "../AddToWishlist/AddToWishlist";
import AddToCart from "../AddToCart/AddToCart";
import { formatCurrency } from "@/helpers/formatCurrency";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/interfaces/productInterface";

function ProductCard({product}: {product:Product}) {
  return (
    <div
      key={product.id}
      className="border border-gray-200 rounded-md overflow-hidden shadow"
    >
      <Link href={`/products/${product.id}`}>
        <Image
          src={product.imageCover}
          alt={product.title}
          width={300}
          height={150}
          className="block w-full"
        />
        <div className="p-3">
          <small>{product.brand.name}</small>
          <h3 className="font-bold line-clamp-1">{product.title}</h3>
          <small>{product.category.name}</small>
          <div className="flex items-center gap-3 my-2">
            <div className="flex items-center">
              <StarIcon fill="gold" color="gold" size={20} />
              <StarIcon fill="gold" color="gold" size={20} />
              <StarIcon fill="gold" color="gold" size={20} />
              <StarIcon fill="gold" color="gold" size={20} />
              <StarIcon fill="gold" color="gold" size={20} />
            </div>
            <small>({product.ratingsAverage})</small>
          </div>
          <h3 className="text-xl font-bold">{formatCurrency(product.price)}</h3>
        </div>
      </Link>
      <div className="mx-5 m-3 flex items-center gap-3">
        {/* Add To Cart */}
        <AddToCart productId={product.id} />
        {/* Add To Wishlist */}
        <AddToWishlist productId={product.id} />
      </div>
    </div>
  );
}

export default ProductCard;
