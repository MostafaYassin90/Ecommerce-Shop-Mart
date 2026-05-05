import Slider from "@/components/Slider/Slider";
import { formatCurrency } from "@/helpers/formatCurrency";
import { Product } from "@/interfaces/productInterface";
import { Heart, ShoppingCart, StarIcon } from "lucide-react";
import { Params } from "next/dist/server/request/params";

async function ProductDetails({ params }: { params: Params }) {
  const { productId } = await params;

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${productId}`,
  );
  const { data: product }: { data: Product } = await response.json();

  return (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border border-gray-400 shadow items-center rounded-md p-5">
          <div className="col-span-1">
            <Slider images={product.images} />
          </div>
          <div className="col-span-2">
            <small>{product.brand.name}</small>
            <h3 className="text-lg font-bold">{product.title}</h3>
            <p>{product.description}</p>
            <small>{product.category.name}</small>
            <div className="flex items-center gap-3 my-2">
              <div className="flex items-center">
                <StarIcon fill="gold" color="gold" size={20} />
                <StarIcon fill="gold" color="gold" size={20} />
                <StarIcon fill="gold" color="gold" size={20} />
                <StarIcon fill="gold" color="gold" size={20} />
                <StarIcon fill="gold" color="gold" size={20} />
              </div>
              <small>({product.ratingsAverage})</small>
            </div>
            <h3 className="text-xl font-bold">
              {formatCurrency(product.price)}
            </h3>
            <div className="mx-5 mt-3 flex items-center gap-3">
              <button className="w-80 flex items-center justify-center gap-2 text-sm font-semibold bg-black text-white py-2 px-3 rounded-md hover:bg-gray-900 cursor-pointer">
                <ShoppingCart size={20} /> Add To Cart
              </button>
              <button className="w-8 bg-gray-100 border border-gray-400 h-9 py-1.5 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-200">
                {" "}
                <Heart size={20} />{" "}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
