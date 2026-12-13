import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { TEL } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "主催者情報・開催理念｜RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会",
  description:
    "RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会の主催者情報と開催理念。引退競走馬支援・次世代人材育成プロジェクト。",
  keywords: "主催者情報,RETOUCH FUTURE CUP,馬事学院,山武市,馬術大会",
  path: "/promoter/",
});

export default function Page() {
  return (
    <article id="post-18" className="entry">
      <header className={styles.hero}>
        <p className={styles.kicker}>RETOUCH FUTURE CUP</p>
        <h1 className={styles.title}>全国中学生・高校生馬術選手権大会</h1>
        <p className={styles.subtitle}>主催者情報・開催理念</p>
        <p className={styles.subtitle}>～引退競走馬支援・次世代人材育成プロジェクト～</p>
        <p className={styles.tagline}>
          馬の未来をつなぐ。
          <br />
          若者の未来を育てる。
        </p>
      </header>

      <p className={styles.sectionLabel}>ORGANIZATION ―</p>
      <h2 className={styles.missionTitle}>主催者情報</h2>
      <dl className={styles.info}>
        <div>
          <dt>大会名称</dt>
          <dd>RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会</dd>
        </div>
        <div>
          <dt>主　　催</dt>
          <dd>RETOUCH FUTURE CUP 全国中高生馬術選手権大会実行委員会</dd>
        </div>
        <div>
          <dt>後　　援</dt>
          <dd>株式会社馬事学院</dd>
        </div>
        <div>
          <dt>実行委員会会長</dt>
          <dd>野口 佳槻</dd>
        </div>
        <div>
          <dt>開 催 地</dt>
          <dd>千葉県山武市雨坪10番地（旧・日向小学校内）</dd>
        </div>
        <div>
          <dt>お問合せ</dt>
          <dd>
            <span className="tel">{TEL}</span>
          </dd>
        </div>
      </dl>
      <p className="note">
        ※大会に関するお問い合わせは、<Link href="/contact/">お問い合わせフォーム</Link>よりお願いいたします。
      </p>

      <p className={styles.sectionLabel}>OUR MISSION ―</p>
      <h2 className={styles.missionTitle}>私たちが目指すもの</h2>
      <h3>馬術を愛するすべての若者に、全国の舞台を。</h3>
      <p>
        本大会は、全国高等学校馬術連盟への加盟や学校の馬術部への所属の有無にかかわらず、一般の乗馬クラブや乗馬スクールなどで馬術に取り組む中学2年生から高校生までの若者たちに、全国の舞台で挑戦する機会を提供する馬術大会です。
      </p>
      <p>
        全国には、優れた技術や豊かな可能性を持ちながらも、所属する学校や地域、競技環境などによって、全国大会に出場する機会に恵まれていない若者たちがいます。
      </p>
      <p>
        そうした若者たちの可能性を発掘し、互いに切磋琢磨できる環境をつくることで、次世代の日本の馬術界を担う人材の育成を目指しています。
      </p>

      <h3>引退競走馬に、新たな活躍の舞台を。</h3>
      <p>
        本大会で使用する競技馬は、競走馬としての役目を終え、転用調教を経て馬術競技馬として新たな人生を歩んでいる引退競走馬たちです。かつて競馬場を駆け抜けた馬たちが、今度は若者たちの夢や挑戦を支えるパートナーとして活躍します。
      </p>
      <p>
        競走馬としての引退が、馬たちの可能性の終わりであってはなりません。引退後も、その個性や能力を生かしながら、人と共に生き、活躍できる環境を広げていくことが大切です。
      </p>
      <p>
        本大会では、抽選によって騎乗馬を決定する「貸与馬方式」を採用し、馬の能力差による影響を抑えながら、選手自身の騎乗技術や判断力、対応力、馬とのコミュニケーション能力を競います。
      </p>
      <p>競技を通じて引退競走馬の魅力と可能性を社会に発信し、馬たちの新たな価値と活躍の場を創出していきます。</p>

      <p className={styles.sectionLabel}>OUR PURPOSE</p>
      <h2 className={styles.purposeTitle}>大会が掲げる5つの目的</h2>
      <ol className={styles.purposes}>
        <li>引退競走馬の新たな活躍の場の創出と支援</li>
        <li>全国の若き馬術競技者の発掘と育成</li>
        <li>次世代の馬術界・馬産業を担う人材の育成</li>
        <li>馬術スポーツの普及と日本馬術界の発展</li>
        <li>馬との関わりを通じた青少年の健全育成</li>
      </ol>

      <p className={styles.sectionLabel}>MESSAGE</p>
      <h2 className={styles.messageTitle}>実行委員会会長メッセージ</h2>
      <p className={styles.messageLead}>馬が人を育て、人が馬の未来を支える。</p>
      <p>
        これまで私たちは、全国中高生馬術選手権大会を通じて、多くの若者たちの挑戦と成長を見守ってきました。そして、その傍らにはいつも、若者たちの挑戦を支えてくれる馬たちの存在がありました。
      </p>
      <p>
        馬術は、単に技術を競い合うスポーツではありません。言葉を交わすことのできない馬と向き合い、相手を理解し、信頼関係を築きながら、一つの目標に向かって進んでいくスポーツです。そこには、思いやり、責任感、忍耐力、挑戦する勇気など、若者たちがこれからの人生を歩んでいくうえで大切な学びがあります。
      </p>
      <p>
        一方で、日本には競走馬としての役目を終えた後、新たな活躍の場を必要としている馬たちが数多く存在します。私たちは、若者たちの未来を育てることと、引退競走馬の未来をつなぐことを、別々のものではなく、一つの大きな社会的使命として捉えています。
      </p>
      <p>引退競走馬が若者たちを育て、その若者たちが、やがて日本の馬術界や馬産業を担い、次の馬たちの未来を支えていく。</p>
      <p>
        そのような持続可能な循環を生み出すために、これまでの全国中高生馬術選手権大会の歴史と理念を継承し、新たに「RETOUCH FUTURE CUP」として歩みを進めてまいります。
      </p>

      <span className={styles.portrait} aria-hidden="true" />
      <p>この大会が、若者たちにとって夢への第一歩となり、馬たちにとって新たな可能性を広げる舞台となることを願っています。</p>
      <p>
        全国の若き馬術競技者の皆様、そして本大会の趣旨にご賛同いただける皆様とともに、馬と人の未来を築いていければ幸いです。
      </p>
      <p>皆様のご参加、ご支援、ご協力を心よりお待ちしております。</p>

      <p className={styles.closing}>
        RETOUCH FUTURE CUP
        <br />
        全国中学生・高校生馬術選手権大会
        <br />
        実行委員会 会長　野口 佳槻
      </p>
    </article>
  );
}
