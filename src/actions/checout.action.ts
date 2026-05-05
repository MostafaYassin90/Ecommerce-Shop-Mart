"use server"

import { authOptions } from "@/auth";
import { ShippingAddressInterface } from "@/interfaces/checkoutInterface";
import { getServerSession } from "next-auth";


export async function checkoutHandlerAction(cartId: string, shippingAddress: ShippingAddressInterface) {
  const session = await getServerSession(authOptions);
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${process.env.BASE_URL}`, {
    method: "post",
    body: JSON.stringify({shippingAddress: shippingAddress}),
    headers: {
      token: session?.token as string,
      "Content-Type": "application/json" 
    }
  })
  const data = response.json();
  return data
}