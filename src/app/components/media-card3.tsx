import type { MediaCard3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard3Data = {
  id: string;
  id2: string;
  href: string;
  height: string;
  imgSrc: string;
  srcSet: string;
  description: string;
  title: string;
  title2: string;
  description2: string;
  description3: string;
};
/** A card with media + heading. */
export default function MediaCard3({ d, cids, styles }: { d: MediaCard3Data; cids: string[]; styles: MediaCard3Styles }) {
  return (
    <div data-cid={cids[0]} className="contents min-w-0">
      <div data-cid={cids[1]} className={cn("w-full h-[746.7px] flex sticky top-20 z-1 flex-col [justify-content:flow-start] [align-items:flow-start] [align-content:flow-start] shrink-0 gap-30 max-lg:relative max-lg:inset-0 max-lg:gap-20", styles.className)} id={d.id}>
        <div data-cid={cids[2]} className="w-full h-full block relative shrink-0" id={d.id2}>
          <div data-cid={cids[3]} className="h-full flex relative [justify-content:flow-start] items-center content-center">
            <div data-cid={cids[4]} className="w-280 h-full flex relative flex-col justify-center items-center content-center grow shrink-0 basis-0 gap-10 max-md:w-[20.9375rem] max-lg:gap-5 md:max-lg:w-182">
              <a data-cid={cids[5]} className="w-full h-[746.7px] flex relative rounded-[20px] justify-center items-center content-center shrink-0 gap-2.5 overflow-hidden text-primary cursor-pointer max-lg:h-87.5" data-component="link" href={d.href}>
                <div data-cid={cids[6]} className="basis-0 shrink-0 h-full block relative grow overflow-hidden aspect-[1.5/1] max-lg:aspect-[initial]">
                  <div data-cid={cids[7]} className="h-full block absolute top-0 inset-x-0">
                    <img data-cid={cids[8]} className={cn("w-full h-[46.6875rem] block overflow-clip object-cover max-lg:h-87.5", styles.className2)} data-component="image" alt="Featured Project Cover Image" height={d.height} sizes="max(calc(min(100vw, 1200px) - 80px), 1px)" src={d.imgSrc} srcSet={d.srcSet} width="1200" />
                  </div>
                </div>
                <div data-cid={cids[9]} className="h-full block absolute top-0 inset-x-0 z-1 opacity-60 min-w-0 shrink-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(var(--clr-3) 0%, var(--clr-4) 100%)" }} />
                <div data-cid={cids[10]} className="h-full flex absolute top-0 inset-x-0 z-1 min-w-0 flex-col justify-center items-center content-center shrink-0 gap-5 pointer-events-none max-lg:gap-2.5">
                  <div data-cid={cids[11]} className={cn("flex relative py-[0.1875rem] px-[0.9375rem] rounded-[99px] justify-center items-center content-center shrink-0 gap-2.5 overflow-hidden bg-accent pointer-events-none", styles.className3)}>
                    <div data-cid={cids[12]} className={cn("flex relative z-1 flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap pointer-events-none", styles.className4)}>
                      <p data-cid={cids[13]} className="block text-background [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-sm font-light leading-[1.3125rem] text-left pointer-events-none">
                        {d.description}
                      </p>
                    </div>
                  </div>
                  <div data-cid={cids[14]} className={cn("w-full flex relative flex-col justify-center items-center content-center shrink-0 gap-2.5 pointer-events-none max-lg:h-[1.95rem] max-lg:px-5", styles.className5)}>
                    <div data-cid={cids[15]} className={cn("flex relative z-1 max-w-200 flex-col [justify-content:flow-start] shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] pointer-events-none", styles.className6)}>
                      <h3 data-cid={cids[16]} className="hidden max-lg:block max-lg:text-background max-lg:[font-family:Antonio,_'Antonio_Placeholder',_sans-serif] max-lg:text-2xl max-lg:leading-[1.9375rem] max-lg:text-center max-lg:uppercase max-lg:pointer-events-none">
                        {d.title}
                      </h3>
                      <h2 data-cid={cids[17]} className="block text-background [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-6xl font-bold leading-19.5 text-center uppercase pointer-events-none max-lg:hidden" data-component="heading">
                        {d.title2}
                      </h2>
                    </div>
                    <div data-cid={cids[18]} className={cn("w-150 flex relative z-1 max-w-150 flex-col [justify-content:flow-start] shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] pointer-events-none max-lg:hidden", styles.className7)}>
                      <p data-cid={cids[19]} className="block text-background [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-sm font-light leading-[1.3125rem] text-center pointer-events-none max-lg:hidden">
                        {d.description2}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
              <div data-cid={cids[20]} className="hidden max-lg:w-full max-lg:max-w-150 max-lg:flex max-lg:relative max-lg:z-1 max-lg:flex-col max-lg:[justify-content:flow-start] max-lg:shrink-0 max-lg:order-[1] max-lg:whitespace-pre-wrap max-lg:[word-break:break-word] max-lg:[overflow-wrap:break-word]">
                <p data-cid={cids[21]} className="hidden max-lg:block max-lg:text-color-001 max-lg:[font-family:Inter,_'Inter_Placeholder',_sans-serif] max-lg:text-sm max-lg:font-light max-lg:leading-[1.3125rem] max-lg:text-left">
                  {d.description3}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
