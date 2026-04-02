'use client';

import FeatureList from './feature-list';
import PricingCard from './pricing-card';
import Image from 'next/image';
import logo from '@/components/ui/assets/star.png'

export default function PricingPage() {
  return (
    <div className="max-h-screen pt-[24px] pl-[64px] pr-[64px] pb-[50px] bg-[#1a1d21] position-[relative] z-index-[-2]
    ">
      <div className="mx-auto max-w-2xl px-6 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="space-y-8">
          <div className="space-y-1">
            <p className="flex 
            items-center 
            gap-2 mb-[16px] text-[13x]
            text-sm line-weight-[initial] line-height-[1.38463]
            
            text-[#cecfd0]

            ">
              Your workspace is ready to go!{''}
              <span className='text-[#fcd734]'>
                <Image src={logo} width={15} height={15} />
              </span>
            </p>
            <h1 className="
              text-4xl mb-[16px] font-size-[48px] m-width-[632px]
              text-[f8f8f8] 
              font-bold 
              tracking-tight 
              text-[48px]
              sm:text-5xl 
              lg:text-6xl">
              Start with Slack Pro
            </h1>
          </div>

          <FeatureList />

          <PricingCard />
        </div>
      </div>
    </div>
  );
}
