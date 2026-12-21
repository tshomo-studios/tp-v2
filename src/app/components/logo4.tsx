import type { ReactNode } from "react";
export type Logo4Data = {
  href: string;
  icon: ReactNode;
};
/** A logo. */
export default function Logo4({ d, cids }: { d: Logo4Data; cids: string[] }) {
  return (
    <a data-cid={cids[0]} className="h-6 flex relative justify-center items-center content-center shrink-0 gap-2.5 text-primary cursor-pointer" data-component="link" href={d.href} target="_blank">
      <div data-cid={cids[1]} className="basis-full shrink-0 h-6 block relative">
        <div data-cid={cids[2]} className="contents">
          <svg data-cid={cids[3]} className="w-auto h-6 inline-block shrink-0 overflow-hidden text-background focus:outline-clr-8 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" focusable="false" color="var(--token-861b2ae9-dee3-4143-a255-6faa9a39d943, rgb(255, 255, 255))" fill="currentColor">{d.icon}</svg>
        </div>
      </div>
    </a>
  );
}
