import type { MediaCard5Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard5Data = {
  title: string;
  title2: string;
};
/** A card with media + heading. */
export default function MediaCard5({ d, cids, styles }: { d: MediaCard5Data; cids: string[]; styles: MediaCard5Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("hidden 2xl:w-full 2xl:block 2xl:relative 2xl:shrink-0", styles.className)}>
      <div data-cid={cids[1]} className={cn("hidden 2xl:w-150 2xl:flex 2xl:relative 2xl:flex-col 2xl:justify-center 2xl:items-center 2xl:content-center 2xl:overflow-hidden after:content-[''] after:block after:absolute after:inset-0 after:w-150 max-lg:after:hidden", styles.className2)}>
        <div data-cid={cids[2]} className={cn("hidden 2xl:w-full 2xl:flex 2xl:relative 2xl:pb-7.5 2xl:justify-between 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:shrink-0 2xl:cursor-pointer", styles.className3)}>
          <div data-cid={cids[3]} className={cn("hidden 2xl:w-135 2xl:flex 2xl:relative 2xl:max-w-[90%] 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:gap-[0.3125rem]", styles.className4)}>
            <div data-cid={cids[4]} className="hidden 2xl:w-4.5 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:shrink-0 2xl:whitespace-pre 2xl:text-nowrap">
              <h4 data-cid={cids[5]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Antonio,_'Antonio_Placeholder',_sans-serif] 2xl:text-[1.625rem] 2xl:leading-[2.125rem] 2xl:text-left 2xl:uppercase">
                {d.title}
              </h4>
            </div>
            <div data-cid={cids[6]} className={cn("hidden 2xl:w-[32.3125rem] 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word]", styles.className5)}>
              <h4 data-cid={cids[7]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Antonio,_'Antonio_Placeholder',_sans-serif] 2xl:text-[1.625rem] 2xl:leading-[2.125rem] 2xl:text-left 2xl:uppercase">
                {d.title2}
              </h4>
            </div>
          </div>
          <div data-cid={cids[8]} className="hidden 2xl:w-7.5 2xl:h-8.5 2xl:block 2xl:relative 2xl:shrink-0 2xl:transform-[matrix(-1,0,0,-1,0,0)] 2xl:origin-[15px_17px]">
            <div data-cid={cids[9]} className="hidden">
              <svg data-cid={cids[10]} className="hidden 2xl:w-7.5 2xl:h-8.5 2xl:inline 2xl:overflow-hidden 2xl:text-color-001" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <div data-cid={cids[11]} className="hidden 2xl:w-full 2xl:h-px 2xl:flex 2xl:relative 2xl:flex-col 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:shrink-0 2xl:gap-5 2xl:overflow-hidden" />
      </div>
    </div>
  );
}
