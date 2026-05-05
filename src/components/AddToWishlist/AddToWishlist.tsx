"use client"
import { addToWishLishHandlerAction } from "@/actions/wishlist.action";
import { AddToWishlistResponse } from "@/interfaces/wishlistInterface";
import { Heart, Loader2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

function AddToWishlist({productId}: {productId: string}) {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function addToWishLishHandler(productId: string) {
    setIsLoading(true)
      const response: AddToWishlistResponse = await addToWishLishHandlerAction(productId)
      if (response.status === "success") {
        toast.success(response.message)
      }
      setIsLoading(false)
  }

  return (
    <button disabled={isLoading} onClick={() => {addToWishLishHandler(productId)}} className="w-8 bg-gray-100 border border-gray-400 h-9 py-1.5 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-200">
      {isLoading ? <Loader2 size={20} className="animate-spin"/> : <Heart size={20} /> }
    </button>
  );
}

export default AddToWishlist;
