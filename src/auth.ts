import CredentialsProvider from "next-auth/providers/credentials";
import { SuccessLogin } from "./interfaces/authInterface";
import { AuthOptions } from "next-auth";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Shop Mart",
      credentials: {
        email: {placeholder: "Example.gmail.com", type: "email"},
        password: {placeholder: "Type Your Password", type: "password"}
      },
      async authorize(data) {
        const response = await  fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          method: "POST",
          body: JSON.stringify({email: data?.email, password: data?.password}),
          headers: {"Content-Type": "application/json"}
        })
        const payload: SuccessLogin = await response.json()
        return {
          id: payload.user.email,
          user: payload.user,
          token: payload.token
        }
      }
    })
  ],
  pages: {
    signIn: "/login",
    error: "/login"
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({token, user}) {
      if (user) {
        token.user = user.user;
        token.token = user.token;
      }
      return token
    },
    async session({session, token}) {
      session.user = token.user;
      session.token = token.token;
      return session
    }
  }
}