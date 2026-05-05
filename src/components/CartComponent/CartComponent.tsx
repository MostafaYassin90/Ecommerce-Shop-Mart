"use client";

import {
  clearCartAction,
  removeCartProductAction,
  updateProductCartAction,
} from "@/actions/cart.action";
import { formatCurrency } from "@/helpers/formatCurrency";
import { CartResponse } from "@/interfaces/cartInterface";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import CheckOut from "../CheckOut/CheckOut";

function CartComponent({ data }: { data: CartResponse | null }) {
  const [cart, setCart] = useState<CartResponse | null>(data);
  const [removeLoading, setRemoveLoading] = useState<string | null>(null);
  const [clearLoading, setClearLoading] = useState<boolean>(false);
  const [updateLoading, setUpdateLoading] = useState<string | null>(null);

  // Remove Cart Product
  async function removeCartProduct(productId: string) {
    setRemoveLoading(productId);
    const response: CartResponse = await removeCartProductAction(productId);
    if (response.status === "success") {
      toast.success("Product Removed Successfully");
      setCart(response);
      dispatchEvent(
        new CustomEvent("cart-num", { detail: response.numOfCartItems }),
      );
    }
    setRemoveLoading(null);
  }

  // Clear Cart
  async function clearCart() {
    setClearLoading(true);
    const response = await clearCartAction();
    if (response.message === "success") {
      setCart(null);
      dispatchEvent(new CustomEvent("cart-num", { detail: 0 }));
    }
    setClearLoading(false);
  }

  // Update Product Cart
  async function updateProductCart(productId: string, count: number) {
    setUpdateLoading(productId);
    const response: CartResponse = await updateProductCartAction(
      productId,
      count,
    );
    if (response.status === "success") {
      setCart(response);
    }
    setUpdateLoading(null);
  }

  return cart ? (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Cart Item */}
          <div className="col-span-2">
            {cart.data.products.map((item) => {
              return (
                <div
                  key={item._id}
                  className="p-5 border border-gray-400 shadow-md rounded-md mb-5 flex items-start gap-5"
                >
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    width={300}
                    height={150}
                    className="block w-20"
                  />
                  <div className="flex-1 flex items-start justify-between">
                    <div>
                      <p className="font-bold mb-2">{item.product.title}</p>
                      <small className="block mb-2">
                        {item.product.brand.name} - {item.product.category.name}
                      </small>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => {
                            updateProductCart(item.product.id, item.count - 1);
                          }}
                          className="w-6 h-6 rounded-md flex items-center justify-center border border-gray-400 cursor-pointer hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="font-semibold">
                          {item.product.id === updateLoading ? (
                            <Loader2 size={10} className="animate-spin" />
                          ) : (
                            item.count
                          )}
                        </span>
                        <button
                          onClick={() => {
                            updateProductCart(item.product.id, item.count + 1);
                          }}
                          className="w-6 h-6 rounded-md flex items-center justify-center border border-gray-400 cursor-pointer hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold">{formatCurrency(item.price)}</p>
                      <small className="block mb-5">Each</small>
                      <button
                        disabled={
                          item.product.id === removeLoading ? true : false
                        }
                        onClick={() => {
                          removeCartProduct(item.product.id);
                        }}
                        className="flex items-center gap-2 text-sm text-red-700 hover:underline cursor-pointer"
                      >
                        {item.product.id === removeLoading ? (
                          <Loader2 size={20} className="animate-spin" />
                        ) : (
                          "Remove"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="col-span-1">
            <div className="p-5 border border-gray-400 shadow-md rounded-md">
              <h3 className="text-xl font-bold mb-3">Order Summary</h3>
              <div className="flex items-center justify-between mb-3">
                <p>Subtotal ({cart.numOfCartItems} items)</p>
                <p className="font-bold">
                  {formatCurrency(cart.data.totalCartPrice)}
                </p>
              </div>
              <div className="flex items-center justify-between mb-3">
                <p>Shipping</p>
                <p className="font-bold text-green-700">Free</p>
              </div>
              <hr className="my-3" />
              <div className="flex items-center justify-between mb-3">
                <p>Total</p>
                <p className="font-bold">
                  {formatCurrency(cart.data.totalCartPrice)}
                </p>
              </div>
              <Link
                href={"/products"}
                className="block border border-gray-400 text-center w-full py-2 px-3 rounded-md cursor-pointer hover:bg-gray-200 mb-3"
              >
                Continue Shopping
              </Link>
             <CheckOut cartId={cart.cartId}/>
            </div>
            <button
              disabled={clearLoading}
              onClick={() => {
                clearCart();
              }}
              className="flex items-center justify-center gap-2 w-fit ms-auto mt-3 border border-gray-400 rounded-md py-2 px-3 text-red-700 hover:bg-gray-100 cursor-pointer"
            >
              {" "}
              {clearLoading && (
                <Loader2 size={20} className="animate-spin" />
              )}{" "}
              Clear Cart
            </button>
          </div>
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
  );
}

export default CartComponent;
