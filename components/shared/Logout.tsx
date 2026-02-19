"use client"

import { useTransition } from "react"
import { useSession } from "next-auth/react"
import { signOut } from "next-auth/react"
import { useRouter } from "next/navigation"

import Link from "next/link"
import type { Session } from "next-auth"
type Props = {
  session: Session | null
}

export default function LogoutButton() {
  const { data: session, status } = useSession()
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  if (status === "loading") {
    return null // or skeleton
  }

  if(!session){
    return <Link href="/login">Login</Link>
  }

  return (
    <button
      // onClick={() => startTransition(() => logoutAction())}
      onClick={() =>
        startTransition(async () => {
          await signOut({ redirect: false })
          router.refresh()   // 🔥 THIS IS THE KEY
          router.push("/login")
        })
      }
      
      disabled={pending}
      className="px-4 py-2 bg-black text-white rounded-lg"
    >
      {pending ? "Logging out..." : "Logout"}
    </button>
  )
}
