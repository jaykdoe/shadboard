import React from 'react';

const Button = () => {
  return (
    <button className="group relative m-8 flex h-[6rem] w-80 cursor-pointer items-center justify-center rounded-2xl bg-black transition-all hover:scale-105 focus:h-[20rem] focus:scale-105 focus:delay-500">
      <div className="absolute bottom-4 left-16 right-16 top-4 rounded-2xl bg-black group-hover:animate-[ping_1s_cubic-bezier(0,0,0.2,1)_backwards] group-focus:animate-[ping_1s_cubic-bezier(0,0,0.2,1)_backwards]" />
      <div className="flex h-[calc(6rem-1rem)] w-[calc(20rem-1rem)] items-center justify-center rounded-xl bg-gradient-to-br from-gray-300 to-black group-focus:from-black">
        <div className="relative flex h-[calc(5rem-2px)] w-[calc(19rem-2px)] items-center justify-between rounded-xl bg-[#3C4245] bg-[linear-gradient(45deg,#525659_25%,transparent_25%),linear-gradient(-45deg,#525659_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#525659_75%),linear-gradient(-45deg,transparent_75%,#525659_75%)] p-1.5 shadow-[inset_-10px_-10px_40px] transition-all [background-position:0_0,0_10px,10px_-10px,-10px_0px] [background-size:5px_5px] group-focus:h-[20rem] group-focus:w-80 group-focus:bg-transparent group-focus:bg-none group-focus:delay-500">
          <div className="absolute bottom-[2px] left-[2px] right-[2px] top-[2px] rounded-xl bg-gradient-to-r from-transparent to-[#46494c] p-1 blur-[3px] [mask:linear-gradient(#000_0_0)_exclude,linear-gradient(#000_0_0)_content-box] group-focus:to-transparent" />
          <div className="grid h-full w-16 shrink-0 grid-cols-7 gap-1 rounded-lg bg-[#8C8D8C] p-2 shadow-[0_0_20px_black] transition-all duration-500 group-focus:translate-x-52 group-focus:opacity-0">
            <div className="size-1 bg-[#999a99] transition-colors delay-[240ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[240ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[160ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[120ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[40ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[80ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[40ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#FFFFFE] transition-colors group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[40ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[40ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[160ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[120ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#FFFFFE] transition-colors delay-[80ms] group-hover:bg-[#3C4245]" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[240ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[120ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[160ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[200ms] group-hover:bg-white/50" />
            <div className="size-1 bg-[#999a99] transition-colors delay-[240ms] group-hover:bg-white/50" />
          </div>
          <div className="relative flex text-nowrap px-20 text-2xl text-[#FFFFFE] transition-transform duration-1000 group-hover:translate-x-2 group-focus:hidden">
            <div className="transition-all delay-[200ms] group-hover:text-blue-400">
              U
            </div>
            <div className="transition-all delay-[240ms] group-hover:text-blue-400">
              n
            </div>
            <div className="transition-all delay-[280ms] group-hover:text-blue-400">
              l
            </div>
            <div className="transition-all delay-[320ms] group-hover:text-blue-400">
              o
            </div>
            <div className="transition-all delay-[360ms] group-hover:text-blue-400">
              c
            </div>
            <div className="transition-all delay-[400ms] group-hover:text-blue-400">
              k
            </div>
            <div className="absolute bottom-0 right-0 opacity-0 transition-all duration-1000 group-hover:-translate-x-20 group-hover:opacity-100">
              <div className="w-16 border-b-2 border-[#FFFFFE]/30 group-hover:border-blue-400" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 top-0 grid max-h-0 grid-cols-4 gap-4 overflow-hidden text-gray-200 transition-all delay-0 group-focus:max-h-[20rem] group-focus:p-4 group-focus:delay-500">
        <div className="group/weather relative col-span-3 row-span-3 min-h-0 min-w-0 overflow-hidden rounded-lg bg-[#343434] p-2 text-left shadow-sm">
          <div className="absolute bottom-0 left-0 right-0 top-0 flex flex-col justify-between">
            <div className="px-3 py-2">
              <div className="text-lg font-semibold">San Diego</div>
              <div className="flex">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 text-yellow-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
                <div className="text-3xl">78°</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="relative overflow-hidden rounded-t-lg bg-[#5b5b5b] p-2 h-24 self-end hover:h-28 transition-all">
                <div className="mx-auto w-fit text-sm">4pm</div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="mx-auto size-8 text-yellow-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
                <div className="mx-auto w-fit">72°</div>
              </div>
              <div className="relative overflow-hidden rounded-t-lg bg-[#5b5b5b] p-2 h-24 self-end hover:h-28 transition-all">
                <div className="mx-auto w-fit text-sm">5pm</div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="mx-auto size-8 text-yellow-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
                <div className="mx-auto w-fit">69°</div>
              </div>
              <div className="relative overflow-hidden rounded-t-lg bg-[#5b5b5b] p-2 h-24 self-end hover:h-28 transition-all">
                <div className="mx-auto w-fit text-sm">6pm</div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="mx-auto size-8 text-yellow-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
                <div className="mx-auto w-fit">64°</div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative col-start-4 rounded-lg bg-[#343434] shadow-sm">
          <div className="absolute bottom-2 left-2 right-2 top-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="fill-green-400 text-black">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M3.75 18h15A2.25 2.25 0 0 0 21 15.75v-6a2.25 2.25 0 0 0-2.25-2.25h-15A2.25 2.25 0 0 0 1.5 9.75v6A2.25 2.25 0 0 0 3.75 18Z" />
            </svg>
          </div>
        </div>
        <div className="group/volume relative col-start-4 row-span-2 rounded-lg bg-[#343434] shadow-sm">
          <div className="absolute bottom-0 left-0 right-0">
            <div className="flex h-24 items-end justify-center rounded-b-lg bg-gray-200 p-2 group-hover/volume:h-28 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 text-[#343434]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="relative row-start-4 rounded-lg bg-[#343434] shadow-sm">
          <div className="absolute bottom-2 left-2 right-2 top-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
          </div>
        </div>
        <div className="relative col-start-2 row-start-4 rounded-lg bg-[#343434] shadow-sm">
          <div className="absolute bottom-2 left-2 right-2 top-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
          </div>
        </div>
        <div className="relative col-span-2 col-start-3 row-start-4 rounded-lg bg-[#343434] shadow-sm">
          <div className="absolute bottom-0 left-0 right-0 top-0 p-2">
            <div className="flex items-center justify-between text-sm font-semibold">
              <div>GOOG</div>
              <div className="text-green-400">▲ $1.74</div>
            </div>
            <div className="h-5 w-full border-b border-dashed border-green-400" />
          </div>
        </div>
      </div>
    </button>
  );
}

export default Button;
