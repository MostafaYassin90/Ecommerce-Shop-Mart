"use client"
import { FailedLogin, SuccessLogin } from "@/interfaces/authInterface"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import z from "zod"

interface RegisterForm {
  name: string,
  email: string,
  password: string,
  rePassword: string,
  phone: string
}

function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [messageError, setMessageError] = useState("")
  const router = useRouter()

  const schema = z.object({
    name: z.string().nonempty("Name Is Required").min(3, "Name Must Be At Least 3 Characters"),
    email: z.email("Invalid Email").nonempty("Email Is Requried"),
    password: z.string().nonempty("Password Is Required").min(6, "Password Must Be At Leat 6 Characters"),
    rePassword: z.string().nonempty("rePassword Is Required"),
    phone: z.string().nonempty("Phone Is Required").regex(/^01[0125][0-9]{8}$/)
  }).refine((data) => {
    return data.password === data.rePassword
  }, {
    path: ["rePassword"],
    error: "Confirm Password Dosn't Match Password"
  })

    const form = useForm({
      defaultValues: {
        name: "",
        email: "",
        password: "",
        rePassword: "",
        phone: ""
      },
      resolver: zodResolver(schema),
      mode: "onChange"
    })

    const {register, handleSubmit, formState: {errors}} = form;

    async function registerHandler(data: RegisterForm) {
   
      setIsLoading(true)

       const response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
         method: "POST",
         body: JSON.stringify(data),
         headers: { "Content-Type": "application/json" }
       });
       const payload: SuccessLogin | FailedLogin = await response.json()
       console.log(payload)
       if (payload.message === "success") {
         toast.success("Register Successfully");
         router.push("/login")
       } else {
        setMessageError(payload.message)
       }

       setIsLoading(false)
    }

  return (
    <div className="min-h-[80vh] py-12 px-[3vw] xl:px-[7vw]">
      <div className="min-h-[80vh] container mx-auto">
          <div className="min-h-[80vh] flex items-center justify-center">

            <div className="w-full md:w-120 border border-gray-400 p-5 shadow-md rounded-md">
              <h3 className="text-xl font-bold text-center mb-5">Register</h3>
              
              <form onSubmit={handleSubmit(registerHandler)}>

                {/* Name */}
                <div className="mb-5">
                  <label htmlFor="name" className="block w-full font-semibold">Name</label>
                  <input {...register("name")} type="text" id="name" placeholder="Example" className="block w-full py-2 p-3 rounded-md border border-gray-400"/>
                  {errors.name && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.name.message}</p>}
                </div>
                
                {/* Email */}
                <div className="mb-5">
                  <label htmlFor="email" className="block w-full font-semibold">Email</label>
                  <input {...register("email")} type="email" id="email" placeholder="Example@gmail.com" className="block w-full py-2 p-3 rounded-md border border-gray-400"/>
                  {errors.email && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.email.message}</p>}
                </div>

                {/* Password */}
                <div className="mb-5">
                  <label htmlFor="password" className="block w-full font-semibold">Password</label>
                  <input {...register("password")} type="password" id="password" placeholder="Example@123" className="block w-full py-2 p-3 rounded-md border border-gray-400"/>
                  {errors.password && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.password.message}</p>}
                </div>

                {/* rePassword */}
                <div className="mb-5">
                  <label htmlFor="rePassword" className="block w-full font-semibold">Confirm Password</label>
                  <input {...register("rePassword")} type="password" id="rePassword" placeholder="Example@123" className="block w-full py-2 p-3 rounded-md border border-gray-400"/>
                  {errors.rePassword && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.rePassword.message}</p>}
                </div>

                {/* Phone */}
                <div className="mb-5">
                  <label htmlFor="phone" className="block w-full font-semibold">Phone</label>
                  <input {...register("phone")} type="text" id="phone" placeholder="Example@123" className="block w-full py-2 p-3 rounded-md border border-gray-400"/>
                  {errors.phone && <p className="text-sm text-red-700 mt-1 ml-1 font-semibold">{errors.phone.message}</p>}
                </div>

                {/* Button */}
                <button disabled={isLoading} className="flex items-center justify-center gap-2 w-full bg-black text-white py-2 px-3 rounded-md hover:bg-gray-900 cursor-pointer">{isLoading && <Loader2 size={20} className="animate-spin"/>} SignUp</button>

              </form>
              {/* Message Error */}
              {messageError && (
                <div className="mt-5 text-center bg-gray-100 rounded-md p-5">
                  <p className="text-red-700 font-semibold">{messageError}</p>
                </div>
              )}
            </div>
            
          </div>
      </div>
    </div>
  )
}

export default RegisterForm