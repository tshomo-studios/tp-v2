import type { FeatureCardStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type FeatureCardData = {
  title: string;
  title2: string;
  title3: string;
  title4: string;
  description: string;
  description2: string;
};
/** A feature card. */
export default function FeatureCard({ d, cids, styles }: { d: FeatureCardData; cids: string[]; styles: FeatureCardStyles }) {
  return (
    <div data-cid={cids[0]} className="contents min-w-0 2xl:h-[5.525rem] 2xl:block 2xl:relative 2xl:[align-self:start] 2xl:shrink-0">
      <div data-cid={cids[1]} className={cn("w-50 block relative [align-self:start] shrink-0 max-lg:[align-self:initial] 2xl:h-[5.525rem] 2xl:flex 2xl:flex-col 2xl:justify-center 2xl:[align-items:flow-start] 2xl:[align-content:flow-start] 2xl:gap-[0.3125rem] 2xl:overflow-hidden 2xl:[align-self:initial] 2xl:shrink-[initial]", styles.className)}>
        <div data-cid={cids[2]} className={cn("h-[5.525rem] flex relative flex-col justify-center [align-items:flow-start] [align-content:flow-start] gap-[0.3125rem] overflow-hidden max-lg:w-full max-lg:h-[3.3rem] max-lg:[align-items:flow-end] max-lg:[align-content:flow-end] max-lg:gap-2.5 max-lg:[flex-direction:initial] 2xl:h-15 2xl:block 2xl:shrink-0 2xl:[flex-direction:initial] 2xl:[justify-content:initial] 2xl:[align-items:initial] 2xl:[align-content:initial] 2xl:gap-[initial] 2xl:[overflow-x:initial] 2xl:[overflow-y:initial]", styles.className2)}>
          <h3 data-cid={cids[3]} className={cn("hidden 2xl:grid 2xl:relative 2xl:grid-rows-[60px] 2xl:text-background 2xl:[font-family:Antonio,_'Antonio_Placeholder',_sans-serif] 2xl:text-6xl 2xl:font-bold 2xl:leading-15 2xl:text-center 2xl:[font-feature-settings:'calt',_'clig',_'liga']", styles.className3)}>
            <span data-cid={cids[4]} className="hidden 2xl:block 2xl:invisible 2xl:min-w-0 2xl:col-start-1 2xl:row-start-1 2xl:pointer-events-none" aria-hidden="true">
              {d.title}
            </span>
            <span data-cid={cids[5]} className={cn("hidden 2xl:h-full 2xl:block 2xl:absolute 2xl:top-0 2xl:left-0 2xl:min-w-0 2xl:col-start-1 2xl:row-start-1", styles.className4)}>
              {d.title2}
            </span>
          </h3>
          <div data-cid={cids[6]} className={cn("block relative shrink-0 2xl:hidden", styles.className5)}>
            <h3 data-cid={cids[7]} className={cn("grid relative text-background [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-6xl font-bold leading-15 text-center [font-feature-settings:'calt',_'clig',_'liga'] grid-cols-[minmax(0,_1fr)] grid-rows-1 max-lg:text-5xl max-lg:leading-[3.3125rem] 2xl:hidden", styles.className6)} data-component="heading">
              <span data-cid={cids[8]} className="block invisible min-w-0 col-start-1 row-start-1 pointer-events-none 2xl:hidden" aria-hidden="true">
                {d.title3}
              </span>
              <span data-cid={cids[9]} className="h-full block absolute top-0 inset-x-0 min-w-0 col-start-1 row-start-1 2xl:hidden">
                {d.title4}
              </span>
            </h3>
          </div>
          <div data-cid={cids[10]} className={cn("h-[1.4625rem] flex relative z-1 flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:h-[1.3rem] 2xl:hidden", styles.className7)}>
            <p data-cid={cids[11]} className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-lg font-semibold leading-[1.4375rem] text-left max-lg:text-base max-lg:leading-[1.3125rem] 2xl:hidden">
              {d.description}
            </p>
          </div>
        </div>
        <div data-cid={cids[12]} className={cn("hidden 2xl:h-[1.4625rem] 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:shrink-0 2xl:whitespace-pre 2xl:text-nowrap", styles.className8)}>
          <p data-cid={cids[13]} className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Inter,_'Inter_Placeholder',_sans-serif] 2xl:text-lg 2xl:font-semibold 2xl:leading-[1.4375rem] 2xl:text-left">
            {d.description2}
          </p>
        </div>
      </div>
    </div>
  );
}
