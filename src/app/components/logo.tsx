import type { ReactNode } from "react";
export type LogoData = {
  href: string;
  icon: ReactNode;
};
/** A logo. */
export default function Logo({ d, cids }: { d: LogoData; cids: string[] }) {
  return (
    <a data-cid={cids[0]} className="h-7.5 flex relative justify-center items-center content-center shrink-0 gap-2.5 text-primary cursor-pointer" data-component="link" href={d.href} target="_blank">
      <div data-cid={cids[1]} className="basis-full shrink-0 h-7.5 block relative">
        <div data-cid={cids[2]} className="contents">
          <svg data-cid={cids[3]} className="w-auto h-7.5 inline-block shrink-0 overflow-hidden text-color-001 focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" focusable="false" color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))" fill="currentColor">{d.icon}</svg>
        </div>
      </div>
    </a>
  );
}
