import { authOptions } from "@/auth";
import WishlistComponent from "@/components/WishlistComponent/WishlistComponent";
import { WishlistResponse } from "@/interfaces/wishlistInterface";
import { getServerSession } from "next-auth";


async function Wishlist() {
  const session = await getServerSession(authOptions);

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      headers: {
        token: session?.token as string,
      },
    },
  );
  const data: WishlistResponse = await response.json();

  console.log(data);

  return (
    <WishlistComponent data={data.count === 0 ? null : data}/>
  );
}

export default Wishlist;
