import { Loader2, SplineIcon } from 'lucide-react'
import React from 'react'

function loading() {
  return (
    <div className='h-[90vh] flex items-center justify-center'>
      <Loader2 size={50} className='animate-spin'/>

    </div>
  )
}

export default loading