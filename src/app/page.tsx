import React from 'react'
import { cn } from "@/lib/utils"; //  we can use for making the thing dynamic and also for using different components.
import { Button } from '@/components/ui/button';

const page = () => {
  const something = true;
  return (
   
      <div className="min-h-screen min-w-screen flex items-center justify-center">
  <Button variant={'outline'}>
    Click me!
  </Button>
</div>

    
  )
}

export default page
