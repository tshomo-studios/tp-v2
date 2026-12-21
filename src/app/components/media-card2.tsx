import type { MediaCard2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard2Data = {
  title: string;
  description: string;
  description2: string;
  description3: string;
  description4: string;
};
/** A card with media + heading. */
export default function MediaCard2({ d, cids, styles }: { d: MediaCard2Data; cids: string[]; styles: MediaCard2Styles }) {
  return (
    <div data-cid={cids[0]} className="hidden 2xl:w-full 2xl:h-[5.1875rem] 2xl:block 2xl:relative 2xl:shrink-0">
      <div data-cid={cids[1]} className="hidden 2xl:w-150 2xl:h-[5.1875rem] 2xl:flex 2xl:relative 2xl:flex-col 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-150 after:h-[5.1875rem] max-lg:after:hidden">
        <div data-cid={cids[2]} className="hidden 2xl:w-full 2xl:h-20.5 2xl:flex 2xl:relative 2xl:justify-between 2xl:items-center 2xl:content-center 2xl:shrink-0">
          <div data-cid={cids[3]} className={cn("hidden 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:shrink-0 2xl:whitespace-pre 2xl:text-nowrap", styles.className)}>
            <h3 data-cid={cids[4]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Antonio,_'Antonio_Placeholder',_sans-serif] 2xl:text-[2rem] 2xl:leading-[2.625rem] 2xl:text-left 2xl:uppercase">
              {d.title}
            </h3>
          </div>
          <div data-cid={cids[5]} className="hidden 2xl:w-7.5 2xl:h-7.5 2xl:block 2xl:relative 2xl:shrink-0 2xl:transform-[matrix(-1,0,0,-1,0,0)] 2xl:origin-[15px_15px]">
            <div data-cid={cids[6]} className="hidden">
              <svg data-cid={cids[7]} className="hidden 2xl:w-7.5 2xl:h-7.5 2xl:inline 2xl:overflow-hidden 2xl:text-color-001" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <div data-cid={cids[8]} className="hidden 2xl:w-150 2xl:h-px 2xl:flex 2xl:relative 2xl:flex-col 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:shrink-0 2xl:gap-5 2xl:overflow-hidden">
          <div data-cid={cids[9]} className="hidden 2xl:w-full 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
            <div data-cid={cids[10]} className="hidden 2xl:w-150 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:gap-2.5 2xl:overflow-hidden">
              <div data-cid={cids[11]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
                <div data-cid={cids[12]} className="hidden">
                  <svg data-cid={cids[13]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:inline 2xl:overflow-hidden 2xl:text-accent" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[14]} className="hidden 2xl:w-142.5 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word]">
                <p data-cid={cids[15]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Inter,_'Inter_Placeholder',_sans-serif] 2xl:text-lg 2xl:font-light 2xl:leading-[1.6875rem] 2xl:text-left">
                  {d.description}
                </p>
              </div>
            </div>
          </div>
          <div data-cid={cids[16]} className="hidden 2xl:w-full 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
            <div data-cid={cids[17]} className="hidden 2xl:w-150 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:gap-2.5 2xl:overflow-hidden">
              <div data-cid={cids[18]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
                <div data-cid={cids[19]} className="hidden">
                  <svg data-cid={cids[20]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:inline 2xl:overflow-hidden 2xl:text-accent" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[21]} className="hidden 2xl:w-142.5 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word]">
                <p data-cid={cids[22]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Inter,_'Inter_Placeholder',_sans-serif] 2xl:text-lg 2xl:font-light 2xl:leading-[1.6875rem] 2xl:text-left">
                  {d.description2}
                </p>
              </div>
            </div>
          </div>
          <div data-cid={cids[23]} className="hidden 2xl:w-full 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
            <div data-cid={cids[24]} className="hidden 2xl:w-150 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:gap-2.5 2xl:overflow-hidden">
              <div data-cid={cids[25]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
                <div data-cid={cids[26]} className="hidden">
                  <svg data-cid={cids[27]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:inline 2xl:overflow-hidden 2xl:text-accent" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[28]} className="hidden 2xl:w-142.5 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word]">
                <p data-cid={cids[29]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Inter,_'Inter_Placeholder',_sans-serif] 2xl:text-lg 2xl:font-light 2xl:leading-[1.6875rem] 2xl:text-left">
                  {d.description3}
                </p>
              </div>
            </div>
          </div>
          <div data-cid={cids[30]} className="hidden 2xl:w-full 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
            <div data-cid={cids[31]} className="hidden 2xl:w-150 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:gap-2.5 2xl:overflow-hidden">
              <div data-cid={cids[32]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:block 2xl:relative 2xl:shrink-0">
                <div data-cid={cids[33]} className="hidden">
                  <svg data-cid={cids[34]} className="hidden 2xl:w-5 2xl:h-[1.6875rem] 2xl:inline 2xl:overflow-hidden 2xl:text-accent" fill="none" height="1.5em" viewBox="0 0 24 24" width="100%" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.5" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))">
                    <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div data-cid={cids[35]} className="hidden 2xl:w-142.5 2xl:h-[1.6875rem] 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word]">
                <p data-cid={cids[36]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Inter,_'Inter_Placeholder',_sans-serif] 2xl:text-lg 2xl:font-light 2xl:leading-[1.6875rem] 2xl:text-left">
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
