"use server";

import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";

//  Add Product To Wishlist
export async function addToWishLishHandlerAction(productId: string) {
  const session = await getServerSession(authOptions);

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
    method: "POST",
    body: JSON.stringify({productId: productId}),
    headers: {
      token: session?.token as string,
      "Content-Type": "application/json"
    }
  })
  const data = await response.json();
  return data
}


// Remove Product From Wishlist

export async function deleteWishlistProductAction(productId: string) {
    const session = await getServerSession(authOptions);

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      method: "DELETE",
      headers: {
        token: session?.token as string
      }
    })
    const data = await response.json();
    return data
}

