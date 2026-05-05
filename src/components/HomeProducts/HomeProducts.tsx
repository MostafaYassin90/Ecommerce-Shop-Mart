"use client";
import { Product, ProductsResponse } from "@/interfaces/productInterface";
import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

function HomeProducts() {
  const [products, setProducts] = useState<Product[] | []>([])

  // Get All Products
  async function getAllProducts() {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/products")
    const data: ProductsResponse = await response.json();
    setProducts(data.data)
  }

  useEffect(() => {
    getAllProducts()
  }, [])

  return (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <h2 className="mb-10 text-3xl font-bold">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {
            products.map((product) => {
              return (
                <ProductCard product={product}/>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default HomeProducts