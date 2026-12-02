import type { ReactNode } from "react";
import { DemoQr } from "@/components/demo-qr";
import { BrandBar, DeskFrame, MenuPhoto, PhoneFrame } from "@/components/devices";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";
import { demoHostPath, demos, gbp } from "@/lib/demos";
import { site } from "@/site";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const dashboardName = "online.dan.partners | 網上單拍檔";

function shopForFlow() {
  return demos.find((shop) => shop.id === "takoyaki-party") ?? demos[0];
}

function StepCopy({ n, title, children }: { n: number; title: ReactNode; children: ReactNode }) {
  return (
    <div className="flow__head">
      <span className="flow__n">{n}</span>
      <div>
        <h3 className="flow__title">{title}</h3>
        <p className="flow__body">{children}</p>
      </div>
    </div>
  );
}

export async function OrderFlow() {
  const shop = shopForFlow();
  const first = shop.items[0];
  const second = shop.items[1];
  const price = gbp(first.pricePence);
  const serve = shop.id === "takoyaki-party" ? { en: "6 pieces", zh: "6粒" } : null;
  const boardUrl = demoHostPath(site.demoUrl);
  const tone = { ["--shop" as string]: shop.colour };

  return (
    <section id="how" className={`border-y border-line bg-paper-deep ${section}`}>
      <div className={wrap}>
        <SectionHead eyebrow={<L en="How it works" zh="運作方式" />} title={<L en="From the phone to the shop" zh="由手機到店舖" />}>
          <p className="m-0">
            <L
              en="The customer scans a QR code, orders and pays on their phone. The order then reaches the orders board. That is where Dan's work ends."
              zh="顧客掃描二維碼，以手機下單及付款。訂單隨後送達訂單板。Dan 的工作即告完成。"
            />
          </p>
        </SectionHead>

        <ol className="flow">
          <li>
            <StepCopy n={1} title={<L en="Scan the code" zh="掃描二維碼" />}>
              <L
                en="The customer scans the shop's QR code with their phone. Collection uses the skip-the-queue card. Table service uses a code on each table. The customer does not create an account."
                zh="顧客以手機掃描店舖的二維碼。自取使用無須排隊的卡片。堂食則每張餐桌各有二維碼。顧客無需開立帳戶。"
              />
            </StepCopy>
            <div className="flow__visual" aria-hidden>
              <PhoneFrame>
                <div className="cam">
                  <div className="cam__finder">
                    <DemoQr url={shop.href} label={`QR code for ${shop.nameEn}`} className="size-40" />
                  </div>
                  <p className="cam__name">
                    <L en={shop.nameEn} zh={shop.nameZh} />
                  </p>
                  <p className="cam__path">{demoHostPath(shop.href)}</p>
                </div>
              </PhoneFrame>
            </div>
          </li>

          <li>
            <StepCopy n={2} title={<L en="Order on the phone" zh="以手機下單" />}>
              <L
                en="They choose from the menu on the shop's page. The menu can be in English, Chinese or both."
                zh="顧客在店舖網頁的餐牌上選擇食品。餐牌可以英文、中文或兩者並列。"
              />
            </StepCopy>
            <div className="flow__visual" aria-hidden style={tone}>
              <PhoneFrame>
                <BrandBar shop={shop} />
                <p className="show-screen__mode">
                  <L en="Collection" zh="自取" />
                </p>
                <ul className="show-lines">
                  {[first, second].map((item, index) => (
                    <li key={item.number} className={index === 0 ? "show-line show-line--on" : "show-line"}>
                      <MenuPhoto src={item.thumb} sizes="72px" />
                      <span>
                        <span className="show-line__name">
                          <L en={item.nameEn} zh={item.nameZh} />
                        </span>
                        {index === 0 && serve ? (
                          <span className="show-line__opt">
                            <L en={serve.en} zh={serve.zh} />
                          </span>
                        ) : null}
                        <span className="show-line__price">{gbp(item.pricePence)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </PhoneFrame>
            </div>
          </li>

          <li>
            <StepCopy n={3} title={<L en="Pay" zh="付款" />}>
              <L
                en="On a collection order, they pay on the same page. A card payment goes through Stripe Connect to the shop's own account. Dan does not hold the money."
                zh="自取訂單在同一頁面付款。信用卡付款經 Stripe Connect 記入店舖自己的帳戶。Dan 不代管款項。"
              />
            </StepCopy>
            <div className="flow__visual" aria-hidden style={tone}>
              <PhoneFrame>
                <BrandBar shop={shop} />
                <div className="show-pay">
                  <p className="show-pay__k">
                    <L en="To pay" zh="待付款" />
                  </p>
                  <p className="show-pay__row">
                    <span>
                      1 × <L en={first.nameEn} zh={first.nameZh} />
                    </span>
                    <span>{price}</span>
                  </p>
                  {serve ? (
                    <p className="show-line__opt">
                      <L en={serve.en} zh={serve.zh} />
                    </p>
                  ) : null}
                  <p className="show-pay__total">
                    <span>
                      <L en="Total" zh="合計" />
                    </span>
                    <span>{price}</span>
                  </p>
                  <div className="show-pay__btn">
                    <L en={`Pay ${price}`} zh={`付款 ${price}`} />
                  </div>
                  <p className="show-pay__fine">
                    <L
                      en="Card payment to the shop's own Stripe account. Dan does not hold the money."
                      zh="信用卡付款記入店舖自己的 Stripe 帳戶。Dan 不代管款項。"
                    />
                  </p>
                </div>
              </PhoneFrame>
            </div>
          </li>

          <li className="flow__wide">
            <StepCopy n={4} title={<L en="It reaches the shop" zh="訂單送達店舖" />}>
              <L
                en="The order appears on the orders board at online.dan.partners. That is where Dan's work ends. A shop that keeps its own till can key the order in."
                zh="訂單出現在 online.dan.partners 的訂單板上。Dan 的工作即告完成。保留現有收銀機的店舖可把訂單輸入該收銀機。"
              />
            </StepCopy>
            <div className="flow__visual" aria-hidden>
              <DeskFrame url={boardUrl}>
                <div className="desk">
                  <h4 className="desk__title">
                    <L en="Orders" zh="訂單" />
                  </h4>
                  <div className="desk__board">
                    <section className="desk__col desk__col--new">
                      <h5 className="desk__label">
                        <L en="New" zh="新單" />
                      </h5>
                      <div className="desk__card">
                        <p className="desk__where">
                          <L en="Collection" zh="自取" />
                        </p>
                        <p>
                          <span className="desk__pill">
                            <L en="Paid by card" zh="已以信用卡付款" />
                          </span>
                        </p>
                        <p className="desk__dish">
                          1 × <L en={first.nameEn} zh={first.nameZh} />
                        </p>
                        <p className="desk__sum">{price}</p>
                      </div>
                    </section>
                    <section className="desk__col">
                      <h5 className="desk__label">
                        <L en="Preparing" zh="準備中" />
                      </h5>
                      <p className="desk__empty">
                        <L en="None" zh="暫無" />
                      </p>
                    </section>
                    <section className="desk__col">
                      <h5 className="desk__label">
                        <L en="Ready" zh="可取" />
                      </h5>
                      <p className="desk__empty">
                        <L en="None" zh="暫無" />
                      </p>
                    </section>
                  </div>
                </div>
              </DeskFrame>
            </div>
          </li>
        </ol>

        <p className="reveal mb-0 mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft">
          <L
            en={`These pictures use the ${shop.nameEn} demonstration menu. They are not a live order, and nothing is charged.`}
            zh={`以下畫面使用${shop.nameZh}的示範餐牌。此並非真實訂單，亦不會扣款。`}
          />
        </p>
        <p className="reveal mb-0 mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
          <L
            en={`You open the orders board in a browser at ${dashboardName}. The shop needs its internet connection. Dan does not keep taking orders when that connection, or the Dan cloud, is unavailable.`}
            zh={`請在瀏覽器開啟訂單板：${dashboardName}。店舖需要自己的網絡連接。網絡或 Dan 雲端未能使用時，Dan 不能繼續接收新訂單。`}
          />
        </p>
      </div>
    </section>
  );
}
