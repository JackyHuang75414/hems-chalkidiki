import type { Hash } from "viem";
import { transactionExplorer } from "@/lib/blockchain/config";
import type { LedgerRow } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";

export type DisplayLedgerRow = LedgerRow & {
  transactionHash?: Hash;
  logIndex?: number;
};

export function LedgerTable({
  rows,
  copy,
  live = false,
}: {
  rows: DisplayLedgerRow[];
  copy: Dictionary["transparencyPage"]["ledger"];
  live?: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-[4px] border border-line bg-paper">
      <table className="w-full min-w-[46rem] text-left text-[0.82rem]">
        <thead>
          <tr className="border-b border-line text-muted">
            {copy.headers.map((header) => (
              <th key={header} className="px-5 py-3 font-normal">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.transactionHash ? `${row.transactionHash}-${row.logIndex}` : row.hash}
              className="border-b border-line last:border-0"
            >
              <td className="whitespace-nowrap px-5 py-3.5 text-muted">{row.date}</td>
              <td className="whitespace-nowrap px-3 py-3.5 num">
                {row.amount} <span className="text-[0.7rem] text-muted">{row.asset}</span>
              </td>
              <td className="whitespace-nowrap px-3 py-3.5 num text-[0.75rem] text-muted">
                {row.from}
              </td>
              <td className="px-3 py-3.5 text-muted">{copy.purposes[row.purpose]}</td>
              <td className="whitespace-nowrap px-3 py-3.5 num text-[0.75rem] text-blue">
                {live && row.transactionHash ? (
                  <a
                    href={transactionExplorer(row.transactionHash)}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-line underline-offset-4 hover:decoration-blue"
                  >
                    {row.hash} ↗
                  </a>
                ) : (
                  <span>{row.hash}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
