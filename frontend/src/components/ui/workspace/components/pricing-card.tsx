'use client';

import { Button } from './button';
import { useRouter } from 'next/navigation';

export default function PricingCard() {
  const router = useRouter();
  const pageNation = () => {
    router.push("/home");
  };
  return (
    <div className="space-y-4 pt-4">
      <div className="rounded-[2vw]  bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 p-1 w-[300px]
         boder-[2px] bg-[#5f2565] min-w-[332px] p-[16px] w-[404px]
        
        " border-radius='5'>
        <div className="space-y-4 bg-gradient-to-br rounded-[4vw] from-purple-900/90 to-pink-900/90 p-6">
          <div className="flex items-start gap-3 rounded-[4vw]">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[lg] bg-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" className='mr-[20px] h-[45px]' width="45" height="43" fill="none"><path fill="#000" d="M27.5 42.3 17.4 21.8 0 31.8l17.7 10.3 9.8.2Z" /><path fill="#805100" d="M27.5 22.3 9.8 12v20l17.7 10.3v-20Z" /><path fill="#FFECCC" d="M44.9 12.3 27 2 9.8 12l17.7 10.3 17.4-10Z" /><path fill="#FFA100" d="M27.5 22.3v20l17.4-10v-20l-17.4 10Z" /><path fill="#000" d="m10 18-.3.4 17.7 10.3.2-.4L10 18Z" opacity=".3" /><path fill="#000" d="m44.8 18.3-17.4 10 .2.4 17.4-10-.2-.4Z" opacity=".3" /><path fill="#A3291D" d="M38.6 16v20l-3 1.7-.1-20 3-1.8Z" /><path fill="#F2606A" d="M20.8 5.6 38.5 16l-3 1.8L17.8 7.4l3-1.8Z" /><path fill="#F2606A" d="m33.4 5.6 3 1.8-17.3 10-3-1.7 17.3-10Z" /><path fill="#A3291D" d="m16 15.7 3.1 1.8v19.9l-3-1.8V15.7Z" /><path fill="#F2606A" d="m27.8 9.6 5.4 9.5-3 1.8-5.5-9.6 3-1.7Z" /><path fill="#F2606A" d="m25.7 10.2 3 1.8-2.8 5.8-3.8-.4 3.6-7.2Z" /><path fill="#B52626" d="M32.6 3.4V2.1c1.1-.4 2 .1 2.4 1l-2.4.3Z" /><path fill="#000" d="M28 11.9c-1.5.9-2.8 2-6.3 2.9-3.5 1-5.4-.8-6.2-1.8-.8-1-.9-3.2 3.2-3.3 4.4-.2 5.8.7 8.5 1.1l-1.5-.9c-.8-.5-1.8-4.7.6-5.1 2.4-.5 6.3 1.3 6.1 3-.1 1.7-4.5 4-4.5 4Z" /><path fill="#F2606A" d="M33.9 2c-.6 0-1.3 0-2 .5-2.8 1.5-2.7 4.8-2.7 7 0 1-.1 1.8-.5 2.2l-.1.1-3-2.2c.5-.5.4-1.7.5-3.2 0-2.2.3-4.8 2.6-6 1.3-.7 2.1-.3 3 .2L33.8 2Z" /><path fill="#CE3434" d="m28.7 11.7-.2.2-.6.2-2.3-2.5c.5-.5.5-1.7.5-3.2v.2c0 2.7 3 3.7 3 3.7s0 1-.4 1.4Z" /><path fill="#CE3434" d="M32 9.7c-5 3.3-3.3 2-3.3 2 .5-.5.4-1.8.5-3.3l.2-.2c2-1.3 3-3.2 3.2-4.8l-.1-1.3c1.2-.4 2 .1 2.5 1 .7 1.6 0 4.6-3 6.6Z" /><path fill="#CE3434" d="M28.9 11.6c-1.4 0-2.4-6-6.3-5.9 1.6 1.8 2.3 4.4 3.2 4.4 0 0 1.1-.1-4.3 2-1 .3-1.7.4-2.4.4 1 1.4 2.7 2 5.4 1 5.5-2 4.4-1.9 4.4-1.9Z" /><path fill="#F2606A" d="M24.1 6c-.7-.3-1.6-.4-2.7 0a4 4 0 0 0-2.3 1.8c-1.1 1.8-.9 4.3.8 5.6a26 26 0 0 1-2.4-1.5c-1.4-1.2-1.6-3.4-.7-5.1.5-1 1.3-1.7 2.5-2.1.9-.3 1.6-.3 2.3 0 .4 0 1.8.9 2.5 1.3Z" /><path fill="#B52626" d="M28.9 11.6c-1.4 0-2.4-6-6.3-5.9 1.6 1.8 2.3 4.4 3.2 4.4 0 0 .8 0-2 1l4.9.7c.5-.2.2-.2.2-.2Z" /><path fill="#A3291D" d="M33.2 28.6V19l-3 1.8v9.4l3-1.7Z" /></svg>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-[white] mt-[4px]
              ">
                50% off 3 months
              </h3>
              <p className="text-sm text-[white] text-[15px] flex">
                <h3 className='text-[16px]'>$4.38 USD</h3>
                <span className='ml-[8px] text-[13px]'>per person/month</span>

              </p>
            </div>
          </div>

          <Button
            className="max-w-[363px] outline-[none] mt-[12px] bg-[#007a5a] p-[0 24px 1px] border-none min-w-[80px] h-[36px] w-full rounded-[2vw] bg-[#007a5a] text-base font-semibold text-[white] text-[15px] shadow-lg transition-all hover:bg-emerald-500 hover:shadow-xl"

          >
            <h3>Start with Pro</h3>
          </Button>
        </div>
      </div>
      <div className='p-[16px] '>
        <Button
          onClick={pageNation}
          variant="outline"
          className="cursor-pointer hover:bg-[#4a154b] active:scale-[0.97] border-[white]  max-w-[363px]  min-w-[80px] h-[36px] w-full  rounded-[2vw] bg-[#1a1d21] text-base font-semibold text-[white] text-[15px] shadow-lg transition-all hover:bg-emerald-500 hover:shadow-xl"
        >
          <h3>Start with the Limited Free Version</h3>
        </Button>
      </div>
    </div>
  );
}
