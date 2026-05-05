import { authOptions } from "@/auth"
import CartComponent from "@/components/CartComponent/CartComponent"
import { CartResponse } from "@/interfaces/cartInterface";
import { getServerSession } from "next-auth"

async function Cart() {
  const session = await getServerSession(authOptions);

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: {
      token: session?.token as string
    }
  })
  const data: CartResponse = await response.json();
 
  return (
    <CartComponent data={data.numOfCartItems === 0 ? null : data}/>
  )
}

export default Cart