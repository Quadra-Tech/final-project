// SPDX-License-Identifier: LGPL-3.0-only
//
// This file is provided WITHOUT ANY WARRANTY;
// without even the implied warranty of MERCHANTABILITY
// or FITNESS FOR A PARTICULAR PURPOSE.

import React from 'react'
import CircularTiles from '@/components/CircularTiles'
import { Link } from 'react-router-dom'
import { Keyhole, ListMagnifyingGlass, ShieldCheck } from '@phosphor-icons/react'

const HeroSection: React.FC = () => {
  return (
    <div className='relative flex w-full flex-1 items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-white px-6'>
      {/* Decorative background elements */}
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute -right-20 -top-20 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl'></div>
        <div className='absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl'></div>
      </div>
      <div className='absolute bottom-0 right-0 grid w-full grid-cols-2 gap-2 opacity-20 max-md:opacity-10 md:w-[70vh]'>
        <CircularTiles count={4} />
      </div>
      <div className='relative mx-auto w-full max-w-screen-md space-y-12'>
        <div className='space-y-4'>
          <h3 className='font-normal leading-none text-zinc-400 sm:text-xl md:text-3xl'>Introducing</h3>
          <img src='/quadratech.png' alt='QuadraTech Logo' className='sm:h-10 md:h-20' />
          <h4 className='w-full leading-none text-slate-800/50 sm:text-xs md:text-base'>
            Next-Gen Quadratic Funding Engine
          </h4>
        </div>
        <div className='grid gap-6 md:grid-cols-3 md:gap-8'>
          <div className='flex flex-col items-center space-y-3 rounded-xl border-2 border-orange-500/20 bg-orange-50/50 p-6 text-center'>
            <Keyhole className='text-orange-500' size={40} weight='duotone' />
            <div className='space-y-1'>
              <h3 className='text-lg font-bold text-orange-600'>Private</h3>
              <p className='text-sm text-slate-600'>
                Votes and donations encrypted while publishing verifiable results.
              </p>
            </div>
          </div>
          
          <div className='flex flex-col items-center space-y-3 rounded-xl border-2 border-orange-500/20 bg-orange-50/50 p-6 text-center'>
            <ListMagnifyingGlass className='text-orange-500' size={40} weight='duotone' />
            <div className='space-y-1'>
              <h3 className='text-lg font-bold text-orange-600'>Reliable</h3>
              <p className='text-sm text-slate-600'>
                Fair by design, bribery-resistant, more powerful than MACI.
              </p>
            </div>
          </div>
          
          <div className='flex flex-col items-center space-y-3 rounded-xl border-2 border-orange-500/20 bg-orange-50/50 p-6 text-center'>
            <ShieldCheck className='text-orange-500' size={40} weight='duotone' />
            <div className='space-y-1'>
              <h3 className='text-lg font-bold text-orange-600'>Equitable</h3>
              <p className='text-sm text-slate-600'>
                Public trust and decentralized. Private votes, public good.
              </p>
            </div>
          </div>
        </div>
        <div className='space-y-4'>
          <div className='text-sm text-slate-400'>
            This is a simple demonstration of QuadraTech technology.
          </div>
          <Link to='/current' className='inline-flex'>
            <button className='button-primary'>Start</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
