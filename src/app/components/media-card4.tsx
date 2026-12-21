import type { MediaCard4Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard4Data = {
  title: string;
  title2: string;
};
/** A card with media + heading. */
export default function MediaCard4({ d, cids, styles }: { d: MediaCard4Data; cids: string[]; styles: MediaCard4Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("w-full block relative shrink-0 2xl:hidden", styles.className)}>
      <div data-cid={cids[1]} className={cn("flex relative flex-col justify-center items-center content-center overflow-hidden 2xl:hidden after:content-[''] after:block after:absolute after:inset-0 2xl:after:hidden", styles.className2)}>
        <div data-cid={cids[2]} className="w-full h-full flex relative pb-7.5 justify-between [align-items:flow-start] [align-content:flow-start] shrink-0 cursor-pointer 2xl:hidden">
          <div data-cid={cids[3]} className="w-[90%] h-full flex relative max-w-[90%] justify-center [align-items:flow-start] [align-content:flow-start] grow shrink-0 basis-0 gap-[0.3125rem] 2xl:hidden">
            <div data-cid={cids[4]} className={cn("w-4.5 flex relative z-1 flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:w-[0.8125rem] 2xl:hidden", styles.className3)}>
              <h4 data-cid={cids[5]} className={cn("block text-color-001 [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-[1.625rem] leading-[2.125rem] text-left uppercase max-lg:text-xl max-lg:leading-6.5 2xl:hidden", styles.className4)} data-component="heading">
                {d.title}
              </h4>
            </div>
            <div data-cid={cids[6]} className="w-[32.3125rem] h-full flex relative z-1 flex-col [justify-content:flow-start] grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[283.5px] md:max-lg:w-[39.825rem] 2xl:hidden">
              <h4 data-cid={cids[7]} className="h-full block text-color-001 [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-[1.625rem] leading-[2.125rem] text-left uppercase max-lg:text-xl max-lg:leading-6.5 2xl:hidden" data-component="heading">
                {d.title2}
              </h4>
            </div>
          </div>
          <div data-cid={cids[8]} className={cn("w-7.5 block relative shrink-0 transform-[matrix(-1,0,0,-1,0,0)] origin-[15px_17px] max-lg:w-6 max-lg:origin-[12px_13px] 2xl:hidden", styles.className5)}>
            <div data-cid={cids[9]} className="contents 2xl:hidden">
              <svg data-cid={cids[10]} className="w-7.5 h-8.5 inline overflow-hidden text-color-001 max-lg:w-6 max-lg:h-6.5 2xl:hidden focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <div data-cid={cids[11]} className="w-full h-px flex relative flex-col justify-center [align-items:flow-start] [align-content:flow-start] shrink-0 gap-5 overflow-hidden 2xl:hidden" />
      </div>
    </div>
  );
}
