"use client";

import { SingleCategoryResponse } from "@/interfaces/categoriesInterface";
import { Product, ProductsResponse } from "@/interfaces/productInterface";
import { ParamValue } from "next/dist/server/request/params";
import Link from "next/link";
import { useEffect, useState } from "react";
import AddToWishlist from "../AddToWishlist/AddToWishlist";
import AddToCart from "../AddToCart/AddToCart";
import { formatCurrency } from "@/helpers/formatCurrency";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import ProductCard from "../ProductCard/ProductCard";

function CategoriesProducts({ categoryId }: { categoryId: ParamValue }) {
  const [categoryName, setCategoryName] = useState<string>("");
  const [allProducts, setAllProducts] = useState<Product[] | []>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[] | []>([]);

  // Get Single Category
  async function getSingleCategory() {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`,
    );
    const data: SingleCategoryResponse = await response.json();
    setCategoryName(data.data.name);
  }

  // Get All Products
  async function getAllProducts() {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/products",
    );
    const data: ProductsResponse = await response.json();
    console.log(data.data);
    setAllProducts(data.data);
  }

  useEffect(() => {
    getSingleCategory();
    getAllProducts();
  }, [categoryId]);

  useEffect(() => {
    if (categoryName === "" || allProducts.length === 0) {
      return;
    }
    const filtered = allProducts.filter(
      (product) => product.category.name === categoryName,
    );
    setFilteredProducts(filtered);
  }, [categoryName, allProducts]);

  return filteredProducts.length > 0 ? (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <div className="mb-10">
          <h3 className="text-3xl font-bold">{categoryName}</h3>
          <p>Products in this category</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {filteredProducts.map((product) => {
            return (
              <ProductCard product={product}/>
            );
          })}
        </div>
      </div>
    </div>
  ) : (
    <div className="h-[90vh] flex items-center justify-center">
      <div>
        <h3 className="text-5xl font-bold mb-3">
          {categoryName} Is Not Found.
        </h3>
        <Link
          href={"/products"}
          className="block w-fit bg-black py-2 px-3 text-white rounded-md mx-auto cursor-pointer hover:bg-gray-900"
        >
          Go To Shopping
        </Link>
      </div>
    </div>
  );
}

export default CategoriesProducts;
