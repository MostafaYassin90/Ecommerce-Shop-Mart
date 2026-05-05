"use server";

import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";

// Add To Cart
export async function addToCartHandlerAction(productId: string) {
  const session = await getServerSession(authOptions);
  if (session) {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        method: "POST",
        body: JSON.stringify({ productId: productId }),
        headers: {
          token: session?.token as string,
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    return data;
  } else {
    return null;
  }
}

// Remove Cart product
export async function removeCartProductAction(productId: string) {
  const session = await getServerSession(authOptions);

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: {
        token: session?.token as string,
      },
    },
  );
  const data = await response.json();
  return data;
}


// Clear Cart
export async function clearCartAction() {
  const session = await getServerSession(authOptions)
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "DELETE",
    headers: {
      token:session?.token as string
    }
  })
  const data = await response.json();
  return data
}


// Update Product Cart
export async function updateProductCartAction(productId: string, count: number) {
  const session = await getServerSession(authOptions);
  
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
    method: "PUT",
    body: JSON.stringify({count: count}),
    headers: {
      token: session?.token as string,
      "Content-Type": "application/json"
    }
  })
  const data = await response.json();
  return data
}
