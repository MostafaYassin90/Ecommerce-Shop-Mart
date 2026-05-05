import { BrandsResponse } from "@/interfaces/brandsInterface";
import Image from "next/image";
import Link from "next/link";

async function Brands() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
  const data: BrandsResponse = await response.json();

  return (
    <div className="py-12 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-10">Brands</h2>

        <div className="grid grid-cols- sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {
            data.data.map((brnad) => {
              return (
                <div key={brnad._id} className="p-3 border border-gray-400 rounded-md overflow-hidden shadow">
                  <Link href={`/brands/${brnad._id}`}>
                    <Image src={brnad.image} alt={brnad.name} width={300} height={150} className="block w-full"/>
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

export default Brands