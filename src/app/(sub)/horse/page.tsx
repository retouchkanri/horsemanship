import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "この大会で活躍する引退競走馬たち｜RETOUCH FUTURE CUP",
  description:
    "RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会では、競走馬としての役目を終え、乗用馬への転用調教を経て、馬術競技馬として新たな道を歩む引退競走馬たちが活躍します。",
  keywords: "競技馬,引退競走馬,馬術競技馬,RETOUCH FUTURE CUP,貸与馬方式",
  path: "/horse/",
});

const HORSE_SLOTS = 12;

export default function Page() {
  return (
    <article id="post-16" className="entry">
      <header className={styles.hero}>
        <p className={styles.kicker}>RETOUCH FUTURE CUP</p>
        <h1 className={styles.title}>この大会で活躍する引退競走馬たち</h1>
        <p className={styles.lead}>
          かつて競馬場を駆け抜けた馬たちが、
          <br />
          若き選手たちの夢を支えるパートナーに。
        </p>
      </header>

      <div className={styles.impact} aria-hidden="true">
        <span className={styles.blankPhoto} />
        <span className={styles.blankPhoto} />
      </div>

      <p>
        RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会では、競走馬としての役目を終え、乗用馬への転用調教を経て、馬術競技馬として新たな道を歩む引退競走馬たちが活躍します。競走馬としての引退は、馬たちの可能性の終わりではありません。一頭一頭の個性や能力を生かし、人との信頼関係を築きながら、新たな活躍の場へとつなげていくことが、私たちの目指す引退競走馬支援の一つです。
      </p>
      <p>
        本大会では、選手が抽選によって騎乗馬を決定し、同じ馬に2～3名の選手が騎乗して競い合う「貸与馬方式（たいよばほうしき）」を採用しています。馬の能力差による影響を抑え、選手自身の騎乗技術や判断力、対応力、馬の個性を理解する力が問われるトーナメント方式によって、優勝者・入賞者を決定します。
      </p>
      <p>
        初めて出会う馬の気持ちを理解し、限られた時間の中で信頼関係を築き、その馬の持つ能力を引き出すこと。そこには、馬術というスポーツの本質ともいえる、人と馬とのコミュニケーションがあります。
      </p>

      <p className={styles.quote}>
        引退競走馬が若者たちの成長を支え、
        <br />
        成長した若者たちが、
        <br />
        やがて馬たちの未来を支えていく。
      </p>
      <p>
        本大会を通じて、引退競走馬の魅力や可能性を広く社会に伝えるとともに、馬と人が互いに支え合う未来を築いていきたいと考えています。
      </p>
      <p>ここでは、過去の全国中高生馬術選手権大会で活躍し、若き選手たちの挑戦を支えてくれた馬たちをご紹介します。</p>
      <p className={styles.motto}>
        馬の未来をつなぐ。若者の未来を育てる。
        <br />
        FOR HORSES. FOR THE NEXT GENERATION
      </p>
      <p className="note">
        ※掲載している馬たちは、過去の大会で活躍した競技馬です。次回大会で使用する競技馬については、大会当日に発表いたします。参考としてご覧ください。
      </p>

      <div className={styles.horses}>
        {Array.from({ length: HORSE_SLOTS }, (_, i) => (
          <article key={i} className={styles.horse} aria-label={`競技馬 ${i + 1}`}>
            <div className={styles.slot}>
              <span className={styles.blankPhoto} aria-hidden="true" />
              <span className={styles.blankComment} aria-hidden="true" />
            </div>
            <div className={styles.slot}>
              <span className={styles.blankPhoto} aria-hidden="true" />
              <span className={styles.blankComment} aria-hidden="true" />
            </div>
            <div className={styles.slot}>
              <span className={styles.blankPhoto} aria-hidden="true" />
              <span className={styles.blankComment} aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </article>
  );
}
