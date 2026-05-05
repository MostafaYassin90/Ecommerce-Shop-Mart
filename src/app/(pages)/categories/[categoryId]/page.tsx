import CategoriesProducts from "@/components/CategoriesProducts/CategoriesProducts";
import { Params } from "next/dist/server/request/params"

async function CategoryDetails({params}: {params: Params}) {
  const {categoryId} = await params;
  
  return (
    <CategoriesProducts categoryId={categoryId}/>
  )
}

export default CategoryDetails