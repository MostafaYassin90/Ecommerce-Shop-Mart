"use client"
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

function CartIcon({numOfCartItem}: {numOfCartItem: number}) {
  const [cartNum, setCartNum] = useState(numOfCartItem);


  useEffect(() => {
    function handler(e: CustomEvent) {
      setCartNum(e.detail)
    }
    window.addEventListener("cart-num", handler as EventListener)
  }, [])

  return (
    <Link href={"/cart"} className="relative cursor-pointer">
      <span className="absolute w-4 h-4 bg-black text-white rounded-full -top-2 -right-2 text-sm flex items-center justify-center">
        {cartNum}
      </span>
      <ShoppingCart />
    </Link>
  );
}

export default CartIcon;
