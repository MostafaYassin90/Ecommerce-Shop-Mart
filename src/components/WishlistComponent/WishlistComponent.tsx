"use client";
import { DeleteIcon, Loader2, StarIcon } from "lucide-react";
import AddToCart from "../AddToCart/AddToCart";
import { formatCurrency } from "@/helpers/formatCurrency";
import Image from "next/image";
import Link from "next/link";
import {
  RemoveFromWishlistResponse,
  WishlistResponse,
} from "@/interfaces/wishlistInterface";
import { useState } from "react";
import { deleteWishlistProductAction } from "@/actions/wishlist.action";
import toast from "react-hot-toast";

function WishlistComponent({ data }: { data: WishlistResponse | null }) {
  const [wishlist, setWishlist] = useState<WishlistResponse | null>(data);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  async function deleteWishlistProduct(productId: string) {
    setIsLoading(productId)
    const response: RemoveFromWishlistResponse =
      await deleteWishlistProductAction(productId);
    if (response.status === "success") {
      toast.success(response.message);
      setWishlist((prev) => {
        if (!prev) return prev
          const filterData = prev?.data.filter((product) => product.id !== productId)
          if (filterData.length === 0 ) {
            return null
          }
          return {
            ...prev,
            data: filterData,
            count: filterData?.length
          }
      })
    }
    setIsLoading(null)
  }

  return wishlist ? (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <div className="mb-5">
          <h3 className="font-bold text-2xl">Wishlist</h3>
          <p>{wishlist.count} items in your Wishlist</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {wishlist.data.map((product) => {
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
                    <h3 className="text-xl font-bold">
                      {formatCurrency(product.price)}
                    </h3>
                  </div>
                </Link>
                <div className="mx-5 m-3 flex items-center gap-3">
                  {/* Add To Cart */}
                  <AddToCart productId={product.id} />
                  {/* Remove From Wishlist */}
                  <button
                  disabled={product.id === isLoading ? true : false}
                    onClick={() => {
                      deleteWishlistProduct(product.id);
                    }}
                    className="border border-gray-400 py-1 px-2 rounded-md flex items-center justify-center text-red-700 cursor-pointer"
                  >
                   {product.id === isLoading ? <Loader2 size={20} className="animate-spin"/>  : <DeleteIcon />} 
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  ) : (
   <div className="min-h-[80vh] flex items-center justify-center">
      <div>
        <h3 className="text-3xl font-bold">Your Cart Is Empty</h3>
        <Link
          href={"/products"}
          className="block w-fit mx-auto bg-black text-white py-2 px-3 rounded-md mt-3 hover:bg-gray-900"
        >
          Go To Shopping
        </Link>
      </div>
    </div>
  )
}

export default WishlistComponent;
