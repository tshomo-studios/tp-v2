import type { Tile3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Tile3Data = {
  disabled?: boolean;
  selected?: boolean;
  value: string;
  text: string;
};
/** A content tile. */
export default function Tile3({ d, cids, styles }: { d: Tile3Data; cids: string[]; styles: Tile3Styles }) {
  return (
    <option data-cid={cids[0]} className={cn("min-h-6 block min-w-6 pb-px px-0.5 items-center gap-2 font-normal 2xl:hidden", styles.className)} disabled={d.disabled} value={d.value}>
      {d.text}
    </option>
  );
}
