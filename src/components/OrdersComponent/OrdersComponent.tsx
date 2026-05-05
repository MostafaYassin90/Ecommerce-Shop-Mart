"use client"

import { formatCurrency } from "@/helpers/formatCurrency";
import { Order, OrdersResponse } from "@/interfaces/orderInterface";
import { useEffect, useState } from "react"

function OrdersComponent() {
  const [orders, setOrders] = useState<Order[] | []>([]);

  // Get All Orders
  async function getAllOrders() {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${window.localStorage.getItem("cart-owner")}`)
    const data: OrdersResponse = await response.json()
    setOrders(data)
    console.log(data)
  }

  useEffect(() => {
    getAllOrders()
  }, [])

  return (
   <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
          {
            orders.map((order) => {
              return (
                <div key={order.id} className="mb-10 p-5 border border-gray-400 rounded-md overflow-hidden shadow-md grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                  <div>
                    <p>name: {order.user.name}</p>
                    <p>Email: {order.user.email}</p>
                    <p>Phone: {order.user.phone}</p>
                  </div>
                  <div>
                    <p>City: {order.shippingAddress.city}</p>
                    <p>Details: {order.shippingAddress.details}</p>
                  </div>
                  <div>
                    <p>Payment: {order.paymentMethodType}</p>
                    <p>Paid: {order.isPaid ? "Paid" : "Not Paid"}</p>
                    <p>Delivered: {order.isDelivered ? "Delivered" : "Pending"}</p>
                  </div>
                  <div>
                    <p>Price: {formatCurrency( order.totalOrderPrice)}</p>
                  </div>
                </div>
              )
            })
          }
      </div>
    </div>
  )
}

export default OrdersComponent