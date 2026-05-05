import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ShoppingCart, UserIcon } from "lucide-react";
import NavLinks from "../NavLinks/NavLinks";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import Logout from "../Logout/Logout";
import CartIcon from "../CartIcon/CartIcon";
import { CartResponse } from "@/interfaces/cartInterface";

async function Navbar() {
  const session = await getServerSession(authOptions);
  let data: CartResponse | null = null;

  if (session) {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
      headers: {
        token: session.token as string
      }
    })
     data = await response.json()
  }

  return (
    <div className="py-4 px-[3vw] xl:px-[7vw] shadow-md bg-gray-50">
      <div className="container mx-auto">
        <div className="flex flex-col max-md:gap-5 md:flex-row  items-center justify-between">
          {/* Logo */}
          <Link href={"/"} className="text-xl font-bold">
            Shop Mart
          </Link>

          {/* NavLinks */}
          <NavLinks />

          {/* NavAction */}
          <div className="flex items-center gap-5">
            {/* DropDown Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="cursor-pointer">
                <UserIcon />
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  {session ? (
                    <>
                      <DropdownMenuItem>
                        <Link href={"/profile"}>Profile</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href={"/wishlist"}>Wishlist</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href={"/allorders"}>All Orders</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">
                        <Logout/>
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <DropdownMenuItem>
                        <Link href={"/login"}>Login</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href={"/register"}>Register</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {/* Cart */}
            {session && data && (
              <CartIcon numOfCartItem={data?.numOfCartItems}/>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
