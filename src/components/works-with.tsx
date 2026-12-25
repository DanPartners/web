import Link from "next/link";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";
import { worksWithRows, worksWithSection } from "@/lib/works-with";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

export function WorksWith() {
  return (
    <section id="works-with" className={section} aria-labelledby="works-with-title">
      <div className={wrap}>
        <SectionHead
          title={
            <span id="works-with-title">
              <L en={worksWithSection.titleEn} zh={worksWithSection.titleZh} />
            </span>
          }
        >
          <p className="m-0">
            <L en={worksWithSection.introEn} zh={worksWithSection.introZh} />
          </p>
        </SectionHead>

        <div className="works-card">
          <table className="works">
            <caption className="sr-only">
              <L en="Which payment services and tills Dan works with" zh="Dan 可配合使用的付款服務及收銀機" />
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <L en="You use" zh="你使用" />
                </th>
                <th scope="col">
                  <L en="Status" zh="狀況" />
                </th>
                <th scope="col">
                  <L en="How it works" zh="如何運作" />
                </th>
              </tr>
            </thead>
            <tbody>
              {worksWithRows.map((row) => (
                <tr key={row.id}>
                  <th scope="row">
                    <span className="works-name">
                      <L en={row.nameEn} zh={row.nameZh} />
                    </span>
                    {row.noteEn && row.noteZh ? (
                      <span className="works-note">
                        <L en={row.noteEn} zh={row.noteZh} />
                      </span>
                    ) : null}
                  </th>
                  <td>
                    <span className="works-k">
                      <L en="Status" zh="狀況" />
                    </span>
                    <span className={`works-pill works-pill--${row.status}`}>
                      <L en={row.statusEn} zh={row.statusZh} />
                    </span>
                  </td>
                  <td>
                    <span className="works-k">
                      <L en="How it works" zh="如何運作" />
                    </span>
                    <div className="works-detail">
                      <span>
                        <L en={row.detailEn} zh={row.detailZh} />
                      </span>
                      {row.contactEn && row.contactZh ? (
                        <Link className="link" href="/contact">
                          <L en={row.contactEn} zh={row.contactZh} />
                        </Link>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
