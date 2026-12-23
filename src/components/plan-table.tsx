import { L } from "@/components/l";
import { featureBySlug, type Feature } from "@/lib/features";
import { inBothPlans, planRows } from "@/lib/plans";
import "./plan-table.css";

/** Names in a line. The dot stays with the name before it, so no line starts with one. */
const inALine = (names: string[]) => names.join("\u00a0· ");

/**
 * Dan Basic beside Dan Pro (DAN-223). `basicPrice` comes from the pricing
 * helper. Dan Pro's price is undecided, so it says that it will be announced.
 *
 * On a phone a row is its name over the two plans, side by side. That takes the
 * browser's own table layout away, so each part names its role for a screen
 * reader.
 */
export function PlanTable({ basicPrice }: { basicPrice: string }) {
  const both = inBothPlans.map((slug) => featureBySlug(slug)).filter((feature): feature is Feature => Boolean(feature));
  return (
    <table role="table" className="plan-table card reveal" aria-labelledby="plans-title">
      <thead role="rowgroup">
        <tr role="row">
          <td role="cell" className="plan-table__corner" />
          <th role="columnheader" scope="col">
            <span className="plan-table__plan">Dan Basic</span>
            <span className="plan-table__price">
              <L en={`Free: ${basicPrice} a month`} zh={`免費：每月 ${basicPrice}`} />
            </span>
          </th>
          <th role="columnheader" scope="col">
            <span className="plan-table__plan">Dan Pro</span>
            <span className="plan-table__price">
              <L en="Price to be announced" zh="價錢稍後公布" />
            </span>
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        <tr role="row" className="plan-table__both">
          <th role="rowheader" scope="row">
            <L en="On both plans" zh="兩個計劃均有" />
          </th>
          <td role="cell" colSpan={2}>
            <L en={inALine(both.map((feature) => feature.nameEn))} zh={inALine(both.map((feature) => feature.nameZh))} />
          </td>
        </tr>
        {planRows.map((row) => (
          <tr role="row" key={row.key}>
            <th role="rowheader" scope="row">
              <L en={row.nameEn} zh={row.nameZh} />
            </th>
            <td role="cell">
              <L en={row.basicEn} zh={row.basicZh} />
            </td>
            <td role="cell">
              <L en={row.proEn} zh={row.proZh} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
