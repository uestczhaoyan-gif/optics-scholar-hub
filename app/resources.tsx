import { External } from '@/components/external-link';
import config from '@/data/site.json';
import rawJournals from '@/data/journals.json';
import rawConferences from '@/data/conferences.json';
import conferenceSeries from '@/data/conference-series.json';
import { hasIndex, type Journal, type Conference } from '@/lib/catalog';
export function Guide() {
  return (
    <section className="resource-page">
      <span className="section-kicker">START HERE</span>
      <h2>光学研究生的第一份投稿指南</h2>
      <p>先确认研究和读者是否匹配，再看分区、时间与发表形式。</p>
      <details className="site-help" open>
        <summary>如何使用本站找到合适的期刊与会议</summary>
        <ol>
          <li>
            期刊支持名称、缩写、部分中文别名、ISSN
            和研究方向搜索；可按名称或条目核验日期排序。搜索作用于整个目录，不只当前页。
          </li>
          <li>
            手机点击“展开筛选”设置条件；结果上方显示当前条件，点击标签即可单独取消。JCR
            与中科院分别支持 1–4 区；无匹配记录表示本站未核实该版本。
          </li>
          <li>
            在期刊卡片点击“加入对比”，最多选择 3
            本，跨页选择后点击“查看对比”。对比保留每条分区的年份与学科，费用和审稿周期以本刊官方信息为准。
          </li>
          <li>
            会议可快捷查看未结束、有投稿日期或历史届次。未结束不代表仍可投稿；录用确认、注册和终稿不等于新投稿。日历导出包含全部筛选结果，不受分页限制。
          </li>
          <li>
            关注列表保存在当前浏览器，分享筛选不包含个人关注；对比选择仅本次浏览有效。
          </li>
          <li>
            发现错误可点击条目底部“反馈此条信息”，在 GitHub 核对预填的名称、ID
            和来源后补充修改依据并自行提交；打开链接不会自动发送。
          </li>
        </ol>
      </details>
      <div className="guide-grid">
        {[
          [
            '01',
            '期刊与会议，各自解决什么问题？',
            '期刊一般接收完整研究，通过编辑初筛、同行评审、返修、录用与出版。会议强调在指定时间交流，可接收短论文或摘要，并要求现场口头或海报报告。光学会议的发表形式差异很大，摘要录用不自动等于 SCI / EI 论文。',
          ],
          [
            '02',
            '先选研究社区，再看分区',
            '读期刊 Aims & Scope 和最近两年同主题论文；会议则看本届 topic categories。JCR 按学科的影响因子排名形成 Q1–Q4，中科院采用独立体系。两者不能互相换算；学校认可的大类、小类、版本年需要分别确认。',
          ],
          [
            '03',
            '期刊没有统一的年度 DDL',
            '常规来稿通常全年受理，专刊、专题和邀稿另有截止日。初次编辑决定可能是不送外审的拒稿，不能视作完整审稿时间。经历几轮返修、录用到上线以及数据库检索的时间都不相同，不要按别人的经历保证毕业节点。',
          ],
          [
            '04',
            '会议至少有四类时间',
            '分别记录摘要 / 论文提交、录用通知、作者注册及终稿、会议报告。PDP（postdeadline paper）面向新近重要成果，通常要求更强的时效性。不要把早鸟注册、展览时间、普通论文和 PDP 的日期混在一起。',
          ],
          [
            '05',
            '模板与投稿系统逐届检查',
            '核对页数是否包含参考文献、摘要词数、单栏 / 双栏、语言、匿名要求、补充文件、版权声明。通过官网进入投稿系统，上传后检查 PDF 和提交回执。IEEE PDF eXpress 通常用于文件认证，不能替代真正的论文提交系统。',
          ],
          [
            '06',
            '注册、报告与最终收录',
            '有的会议要求至少一位作者以指定费率注册并报告，学生价未必能覆盖论文出版。录用后检查 no-show 政策、终稿与版权手续。官网说“提交数据库检索”是计划，实际检索需在数据库核实。',
          ],
          [
            '07',
            '费用与开放获取（OA）',
            '区分投稿费、版面费、超页费、开放获取 APC 与会议注册费。OA 不是分区，也不意味着无需同行评审；有些期刊可在订阅和 OA 模式间选择。费用及机构协议会变化，按官网与学校图书馆当期政策核算。',
          ],
          [
            '08',
            '预印本、会议扩展和重复投稿',
            '不同期刊与会议对 arXiv 等预印本政策不同，不能套用计算机领域习惯。例如本次核实的 OFC 指南限制已经提交预印本的稿件。会议论文扩展为期刊稿须披露前作、引用并满足实质新增要求；不能承诺统一“新增百分比”。',
          ],
        ].map(([n, h, p]) => (
          <article className="guide-card" key={n}>
            <span>{n}</span>
            <h3>{h}</h3>
            <p>{p}</p>
          </article>
        ))}
      </div>
      <div className="guide-sources">
        <h3>实际投稿前，读这几类原文</h3>
        <External href="https://www.ofcconference.org/submit-a-paper/submission-guidelines/">
          OFC 投稿及预印本规则
        </External>
        <External href="https://cleoconference.org/2027-paper-preparation-and-requirements/">
          CLEO 2027 格式要求
        </External>
        <External href="https://www.acpconf.com/news/paper-submission">
          ACP 2026 双盲与出版条件
        </External>
        <External href="https://meeting.cncos.org.cn/cosconf2026/index.htm">
          中国光学学会：报告与期刊录用的区别
        </External>
        <External href="https://opg.optica.org/content/author/portal/">
          Optica 作者资源中心
        </External>
        <External href="https://www.fenqubiao.com/">
          中科院分区官方查询
        </External>
      </div>
    </section>
  );
}
export function DataNotes() {
  const journals = rawJournals as Journal[];
  const conferences = rawConferences as Conference[];
  const metrics = [
    ['已收录期刊', journals.length, '按期刊去重，候选清单不计入'],
    [
      'SCI / SCIE 有依据',
      journals.filter((j) => hasIndex(j, 'SCIE')).length,
      '包含出版社声明；不是全部经过数据库直查',
    ],
    [
      'EI 有依据',
      journals.filter((j) => hasIndex(j, 'EI_COMPENDEX')).length,
      '包含出版社声明；不保证单篇已检索',
    ],
    [
      'SCI / EI 均有依据',
      journals.filter((j) => hasIndex(j, 'SCIE') && hasIndex(j, 'EI_COMPENDEX'))
        .length,
      '两种索引分别存在当前收录证据',
    ],
    [
      '索引存在待核验项',
      journals.filter((j) =>
        j.indexes.some(
          (i) =>
            ['SCIE', 'EI_COMPENDEX'].includes(i.database) &&
            i.status === 'unverified',
        ),
      ).length,
      '待核验不等于未收录',
    ],
    [
      '已有数据库直查证据的期刊',
      journals.filter((j) =>
        j.indexes.some(
          (i) => i.status === 'confirmed' && i.evidence === 'database',
        ),
      ).length,
      '至少一种索引标记为数据库核实',
    ],
    [
      '分区尚待补全',
      journals.filter((j) => !j.rankings.length).length,
      '按 EI 条件收录，未推测 JCR / 中科院分区',
    ],
    [
      '已收录会议届次',
      conferences.length,
      '不同年份分开记录，母大会专题不重复计数',
    ],
    [
      '持续跟踪的会议系列',
      conferenceSeries.length,
      '系列与届次分开，保留历史并跟进后续公告',
    ],
    [
      '截止存在未知项的会议',
      conferences.filter((c) => c.deadlines.some((d) => !d.at && !d.date))
        .length,
      '可能是投稿、注册或终稿日期未知',
    ],
  ];
  return (
    <section className="resource-page">
      <span className="section-kicker">OPEN & TRACEABLE</span>
      <h2>每个日期，都应该有出处。</h2>
      <p>
        以下统计直接来自当前目录。各项可能重叠，不能相加；有来源依据与完成数据库核实分别统计。
      </p>
      <div className="coverage-table">
        <table>
          <caption>当前数据覆盖与审核进度</caption>
          <thead>
            <tr>
              <th scope="col">项目</th>
              <th scope="col">数量</th>
              <th scope="col">说明</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map(([label, count, note]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{count}</td>
                <td>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="guide-grid">
        <article className="guide-card">
          <h3>收录范围</h3>
          <p>
            期刊包含 JCR / 中科院 1/2 区精选和 EI 工程补充，同刊不重复。EI
            补充可以暂无分区。会议按领域相关性收录，不借用 CCF
            等级评价光学会议。本目录持续扩充，并不覆盖全部期刊或会议。
          </p>
        </article>
        <article className="guide-card">
          <h3>分区不是同一回事</h3>
          <p>
            JCR 版本年与影响因子指标年分别保存。中科院同时记录大类、小类；2025
            升级版与任何 2026
            新版本不能仅凭年份视为等价。当前第三方参考须经学校机构入口复核，未核实的版本不补值。
          </p>
        </article>
        <article className="guide-card">
          <h3>证据分级</h3>
          <p>
            “官方披露”指主办方、出版社或所属机构直接发布；“排名推算”指使用官方
            JCR
            排名与期刊总数推算四分位；“第三方参考”保留公开来源但尚未用机构账户核验。期刊分区条目与投稿指南有各自来源。SCI/SCIE
            与 EI
            独立核验；索引标签区分出版社声明和数据库核实，注明各自核验日期。待核验不等于未收录。
          </p>
        </article>
        <article className="guide-card">
          <h3>更新如何发生</h3>
          <p>
            “系列与往届”保留同系列历史记录和已核实的未来届次，可单独关注系列。最新已收录届次结束后，系列继续进入后续公告核验队列，每30天复查；新届次通过审核发布后进入同一系列。尚未公告的年份、地点和截止不推算。
          </p>
          <p>
            每天约北京时间 09:23
            检查来源可达性与内容变化（调度可能延迟），生成报告；维护者人工复核后提交发布。网页不会自动把抓取结果认定为新
            DDL；维护者审阅官网、更新 JSON 并通过仓库校验后发布。超过 30
            天未核实的条目会提示复核。
          </p>
        </article>
        <article className="guide-card">
          <h3>日期与时区</h3>
          <p>
            打开或刷新页面时，倒计时按设备当前时间计算，页面打开时每分钟更新。
            只有明确给出时刻和时区的事件显示精确倒计时。只有日期或时区不明时，展示“约
            N
            天”并在日期附近提示核实。过去截止会保留，便于了解上一轮与本届流程，不推算明年的时间。
          </p>
        </article>
        <article className="guide-card">
          <h3>版本检查与 AI 核查</h3>
          <p>
            “检查已发布版本”比较本站发布的数据版本，有新版时可加载，保留当前期刊/会议筛选与本地关注；“只看关注”等临时界面状态会重置。
            “AI 核查官方信息”供维护者登录 GitHub 后运行，使用 DeepSeek
            读取公开来源并逐字段比较，生成原文依据、修改建议及无法确认的项目。需先配置
            API 密钥，会消耗模型用量。报告不会自动改动网站；审核并发布后才生效。
            PDF、图片、受限页面及缺少版本依据的信息仍需补查，整条完整核验日期不会因局部检查自动刷新。
          </p>
          <h3>参与共建</h3>
          <p>
            通过 GitHub Issue 提供名称、年份、官方通知链接和变动内容；或编辑
            data 下的 JSON 提交
            PR。请提供可公开核实的来源，不提交账号、支付信息、受限分区表或第三方全文。
          </p>
        </article>
      </div>
      <div className="guide-sources">
        <External href="https://github.com/ccfddl/ccf-deadlines">
          参考项目：CCF-Deadlines
        </External>
        <External href={`${config.repository}/blob/main/docs/ROADMAP.md`}>
          后续建设规划
        </External>
        <External
          href={`${config.repository}/blob/main/docs/VERIFICATION_LOG.md`}
        >
          近期官方复核记录
        </External>
        <External href={`${config.repository}/blob/main/docs/MAINTENANCE.md`}>
          维护与纠错说明
        </External>
        <External href="https://jcr.clarivate.com/">JCR 官方查询</External>
        <External href="https://www.fenqubiao.com/">中科院官方查询</External>
      </div>
    </section>
  );
}
