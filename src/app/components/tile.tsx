import type { TileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TileData = {
  href: string;
  description: string;
  description2: string;
};
/** A content tile. */
export default function Tile({ d, cids, styles }: { d: TileData; cids: string[]; styles: TileStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("h-6 block relative z-1 shrink-0 max-lg:hidden", styles.className)}>
      <a data-cid={cids[1]} className="h-6 flex relative [justify-content:flow-start] [align-items:flow-start] [align-content:flow-start] gap-2.5 overflow-hidden text-primary cursor-pointer max-lg:hidden" data-component="link" href={d.href}>
        <div data-cid={cids[2]} className={cn("h-6 flex relative flex-col [justify-content:flow-start] items-center content-center shrink-0 transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] max-lg:hidden 2xl:transform-[none] 2xl:origin-[initial]", styles.className2)}>
          <div data-cid={cids[3]} className={cn("flex relative flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:hidden", styles.className3)}>
            <p data-cid={cids[4]} className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-base font-light leading-6 text-left max-lg:hidden">
              {d.description}
            </p>
          </div>
          <div data-cid={cids[5]} className={cn("flex relative flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap transform-[matrix3d(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)] max-lg:hidden", styles.className4)}>
            <p data-cid={cids[6]} className="block text-accent [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-base font-light leading-6 text-left max-lg:hidden">
              {d.description2}
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}
