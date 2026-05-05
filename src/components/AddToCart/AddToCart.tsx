"use client";

import { addToCartHandlerAction } from "@/actions/cart.action";
import { CartResponse } from "@/interfaces/cartInterface";
import { Loader2, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

function AddToCart({productId}: {productId: string}) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter()

  async function addToCartHandler(productId: string) {
    try {
      setIsLoading(true)
      const response: CartResponse = await addToCartHandlerAction(productId)
      if (response === null) {
        router.push("/login")
      }
      if (response.status === "success") {
        toast.success(response.message!)
        dispatchEvent(new CustomEvent("cart-num", {detail: response.numOfCartItems}))
         window.localStorage.setItem("cart-owner", response.data.cartOwner) 
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button disabled={isLoading} onClick={() => {addToCartHandler(productId)}} className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold bg-black text-white py-2 px-3 rounded-md hover:bg-gray-900 cursor-pointer">
      {isLoading ? <Loader2 size={20} className="animate-spin"/> : <ShoppingCart size={20} />}  Add To Cart
    </button>
  );
}

export default AddToCart;
