import { MailForm } from "@/components/form/MailForm";
import { Hint, KanaInput, KanaSourceInput, PrefectureSelect, Radios, Row, ZipInput } from "@/components/form/inputs";
import f from "@/components/form/form.module.css";
import { forms } from "@/lib/forms";
import { pageMetadata } from "@/lib/metadata";
import { TEL } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "第22回 RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会 参加者募集",
  description:
    "第22回 RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会の参加者募集。開催期間は令和9年1月30日（土）～1月31日（日）。申込期限は令和9年1月20日（水）20時まで。",
  keywords: "インターハイ,高校,馬術,申込,全国,高校生,選手権,大会,RETOUCH FUTURE CUP",
  path: "/application/",
});

const zipLink = (
  <a href="http://www.post.japanpost.jp/zipcode/" target="_blank" rel="noopener">
    郵便番号を調べる
  </a>
);

export default function Page() {
  return (
    <article id="post-27" className="entry">
      <header className={styles.hero}>
        <p className={styles.kicker}>第22回 RETOUCH FUTURE CUP</p>
        <h1 className={styles.title}>全国中学生・高校生馬術選手権大会 参加者募集</h1>
        <p className={styles.project}>引退競走馬支援・次世代人材育成プロジェクト</p>
        <p className={styles.tagline}>
          馬の未来をつなぐ。
          <br />
          若者の未来を育てる。
        </p>
        <p className={styles.motto}>FOR HORSES. FOR THE NEXT GENERATION</p>
      </header>

      <h2>ENTRY ― 大会参加のお申し込み</h2>
      <p>
        全国の若き馬術競技者たちが集い、引退競走馬とともに全国の頂点を目指す「RETOUCH FUTURE CUP 第22回全国中学生・高校生馬術選手権大会」を開催いたします。
      </p>
      <p>
        本大会は、全国の若き馬術競技者の発掘と育成、引退競走馬の活躍の場の創出、そして日本の馬術界の発展を目的とした全国規模の馬術大会です。
      </p>
      <p>高校生はもちろん、馬術競技会への出場経験を有する中学2年生以上の選手も参加することができます。</p>
      <p>所属する学校や乗馬クラブの枠を越え、全国の同世代の選手たちと競い合い、自らの可能性に挑戦する機会です。</p>
      <p>全国の皆様からのご参加を心よりお待ちしております。</p>

      <h2>01 ― 開催概要</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>項目</th>
              <th>内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>大会名称</th>
              <td>第22回 RETOUCH FUTURE CUP 全国中学生・高校生馬術選手権大会</td>
            </tr>
            <tr>
              <th>開催期間</th>
              <td>令和9年1月30日（土）～1月31日（日）1泊2日</td>
            </tr>
            <tr>
              <th>申込期限</th>
              <td>令和9年1月20日（水）20時まで</td>
            </tr>
            <tr>
              <th>開催会場</th>
              <td>東関東馬事高等学院キャンパス内</td>
            </tr>
            <tr>
              <th>所在地</th>
              <td>千葉県山武市雨坪10番地（旧・日向小学校）</td>
            </tr>
            <tr>
              <th>参加対象</th>
              <td>中学2年生～高校3年生の馬術競技経験者</td>
            </tr>
            <tr>
              <th>参加費用</th>
              <td>15,000円（税込）</td>
            </tr>
            <tr>
              <th>宿泊・食事</th>
              <td>宿泊・夕食・朝食付き（追加料金なし）</td>
            </tr>
            <tr>
              <th>競技種目</th>
              <td>障害飛越競技・貸与馬方式トーナメント</td>
            </tr>
            <tr>
              <th>主催</th>
              <td>全国中高生馬術選手権大会実行委員会</td>
            </tr>
            <tr>
              <th>後援</th>
              <td>株式会社馬事学院</td>
            </tr>
            <tr>
              <th>お問い合わせ</th>
              <td>{TEL}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="note">※参加希望者多数の場合は、参加資格の審査を行ったうえで、原則としてお申し込み順に受付いたします。</p>

      <h2>02 ― 参加選手の資格</h2>
      <p>以下のすべての条件を満たしている方が対象となります。</p>
      <ol>
        <li>国内の中学校または高等学校に在学している中学2年生から高校3年生までの方。</li>
        <li>過去に2開催以上の馬術大会に出場し、高さ80cm以上の障害飛越競技において、合計3走行以上の競技実績がある方。</li>
        <li>中学生については、保護者またはコーチの同伴が可能な方。</li>
        <li>馬術競技中の事故等に対応する傷害保険に加入している方。</li>
        <li>2回戦への進出の有無にかかわらず、開会式から閉会式までの2日間を通じて参加できる方。</li>
        <li>主催者が定める大会規定、誓約書および肖像権使用承諾書に同意できる方。</li>
      </ol>
      <p className="note">
        ※お申し込み後、実行委員会にて参加資格等の審査を行います。参加資格を満たし、出場が認められた方には、メールまたはお電話にてご連絡いたします。
      </p>

      <h2>03 ― 競技参加費用</h2>
      <p className={styles.fee}>お一人様 15,000円（税込）</p>
      <p>参加選手には、主催者により以下を追加料金なしでご用意いたします。</p>
      <ul>
        <li>大会期間中の宿泊場所（1泊）</li>
        <li>大会初日の夕食・親善交流会</li>
        <li>大会2日目の朝食</li>
        <li>競技に使用する馬匹</li>
      </ul>
      <p>参加費用のお振り込みについては、主催者の案内に従ってお手続きください。</p>
      <p>
        参加者の都合によるキャンセルの場合、原則として参加費用の返金はいたしかねます。ただし、主催者の都合による大会中止等の場合は、返金対応を行います。
      </p>

      <h2>04 ― 競技形式・貸与馬方式</h2>
      <p>本大会では、競走馬としての役目を終え、転用調教を経て馬術競技馬として活躍する引退競走馬たちを使用します。</p>
      <p>
        選手は抽選によって騎乗する馬が決まり、同一馬匹に複数の選手が騎乗し、その競技成績を比較する「貸与馬方式」を採用しています。
      </p>
      <p>
        馬の能力差による影響を抑えながら、選手自身の騎乗技術、判断力、対応力、馬の個性を理解する力を競うトーナメント形式の障害飛越競技です。
      </p>
      <h3>各競技の障害高および勝ち上がり方式</h3>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>競技</th>
              <th>障害高</th>
              <th>競技形式</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>1回戦</th>
              <td>60cm以下</td>
              <td>1頭につき2～4名が騎乗し、上位1～2名が進出</td>
            </tr>
            <tr>
              <th>2回戦</th>
              <td>70cm以下</td>
              <td>1頭につき2～3名が騎乗し、最上位者が進出</td>
            </tr>
            <tr>
              <th>3回戦</th>
              <td>80cm以下</td>
              <td>1頭につき2名が騎乗し、上位者が進出</td>
            </tr>
            <tr>
              <th>準決勝戦</th>
              <td>90cm以下</td>
              <td>1頭につき2名が騎乗し、上位者が決勝へ進出</td>
            </tr>
            <tr>
              <th>順位決定戦</th>
              <td>80cm以下</td>
              <td>3位～8位の順位を決定</td>
            </tr>
            <tr>
              <th>決勝戦</th>
              <td>100cm以下</td>
              <td>2名の選手が2頭の馬に騎乗し、総合成績で優勝者を決定</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>騎乗馬および出場順の決定</h3>
      <ul>
        <li>1回戦の騎乗馬および出場順は、開会式後の打ち合わせ会にて抽選で決定します。</li>
        <li>1回戦ではコンビネーション障害を設置しません。</li>
        <li>2回戦の騎乗馬および出場順は、1回戦終了後に改めて抽選を行います。</li>
        <li>3回戦以降の出場順については、その都度、じゃんけん等により決定します。</li>
        <li>決勝戦の2走行目は、1走行目の成績に基づくリバースオーダーとします。</li>
        <li>決勝戦において同減点の場合は、2走行の合計タイムが早い選手を上位とします。</li>
      </ul>
      <p>なお、競技形式の詳細については、大会当日の打ち合わせ会で決定した事項を最優先とします。</p>

      <h2>05 ― 競技規定</h2>
      <p>本大会は、日本馬術連盟競技会規程の最新版を基本とし、本大会独自の競技規定を適用します。</p>
      <h3>順位の決定</h3>
      <p>同減点の場合は、走行タイムの早い選手を上位とします。</p>
      <h3>失権時の減点について</h3>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>内容</th>
              <th>減点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>スタート前の失権</th>
              <td>50点</td>
            </tr>
            <tr>
              <th>走行中の失権</th>
              <td>40点</td>
            </tr>
            <tr>
              <th>ゴール後の失権</th>
              <td>30点</td>
            </tr>
            <tr>
              <th>残余障害</th>
              <td>1障害につき20点</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>ダブル障害については、以下のとおりとします。</p>
      <ul>
        <li>A障害で失権した場合：A・B障害を残余障害とし、減点40点</li>
        <li>B障害で失権した場合：A障害の減点10点とB障害の減点20点を合わせ、減点30点</li>
      </ul>
      <h3>準備運動について</h3>
      <p>準備運動は4分間とし、飛越回数は垂直障害・オクサー障害を合わせて3飛越までとします。</p>
      <p>飛越は、馬が着地した時点で完了したものとします。</p>
      <p>
        障害へのアプローチ後の拒止・逃避については、飛越回数に含めません。ただし、馬の健康とウェルフェアを最優先とし、必ずスチュワードの指示に従ってください。
      </p>
      <p>その他の競技規定については、開会式後の打ち合わせ会で決定した事項を最優先とします。</p>

      <h2>06 ― 表彰</h2>
      <p>本大会では、第1位から第12位までを入賞とします。</p>
      <p>表彰式は全競技終了後の閉会式にて行います。</p>
      <p>入賞者を含め、原則としてすべての参加選手は競技会正装にて閉会式および表彰式にご参加ください。</p>

      <h2>07 ― 大会スケジュール</h2>
      <h3>DAY 01｜令和9年1月30日（土）</h3>
      <p className={styles.dayLead}>開会式・1回戦・親善交流会</p>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>時間</th>
              <th>内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>11:00</th>
              <td>JR東京駅集合（対象者）</td>
            </tr>
            <tr>
              <th>12:45</th>
              <td>競技会場集合</td>
            </tr>
            <tr>
              <th>13:00～</th>
              <td>開会式（競技会正装）</td>
            </tr>
            <tr>
              <th>開会式終了後</th>
              <td>競技打ち合わせ会・1回戦抽選・コースウォーク</td>
            </tr>
            <tr>
              <th>14:30～</th>
              <td>1回戦使用馬匹のテスト走行</td>
            </tr>
            <tr>
              <th>15:00～</th>
              <td>1回戦</td>
            </tr>
            <tr>
              <th>17:15～</th>
              <td>親善交流会・抽選会（夕食）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>全国から集まった同世代の選手たちと交流し、所属する学校や乗馬クラブの枠を越えた仲間づくりの機会とします。</p>

      <h3>DAY 02｜令和9年1月31日（日）</h3>
      <p className={styles.dayLead}>2回戦・準決勝・決勝・表彰式</p>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>時間</th>
              <th>内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>7:00</th>
              <td>会場集合・朝食</td>
            </tr>
            <tr>
              <th>7:45～</th>
              <td>2回戦使用馬匹のテスト走行</td>
            </tr>
            <tr>
              <th>8:00～</th>
              <td>2回戦</td>
            </tr>
            <tr>
              <th>9:00～</th>
              <td>3回戦使用馬匹のテスト走行</td>
            </tr>
            <tr>
              <th>9:15～</th>
              <td>3回戦</td>
            </tr>
            <tr>
              <th>9:45～</th>
              <td>準決勝戦使用馬匹のテスト走行</td>
            </tr>
            <tr>
              <th>9:50～</th>
              <td>準決勝戦</td>
            </tr>
            <tr>
              <th>10:15～</th>
              <td>順位決定戦使用馬匹のテスト走行</td>
            </tr>
            <tr>
              <th>10:20～</th>
              <td>順位決定戦</td>
            </tr>
            <tr>
              <th>10:50～</th>
              <td>決勝戦使用馬匹のテスト走行</td>
            </tr>
            <tr>
              <th>11:00～</th>
              <td>決勝戦</td>
            </tr>
            <tr>
              <th>競技終了後</th>
              <td>表彰式・閉会式</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="note">
        ※上記は現時点での予定です。参加人数、競技の進行状況、馬匹の状態、天候等により変更する場合があります。大会当日の打ち合わせ会にて最終決定いたします。
      </p>

      <h2>08 ― 安全管理と馬のウェルフェア</h2>
      <p>本大会では、参加選手の安全と競技馬の健康・福祉を最優先とします。</p>
      <ol>
        <li>準備運動および競技中は、3点固定式ヘッドギアの着用を義務付けます。</li>
        <li>
          競技中の事故等については、主催者が可能な範囲で応急処置を行います。事故に伴う責任については、法令および大会参加誓約書に基づくものとします。
        </li>
        <li>参加選手は、大会期間中、事故やけがの防止に十分注意してください。</li>
        <li>馬に対する過度な負担や不適切な取り扱いを禁止します。</li>
        <li>馬の健康状態等により、主催者の判断で競技内容や使用馬匹を変更する場合があります。</li>
        <li>参加選手は、馬術競技者としてのモラルとスポーツマンシップを守り、競技役員および大会スタッフの指示に従ってください。</li>
      </ol>
      <p>馬は競技のための道具ではなく、私たちとともに挑戦する大切なパートナーです。</p>
      <p>馬への敬意と感謝の気持ちを持って、本大会にご参加ください。</p>

      <h2>09 ― 撮影・映像配信および肖像権について</h2>
      <p>本大会では、競技の様子や参加選手の活動について、写真撮影、動画撮影、収録、放送およびインターネット配信等を行う場合があります。</p>
      <p>
        これらの活動は、大会の記録や広報に加え、引退競走馬のセカンドキャリアにおける活躍を広く社会に伝え、引退競走馬支援や馬術スポーツの普及、次世代人材の育成に寄与することを目的としています。
      </p>
      <p>撮影した写真・映像等は、大会公式ホームページ、YouTube、SNS、各種広報媒体および一般メディア等で使用する場合があります。</p>
      <p>参加選手および必要に応じてその保護者には、別途定める肖像権使用承諾書への署名・提出をお願いいたします。</p>
      <p>なお、本承諾書に同意いただけない場合は、本大会への出場はできませんので、あらかじめご了承ください。</p>

      <h2>10 ― 誓約書について</h2>
      <p>参加選手は、主催者が別途定める大会参加誓約書の内容を十分に確認し、署名のうえ、指定期日までにご提出ください。</p>
      <p>未成年の参加選手については、保護者の同意および署名を必要とします。</p>

      <h2>11 ― お申し込みから大会参加までの流れ</h2>
      <ol className={styles.steps}>
        <li>
          <strong>STEP 01　仮エントリー</strong>
          下記のお申し込みフォームより、必要事項および過去の競技実績等をご入力ください。
        </li>
        <li>
          <strong>STEP 02　参加資格・競技実績の審査</strong>
          お申し込み内容に基づき、実行委員会にて参加資格および競技実績等の確認・審査を行います。
        </li>
        <li>
          <strong>STEP 03　出場決定のご連絡</strong>
          出場が認められた方には、メールまたはお電話にて大会参加に関する詳細をご案内いたします。
        </li>
        <li>
          <strong>STEP 04　参加費用のお振り込み・必要書類の提出</strong>
          指定された方法にて参加費用のお振り込み、誓約書および肖像権使用承諾書等のお手続きをお願いいたします。
        </li>
        <li>
          <strong>STEP 05　大会当日</strong>
          全国から集まる仲間たち、そして引退競走馬たちとともに、新たな挑戦をスタートします。
        </li>
      </ol>
      <p className="note">
        ※仮エントリーの時点では、出場は確定しておりません。また、審査・選考の詳細についてはお答えいたしかねますので、ご了承ください。
      </p>

      <div className={styles.cta} id="entry-form">
        <h2>ENTRY NOW ― 全国の仲間たちと、新たな挑戦へ。</h2>
        <p>これまで積み重ねてきた努力を、全国の舞台で発揮してみませんか。</p>
        <p>普段とは異なる馬に騎乗する経験、全国の仲間たちとの出会い、そして引退競走馬とともに挑戦する2日間。</p>
        <p>この大会での経験が、皆様の馬術人生における新たな可能性につながることを願っています。</p>
        <p>
          <strong>参加費用：15,000円（税込）</strong>
          <br />
          宿泊・夕食・朝食付き
        </p>
        <p>
          <strong>申込締切：令和9年1月20日（水）20時まで</strong>
        </p>
        <p className="note">※参加希望者多数の場合は、定員に達し次第、受付を終了する場合があります。お早めにお申し込みください。</p>
        <p>
          <strong>【大会参加・仮エントリーはこちら】</strong>
        </p>
      </div>

      <MailForm
        formId="boshu"
        thanksPath={forms.boshu.thanksPath}
        joins={[
          {
            name: "ご本人氏名",
            template: "ご本人氏名（姓）+ +ご本人氏名（名）+（+ご本人氏名（セイ）+ +ご本人氏名（メイ）+）",
          },
          { name: "ご住所1", template: "〒+郵便番号1+\\n+都道府県1+市区町村1+丁目番地1" },
          {
            name: "保護者氏名",
            template: "保護者氏名（姓）+ +保護者氏名（名）+（+保護者氏名（セイ）+ +保護者氏名（メイ）+）",
          },
          { name: "ご住所2", template: "〒+郵便番号2+\\n+都道府県2+市区町村2+丁目番地2" },
        ]}
      >
        <h3 className={f.section}>〜　基　本　情　報　〜</h3>
        <dl className="mailform">
          <Row label="ご本人氏名" must>
            姓{" "}
            <KanaSourceInput
              name="ご本人氏名（姓）"
              kana="ご本人氏名（セイ）"
              className={f.short}
              required
              autoComplete="family-name"
            />{" "}
            名{" "}
            <KanaSourceInput
              name="ご本人氏名（名）"
              kana="ご本人氏名（メイ）"
              className={f.short}
              required
              autoComplete="given-name"
            />
          </Row>
          <Row label="フリガナ" must>
            <KanaInput name="ご本人氏名（セイ）" className={f.short} aria-label="セイ" />{" "}
            <KanaInput name="ご本人氏名（メイ）" className={f.short} aria-label="メイ" />
          </Row>
          <Row label="生年月日" must>
            平成 <input type="text" name="生年月日／年" className={f.tiny} required inputMode="numeric" /> 年{" "}
            <input type="text" name="生年月日／月" className={f.tiny} required inputMode="numeric" /> 月{" "}
            <input type="text" name="生年月日／日" className={f.tiny} required inputMode="numeric" /> 日
            <Hint>例）平成11年5月12日</Hint>
          </Row>
          <Row label="郵便番号" must>
            <ZipInput name="郵便番号1" pref="都道府県1" city="市区町村1" className={f.short} required />　{zipLink}
          </Row>
          <Row label="ご住所" must>
            <ol>
              <li>
                <span>都道府県</span>
                <PrefectureSelect name="都道府県1" />
              </li>
              <li>
                <span>市区町村</span> <input type="text" name="市区町村1" required />
              </li>
              <li>
                <span>丁目番地</span> <input type="text" name="丁目番地1" required />
              </li>
            </ol>
          </Row>
          <Row label="ご自宅電話" must>
            <input type="text" name="ご自宅電話（本人）" className={f.wide} required inputMode="tel" />
            <Hint>例）043-445-3222</Hint>
          </Row>
          <Row label="本人携帯電話" must>
            <input type="text" name="本人携帯電話" className={f.wide} required inputMode="tel" />
            <Hint>例）080-1234-5678</Hint>
          </Row>
          <Row label="メールアドレス" must>
            <input type="email" name="email" className={f.wide} required autoComplete="email" />
          </Row>
          <Row label="中学校・高校名" must>
            所属している中学校・高校名を教えてください
            <br />
            <input type="text" name="所属している中学校・高校名" className={f.wide} required />
          </Row>
          <Row label="学年を教えてください" must>
            <Radios
              name="学年"
              required
              options={[
                { id: "gakunen0", value: "中学２年生", label: "中学２年生（保護者同伴必須）" },
                { id: "gakunen1", value: "中学３年生", label: "中学３年生（保護者同伴必須）" },
                { id: "gakunen2", value: "高校１年生" },
                { id: "gakunen3", value: "高校２年生" },
                { id: "gakunen4", value: "高校３年生" },
              ]}
            />
          </Row>
          <Row label="乗馬歴" must>
            <Radios
              name="乗馬歴"
              required
              options={[
                { id: "jobareki1", value: "１年未満" },
                { id: "jobareki2", value: "１～３年" },
                { id: "jobareki3", value: "４年～６年" },
                { id: "jobareki4", value: "７年以上" },
              ]}
            />
          </Row>
          <Row label="騎乗数" must>
            <Radios
              name="騎乗数"
              required
              options={[
                { id: "kijosu1", value: "～100回以内" },
                { id: "kijosu2", value: "～200回以内" },
                { id: "kijosu3", value: "～300回以内" },
                { id: "kijosu4", value: "301回以上" },
              ]}
            />
          </Row>
          <Row label="所属乗馬クラブ名" must>
            <input type="text" name="所属乗馬クラブ名" className={f.wide} required />
          </Row>
          <Row label="今回の参加にあたり、所属の乗馬クラブの方に対して、" must>
            <Radios
              name="所属の乗馬クラブの方に対して"
              required
              stack
              options={[
                { id: "sanka1", value: "相談して承認をもらった" },
                { id: "sanka2", value: "相談はしたが特に承認を得ている訳ではない" },
                { id: "sanka3", value: "特に相談していない" },
                { id: "sanka4", value: "その他" },
              ]}
            />
            <input type="text" name="（その他）" className={f.wide} aria-label="その他の内容" />
          </Row>
          <Row label="馬術競技会出場歴" must>
            <Radios
              name="馬術競技会出場歴"
              required
              options={[
                { id: "shutsujo1", value: "なし" },
                { id: "shutsujo2", value: "あり" },
              ]}
            />
            <Hint>ありの場合、競技会名や実績を教えてください。</Hint>
            <textarea name="競技会名や実績" rows={5} cols={50} />
          </Row>
        </dl>

        <h3 className={f.section}>〜　保　護　者　情　報　〜</h3>
        <dl className="mailform">
          <Row label="保護者氏名" must>
            姓{" "}
            <KanaSourceInput name="保護者氏名（姓）" kana="保護者氏名（セイ）" className={f.short} required /> 名{" "}
            <KanaSourceInput name="保護者氏名（名）" kana="保護者氏名（メイ）" className={f.short} required />
          </Row>
          <Row label="フリガナ" must>
            <KanaInput name="保護者氏名（セイ）" className={f.short} aria-label="セイ" />{" "}
            <KanaInput name="保護者氏名（メイ）" className={f.short} aria-label="メイ" />
          </Row>
          <Row label="本人との続柄" must>
            <input type="text" name="本人との続柄" className={f.short} required placeholder="ご記入ください" />
          </Row>
          <Row label="郵便番号" must>
            <ZipInput name="郵便番号2" pref="都道府県2" city="市区町村2" className={f.short} required />　{zipLink}
          </Row>
          <Row label="ご住所" must>
            <ol>
              <li>
                <span>都道府県</span>
                <PrefectureSelect name="都道府県2" />
              </li>
              <li>
                <span>市区町村</span> <input type="text" name="市区町村2" required />
              </li>
              <li>
                <span>丁目番地</span> <input type="text" name="丁目番地2" required />
              </li>
            </ol>
          </Row>
          <Row label="ご自宅電話" must>
            <input type="text" name="ご自宅電話（保護者）" className={f.wide} required inputMode="tel" />
            <Hint>例）043-445-3222</Hint>
          </Row>
          <Row label="保護者携帯電話" must>
            <input type="text" name="保護者携帯電話" className={f.wide} required inputMode="tel" />
            <Hint>例）080-1234-5678</Hint>
          </Row>
        </dl>

        <h3 className={f.section}>〜　質　問　内　容　〜</h3>
        <dl className="mailform">
          <Row label="１、" must>
            今回、何名で参加予定ですか？
            <br />
            <Radios
              name="１、今回、何名で参加予定ですか？"
              required
              options={[
                { id: "ninzu1", value: "本人のみ" },
                { id: "ninzu2", value: "本人＋１名" },
                { id: "ninzu3", value: "本人＋２名" },
                { id: "ninzu4", value: "本人＋３名" },
                { id: "ninzu5", value: "その他" },
              ]}
            />
          </Row>
          <Row label="２、">
            上記１で本人＋１名以上を選択された方は、誰といらっしゃいますか？
            <br />
            <span className="note">※具体的にお名前（続柄）までご記入願います。</span>
            <textarea name="２、上記１で本人＋１名以上を選択された方は、誰といらっしゃいますか？" rows={5} cols={60} />
          </Row>
          <Row label="３、" must>
            ご本人は乗馬ライセンス（全乗振、日馬連等）取得していましたら、ご記入ください。
            <br />
            <span className="note">※取得されていない場合は、“なし”とご記入ください。</span>
            <textarea
              name="３、ご本人は乗馬ライセンス（全乗振、日馬連等）取得していましたら、ご記入ください。"
              rows={5}
              cols={60}
              required
            />
          </Row>
          <Row label="４、" must>
            今回、ＪＲ東京駅の送迎をご利用になられる人数を教えてください。
            <br />
            <Radios
              name="４、今回、ＪＲ東京駅の送迎をご利用になられる人数を教えてください。"
              required
              options={[
                { id: "sougei1", value: "利用しない" },
                { id: "sougei2", value: "１名" },
                { id: "sougei3", value: "２名" },
                { id: "sougei4", value: "３名" },
                { id: "sougei5", value: "４名" },
                { id: "sougei6", value: "５名" },
                { id: "sougei7", value: "６名" },
                { id: "sougei8", value: "７名" },
                { id: "sougei9", value: "それ以上" },
              ]}
            />
          </Row>
        </dl>
        <p className={f.notice}>
          ご記入ありがとうございました。
          <br />
          これをもとに、選考させて頂きます。 選考結果は、お電話にてご連絡させて頂きます。
        </p>
      </MailForm>

      <p className={styles.closing}>
        馬の未来をつなぐ。
        <br />
        若者の未来を育てる。
        <br />
        FOR HORSES. FOR THE NEXT GENERATION
        <br />
        第22回 RETOUCH FUTURE CUP
        <br />
        全国中学生・高校生馬術選手権大会
        <br />
        実行委員会 会長　野口 佳槻
      </p>
    </article>
  );
}
