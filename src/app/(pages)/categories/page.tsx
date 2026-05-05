import { CategoriesResponse } from "@/interfaces/categoriesInterface"
import Image from "next/image";
import Link from "next/link";

async function Categories() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
  const data: CategoriesResponse = await response.json();

  return (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <h2 className="text-2xl font-bold mb-5">Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">

            {
              data.data.map((category) => {
                return (
                  <div key={category._id} className="border border-gray-400 shadow-md rounded-md overflow-hidden p-5">
                   <Link href={`/categories/${category._id}`}>
                    <Image src={category.image} alt={category.name} width={300} height={150} className="block w-full h-60 object-cover"/>
                    <h3 className="font-semibold text-center mt-5">{category.name}</h3>
                   </Link>
                  </div>
                )
              })
            }

          </div>
      </div>
    </div>
  )
}

export default Categories