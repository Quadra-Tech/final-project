// SPDX-License-Identifier: LGPL-3.0-only
//
// This file is provided WITHOUT ANY WARRANTY;
// without even the implied warranty of MERCHANTABILITY
// or FITNESS FOR A PARTICULAR PURPOSE.

import React from 'react'
// import CircleIcon from '@/assets/icons/caretCircle.svg'
import CardContent from '@/components/Cards/CardContent'
import CircularTiles from '@/components/CircularTiles'

const About: React.FC = () => {
  return (
    <div className='relative flex w-full flex-1 items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-white px-6 py-28'>
      {/* Decorative background elements */}
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute -right-20 -top-20 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl'></div>
        <div className='absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl'></div>
      </div>
      <div className='absolute bottom-0 right-0 grid w-full grid-cols-2 gap-2 opacity-20 max-md:opacity-10 md:w-[70vh]'>
        <CircularTiles count={4} />
      </div>
      <div className='relative space-y-12'>
        <h1 className='text-h1 font-bold text-slate-600'>About QuadraTech</h1>
        <CardContent>
          <div className='space-y-4'>
            <p className='text-base font-extrabold uppercase text-slate-600/50'>what is quadratech?</p>
            <div className='space-y-2'>
              <p className='leading-8 text-slate-600'>
                QuadraTech is the next-gen quadratic funding engine. Built on Enclave E3, it keeps votes and donations encrypted 
                while publishing verifiable results. Using fully homomorphic encryption (FHE) and distributed threshold cryptography (DTC), 
                QuadraTech is fair by design, bribery-resistant, and more powerful than MACI.
              </p>
              {/* <div className='flex cursor-pointer items-center space-x-2'>
                <p className='text-lime-400 underline'>See what&apos;s happening under the hood</p>
                <img src={CircleIcon} className='h-[18] w-[18]' />
              </div> */}
            </div>
          </div>
          <div className='space-y-4'>
            <p className='text-base font-extrabold uppercase text-slate-600/50'>why is this important?</p>
            <p className='leading-8 text-slate-600'>
              Traditional quadratic funding systems expose participants to bribery and coercion through public votes and donations. 
              QuadraTech eliminates these vulnerabilities with encrypted voting and funding, ensuring fair resource allocation while 
              maintaining complete privacy. Private votes. Public trust. Decentralized.
              </p>
            {/* <div className='flex cursor-pointer items-center space-x-2'>
              <p className='text-lime-400 underline'>See what&apos;s happening under the hood</p>
              <img src={CircleIcon} className='h-[18] w-[18] ' />
            </div> */}
          </div>
          <div className='space-y-4'>
            <p className='text-base font-extrabold uppercase text-slate-600/50'>Proof of Concept</p>
            <p className='leading-8 text-slate-600'>
              This application is a Proof of Concept (PoC), demonstrating the viability of Enclave as a network and QuadraTech as an application
              for secure quadratic funding. Future iterations will include full funding mechanics and enhanced features.
            </p>
            {/* <div className='flex cursor-pointer items-center space-x-2'>
              <p className='text-lime-400 underline'>See what&apos;s happening under the hood</p>
              <img src={CircleIcon} className='h-[18] w-[18] ' />
            </div> */}
          </div>
        </CardContent>
      </div>
    </div>
  )
}

export default About
