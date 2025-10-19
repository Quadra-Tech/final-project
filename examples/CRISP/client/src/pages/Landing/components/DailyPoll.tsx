// SPDX-License-Identifier: LGPL-3.0-only
//
// This file is provided WITHOUT ANY WARRANTY;
// without even the implied warranty of MERCHANTABILITY
// or FITNESS FOR A PARTICULAR PURPOSE.

import React, { useState, useEffect } from 'react'
import { Poll } from '@/model/poll.model'
import Card from '@/components/Cards/Card'
import CircularTiles from '@/components/CircularTiles'

import { useVoteManagementContext } from '@/context/voteManagement'
import LoadingAnimation from '@/components/LoadingAnimation'
import { hasPollEnded } from '@/utils/methods'
import CountdownTimer from '@/components/CountdownTime'
import { useModal } from 'connectkit'
import RegistrationModal from '@/components/RegistrationModal'
import { useVoteCasting } from '@/hooks/voting/useVoteCasting'

type DailyPollSectionProps = {
  loading?: boolean
  endTime: Date | null
}

const DailyPollSection: React.FC<DailyPollSectionProps> = ({ loading, endTime }) => {
  const {
    user,
    pollOptions,
    setPollOptions,
    roundState,
    isRegistering,
    isRegisteredForCurrentRound,
    registerIdentityOnContract,
    fetchingMembers,
  } = useVoteManagementContext()
  const isEnded = roundState ? hasPollEnded(roundState?.duration, roundState?.start_time) : false
  const [pollSelected, setPollSelected] = useState<Poll | null>(null)
  const [noPollSelected, setNoPollSelected] = useState<boolean>(true)
  const { setOpen } = useModal()
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  const { castVoteWithProof, isLoading: isCastingVote } = useVoteCasting()

  useEffect(() => {
    if (isRegisteredForCurrentRound && showRegistrationModal) {
      setShowRegistrationModal(false)
    }
  }, [isRegisteredForCurrentRound, showRegistrationModal])

  const statusClass = !isEnded ? 'orange' : 'red'

  const handleChecked = (selectedPoll: Poll) => {
    const isAlreadySelected = pollSelected?.value === selectedPoll.value

    setPollOptions((prevOptions) =>
      prevOptions.map((option) => ({
        ...option,
        checked: option.value === selectedPoll.value ? !isAlreadySelected : false,
      })),
    )

    if (isAlreadySelected) {
      setPollSelected(null)
      setNoPollSelected(true)
    } else {
      setPollSelected(selectedPoll)
      setNoPollSelected(false)
    }
  }

  const castVote = async () => {
    if (!user) {
      setOpen(true)
      return
    }
    if (!isRegisteredForCurrentRound) {
      setShowRegistrationModal(true)
      return
    }

    await castVoteWithProof(pollSelected)
  }

  return (
    <>
      <div className='relative flex w-full flex-1 items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-white px-6 pb-12 pt-20 md:py-12'>
        {/* Decorative background elements */}
        <div className='absolute inset-0 overflow-hidden'>
          <div className='absolute -right-20 -top-20 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl'></div>
          <div className='absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl'></div>
        </div>
        <div className='absolute bottom-0 right-0 grid w-full grid-cols-2 gap-2 opacity-20 max-md:opacity-10 md:w-[70vh]'>
          <CircularTiles count={4} />
        </div>

        <div className='relative mx-auto flex w-full max-w-screen-md flex-col items-center justify-center space-y-8'>
          <div className='space-y-2'>
            <p className='text-center text-sm font-extrabold uppercase text-slate-400'>Daily Poll</p>
            <h3 className='md:text-h3 text-center font-bold leading-none text-slate-600'>Choose your favorite</h3>
            {!roundState && <p className='text-center text-2xl font-bold text-slate-600/50 '>There are is no current daily poll.</p>}
          </div>
          {roundState && (
            <div className='flex items-center justify-center space-x-2'>
              <div
                className={`flex items-center space-x-2 rounded-lg border-2 ${!isEnded ? 'border-orange-600/80 bg-orange-500' : 'border-red-600/80 bg-red-400'} px-2 py-1 text-center font-bold uppercase leading-none text-white`}
              >
                <div className='h-1.5 w-1.5 animate-pulse rounded-full bg-white'></div>
                <div>{!isEnded ? 'Live' : 'Ended'}</div>
              </div>
              <div className='rounded-lg border-2 border-slate-600/20 bg-white px-2 py-1.5 text-center font-bold uppercase leading-none text-slate-800/50'>
                {roundState.vote_count} votes
              </div>
            </div>
          )}

          {endTime && !isEnded && !isCastingVote && (
            <div className='flex items-center justify-center max-sm:py-5 '>
              <CountdownTimer endTime={endTime} />
            </div>
          )}
          {isCastingVote && (
            <div className='flex flex-col items-center justify-center space-y-2 max-sm:py-5'>
              <p className='text-base font-bold uppercase text-slate-600/50'>Casting Vote</p>
              <LoadingAnimation isLoading={isCastingVote} />
            </div>
          )}
          {loading && <LoadingAnimation isLoading={loading} />}
          <div className='grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8'>
            <div data-test-id='poll-button-0' className='col-span-1'>
              <Card checked={pollOptions[0]?.checked} onChecked={() => handleChecked(pollOptions[0])}>
                <div className='flex flex-col space-y-4 p-4 md:p-6'>
                  <div className='space-y-2'>
                    <h3 className='text-xl font-extrabold text-orange-600 md:text-2xl'>RomePay</h3>
                    <div className='h-1 w-12 rounded-full bg-orange-500'></div>
                  </div>
                  <p className='text-sm leading-relaxed text-slate-700 md:text-base'>
                    A confidential payment solution for invoices directly in stablecoins, ensuring privacy and security in business transactions.
                  </p>
                </div>
              </Card>
            </div>
            
            <div data-test-id='poll-button-1' className='col-span-1'>
              <Card checked={pollOptions[1]?.checked} onChecked={() => handleChecked(pollOptions[1])}>
                <div className='flex flex-col space-y-4 p-4 md:p-6'>
                  <div className='space-y-2'>
                    <h3 className='text-xl font-extrabold text-orange-600 md:text-2xl'>Liquidax</h3>
                    <div className='h-1 w-12 rounded-full bg-orange-500'></div>
                  </div>
                  <p className='text-sm leading-relaxed text-slate-700 md:text-base'>
                    Combines liquid democracy (flexible delegation) with systemic consensus (resistance-based voting) to create a privacy-preserving governance.
                  </p>
                </div>
              </Card>
            </div>
          </div>
          {roundState && (
            <div className='space-y-4'>
              {noPollSelected && !isEnded && <div className='text-center text-sm leading-none text-slate-500'>Select your favorite</div>}
              <button
                className={`button-outlined button-max ${noPollSelected ? 'button-disabled' : ''}`}
                disabled={noPollSelected || loading || !roundState || isEnded || isRegistering || isCastingVote || fetchingMembers}
                onClick={castVote}
              >
                {isRegistering
                  ? 'Registering...'
                  : fetchingMembers
                    ? 'Loading Group...'
                    : isCastingVote
                      ? 'Processing Vote...'
                      : 'Cast Vote'}
              </button>
            </div>
          )}
        </div>
      </div>
      <RegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        isRegistering={isRegistering}
        onRegister={() => {
          registerIdentityOnContract()
        }}
      />
    </>
  )
}

export default DailyPollSection
