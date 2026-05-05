import { authOptions } from "@/auth"
import OrdersComponent from "@/components/OrdersComponent/OrdersComponent"
import { getServerSession } from "next-auth"

function AllOrders() {  

  return (
   <OrdersComponent />
  )
}

export default AllOrders