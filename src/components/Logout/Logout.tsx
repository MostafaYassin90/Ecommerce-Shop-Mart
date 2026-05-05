"use client"

import { signOut } from "next-auth/react"

function Logout() {
  return (
  <span onClick={() => {
    signOut({
      callbackUrl: "/",
      redirect: true
    })
  }}>Logout</span>
  )
}

export default Logout