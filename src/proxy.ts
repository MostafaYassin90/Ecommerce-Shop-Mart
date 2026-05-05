import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = ["/profile", "/cart", "/allorders"];
const protectedAuth = ["/login", "/register"];


async function middleware(req: NextRequest) {
  const token = await getToken({req});
  
  if (protectedRoutes.includes(req.nextUrl.pathname)) {
    if (token) {
      return NextResponse.next()
    }else {
      //  http://localhost:3000/login?url=cart
      const redirect = new URL("/login", process.env.BASE_URL)
      redirect.searchParams.set("url", req.nextUrl.pathname)
      return NextResponse.redirect(redirect)
    }
  }

  if (protectedAuth.includes(req.nextUrl.pathname)) {
    if (token) {
      const redirect = new URL("/", process.env.BASE_URL)
      return NextResponse.redirect(redirect)
    }else {
      return NextResponse.next()
    }
  }

  return NextResponse.next()

}

export default middleware;