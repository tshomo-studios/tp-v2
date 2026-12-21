export type Logo2Data = Record<string, never>;
/** A logo. */
export default function Logo2({ d, cids }: { d: Logo2Data; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="w-4.5 h-4.5 block relative shrink-0 2xl:hidden">
      <div data-cid={cids[1]} className="contents 2xl:hidden">
        <svg data-cid={cids[2]} className="w-auto h-4.5 inline-block shrink-0 overflow-hidden text-accent 2xl:hidden" data-component="icon" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" focusable="false" color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))" fill="currentColor">
          <g color="var(--token-54672876-03f0-4dca-8fdb-32c421a5c4d1, rgb(106, 113, 223))" weight="fill">
            <path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" />
          </g>
        </svg>
      </div>
    </div>
  );
}
