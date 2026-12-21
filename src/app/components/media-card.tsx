import type { MediaCardStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCardData = {
  title: string;
  description: string;
  description2: string;
  description3: string;
  description4: string;
};
/** A card with media + heading. */
export default function MediaCard({ d, cids, styles }: { d: MediaCardData; cids: string[]; styles: MediaCardStyles }) {
  return (
    <div data-cid={cids[0]} className="w-full block relative shrink-0 2xl:hidden">
      <div data-cid={cids[1]} className="h-[5.1875rem] flex relative flex-col justify-center [align-items:flow-start] [align-content:flow-start] cursor-pointer max-lg:h-[4.5125rem] 2xl:hidden after:content-[''] after:block after:absolute after:inset-0 2xl:after:hidden">
        <div data-cid={cids[2]} className="w-full h-full flex relative justify-between items-center content-center shrink-0 max-lg:py-5 2xl:hidden">
          <div data-cid={cids[3]} className={cn("flex relative z-1 flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap 2xl:hidden", styles.className)}>
            <h3 data-cid={cids[4]} className="block text-color-001 [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-[2rem] leading-[2.625rem] text-left uppercase max-lg:text-2xl max-lg:leading-[1.9375rem] 2xl:hidden" data-component="heading">
              {d.title}
            </h3>
          </div>
          <div data-cid={cids[5]} className="w-7.5 h-7.5 block relative shrink-0 transform-[matrix(-1,0,0,-1,0,0)] origin-[15px_15px] max-lg:w-6 max-lg:h-6 max-lg:origin-[12px_12px] 2xl:hidden">
            <div data-cid={cids[6]} className="contents 2xl:hidden">
              <svg data-cid={cids[7]} className="w-auto h-7.5 inline overflow-hidden text-color-001 max-lg:h-6 2xl:hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <div data-cid={cids[8]} className="w-150 h-px flex relative flex-col justify-center [align-items:flow-start] [align-content:flow-start] shrink-0 gap-5 overflow-hidden max-md:w-[20.9375rem] md:max-lg:w-182 2xl:hidden">
          <div data-cid={cids[9]} className="w-full h-[1.6875rem] block relative shrink-0 2xl:hidden">
            <div data-cid={cids[10]} className="h-[1.6875rem] flex relative justify-center [align-items:flow-start] [align-content:flow-start] gap-2.5 overflow-hidden 2xl:hidden">
              <div data-cid={cids[11]} className="w-5 h-[1.6875rem] block relative shrink-0 2xl:hidden">
                <div data-cid={cids[12]} className="contents 2xl:hidden">
                  <svg data-cid={cids[13]} className="w-5 h-[1.6875rem] inline overflow-hidden text-accent 2xl:hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[14]} className="w-142.5 h-[1.6875rem] flex relative z-1 flex-col [justify-content:flow-start] grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[19.0625rem] max-lg:h-6 md:max-lg:w-174.5 2xl:hidden">
                <p data-cid={cids[15]} className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-lg font-light leading-[1.6875rem] text-left max-lg:text-base max-lg:leading-6 2xl:hidden">
                  {d.description}
                </p>
              </div>
            </div>
          </div>
          <div data-cid={cids[16]} className={cn("w-full block relative shrink-0 2xl:hidden", styles.className2)}>
            <div data-cid={cids[17]} className={cn("h-[1.6875rem] flex relative justify-center [align-items:flow-start] [align-content:flow-start] gap-2.5 overflow-hidden 2xl:hidden", styles.className3)}>
              <div data-cid={cids[18]} className="w-5 h-[1.6875rem] block relative shrink-0 2xl:hidden">
                <div data-cid={cids[19]} className="contents 2xl:hidden">
                  <svg data-cid={cids[20]} className="w-5 h-[1.6875rem] inline overflow-hidden text-accent 2xl:hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[21]} className={cn("w-142.5 flex relative z-1 flex-col [justify-content:flow-start] grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[19.0625rem] md:max-lg:w-174.5 2xl:hidden", styles.className4)}>
                <p data-cid={cids[22]} className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-lg font-light leading-[1.6875rem] text-left max-lg:text-base max-lg:leading-6 2xl:hidden">
                  {d.description2}
                </p>
              </div>
            </div>
          </div>
          <div data-cid={cids[23]} className={cn("w-full block relative shrink-0 2xl:hidden", styles.className5)}>
            <div data-cid={cids[24]} className={cn("h-[1.6875rem] flex relative justify-center [align-items:flow-start] [align-content:flow-start] gap-2.5 overflow-hidden 2xl:hidden", styles.className6)}>
              <div data-cid={cids[25]} className="w-5 h-[1.6875rem] block relative shrink-0 2xl:hidden">
                <div data-cid={cids[26]} className="contents 2xl:hidden">
                  <svg data-cid={cids[27]} className="w-5 h-[1.6875rem] inline overflow-hidden text-accent 2xl:hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[28]} className={cn("w-142.5 flex relative z-1 flex-col [justify-content:flow-start] grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[19.0625rem] md:max-lg:w-174.5 2xl:hidden", styles.className7)}>
                <p data-cid={cids[29]} className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-lg font-light leading-[1.6875rem] text-left max-lg:text-base max-lg:leading-6 2xl:hidden">
                  {d.description3}
                </p>
              </div>
            </div>
          </div>
          <div data-cid={cids[30]} className="w-full h-[1.6875rem] block relative shrink-0 2xl:hidden">
            <div data-cid={cids[31]} className="h-[1.6875rem] flex relative justify-center [align-items:flow-start] [align-content:flow-start] gap-2.5 overflow-hidden 2xl:hidden">
              <div data-cid={cids[32]} className="w-5 h-[1.6875rem] block relative shrink-0 2xl:hidden">
                <div data-cid={cids[33]} className="contents 2xl:hidden">
                  <svg data-cid={cids[34]} className="w-5 h-[1.6875rem] inline overflow-hidden text-accent 2xl:hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[35]} className="w-142.5 h-[1.6875rem] flex relative z-1 flex-col [justify-content:flow-start] grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[19.0625rem] max-lg:h-6 md:max-lg:w-174.5 2xl:hidden">
                <p data-cid={cids[36]} className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-lg font-light leading-[1.6875rem] text-left max-lg:text-base max-lg:leading-6 2xl:hidden">
                  {d.description4}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
