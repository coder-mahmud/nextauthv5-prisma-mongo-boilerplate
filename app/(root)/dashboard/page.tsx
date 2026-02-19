import React from 'react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

const DashboardPage = async () => {
  const session = await auth()
  console.log("Session on dashboard page:", session)

  if(!session){
    redirect('/login')
  }
  return (
    <>
      <h1>Welcome {session.user!.name}!</h1>
    </>
  )
}

export default DashboardPage