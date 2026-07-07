import React from 'react'

const LiveNow = () => {
  return (
    <div className='rounded-lg border border-zinc-700 bg-[#222] p-4'>
        <div className='flex justify-around pb-5'>
        <h3 className='text-sm font-semibold text-white'>
            Bengaluru Regionals
        </h3>
        <span className='text-white span bg-red-400 rounded'>live case</span>
        </div>
        <hr className='bg-zinc-200' />
        <div className='mt-6 flex justify-center'>
            <div className='flex flex-col gap-8'>
    <div className="flex items-center">
      {/* First Round */}
      <div className="flex flex-col justify-between h-28">
        {/* Match 1 */}
        <div className="flex items-center">
          <div className="h-4 w-10 rounded bg-zinc-500" />
          <div className="w-4 border-t border-zinc-500" />
          <div className="h-7 border-l border-zinc-500" />
        </div>

        {/* Match 2 */}
        <div className="flex items-center">
          <div className="h-4 w-10 rounded bg-zinc-500" />
          <div className="w-4 border-t border-zinc-500" />
          <div className="h-7 border-l border-zinc-500" />
        </div>
      </div>

      {/* Connector */}
      <div className="flex items-center">
        <div className="h-px w-6 bg-zinc-500" />
        <div className="h-4 w-10 rounded bg-zinc-500" />
      </div>
    </div>
            </div>
        </div>
    </div>
  )
}

export default LiveNow