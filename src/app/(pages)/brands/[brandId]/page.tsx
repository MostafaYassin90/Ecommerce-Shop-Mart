import BrandsProducts from "@/components/BrandsProducts/BrandsProducts";
import { Params } from "next/dist/server/request/params"

async function BrandDetails({params}: {params: Params}) {
  const {brandId} = await params;

  return (
    <BrandsProducts brandId={brandId}/>
  )
}

export default BrandDetails