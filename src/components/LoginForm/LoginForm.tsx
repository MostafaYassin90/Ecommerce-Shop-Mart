"use client"
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {useForm} from "react-hook-form";
import z from "zod";

interface LoginDataInterface {
  email: string,
  password: string
}

function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const redirect = useSearchParams().get("url");

  const schema = z.object({
    email: z.email("Invalid Email").nonempty("Email Is Required"),
    password: z.string().nonempty("Password Is Requried").min(6, "Password Must Be At Least 6 Characters")
  })

    const form = useForm({
      defaultValues: {
        email: "",
        password: ""
      },
      resolver: zodResolver(schema),
      mode: "onChange"
    });

    const {register, handleSubmit, formState: {errors}}= form;

    async function loginHandler(data: LoginDataInterface) {
      setIsLoading(true)
      const response = await signIn("credentials", {
        email: data.email,
        password: data.password,
        callbackUrl: redirect ? redirect : "/products",
        redirect: true
      })
      setIsLoading(false)
    }

  return (
    <div className="min-h-[80vh] py-12 px-[3vw] xl:px-[7vw]">
      <div className="min-h-[80vh] container mx-auto">
        <div className="min-h-[80vh] flex items-center justify-center">

          <div className="w-full md:w-150 border border-gray-400 rounded-md p-5 shadow">
              <h3 className="text-center mb-5 text-2xl font-bold">Login</h3>
            <form onSubmit={handleSubmit(loginHandler)}>

               {/* email */}
               <div className="mb-5">
                <label htmlFor="email" className="block w-full font-semibold">Email</label>
                <input {...register("email")} type="email" id="email" placeholder="example@gmail.com" className="block w-full py-2 px-3 rounded-md border border-gray-400"/>
                {errors.email && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.email.message}</p>}
               </div>

               {/* password */}
               <div className="mb-5">
                <label htmlFor="password" className="block w-full font-semibold">Password</label>
                <input {...register("password")} type="password" id="password" placeholder="example@gmail.com" className="block w-full py-2 px-3 rounded-md border border-gray-400"/>
                {errors.password && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.password.message}</p>}
               </div>

               {/* Button */}
               <button disabled={isLoading} className="flex items-center justify-center w-full py-2 px-3 font-semibold bg-black text-white rounded-md cursor-pointer"> {isLoading && <Loader2 className="animate-spin"/>} Login</button>
            
            </form>
            <p className="mt-5 text-gray-700 font-semibold">If You Do'nt Have An Account Please, <Link href={"/register"} className="text-blue-700 underline">SignUp</Link> Now. </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default LoginForm