import React from 'react'
import { cn } from "@/lib/utils"; //  we can use for making the thing dynamic and also for using different components.
import { Button } from '@/components/ui/button';
import prisma from '@/lib/db';

const page = async () => {
  const users =await prisma.user.findMany();
  return (
   
      <div className="min-h-screen min-w-screen flex items-center justify-center">
  {JSON.stringify(users)}
    

</div>

     
  )
}

export default page
