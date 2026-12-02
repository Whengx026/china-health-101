/**
 * 话术卡生成器
 * 用途：批量产出 src/content/cards/ 下的 Markdown 内容源。
 * 生成后可直接编辑卡片文件；需要批量加语种时改此处重新运行。
 *
 * 运行：pnpm generate:cards
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { descriptions } from './descriptions.i18n.mjs';

const OUT_DIR = new URL('../src/content/cards/', import.meta.url).pathname;
const VERIFIED = '2026-11-26';

const P = (lang, flag, label, text) => ({ lang, flag, label, text });
const zh = (text) => P('zh', '🇨🇳', '中文', text);
const en = (text) => P('en', '🇬🇧', 'English', text);
const ja = (text) => P('ja', '🇯🇵', '日本語', text);
const ko = (text) => P('ko', '🇰🇷', '한국어', text);

const cards = [
  // ========== 急诊 EMERGENCY (8) ==========
  {
    card_id: 'ER-001', title: '我要看急诊', category: 'emergency', tier: 'green',
    scenario: '突发不适或受伤，需要立即就诊',
    phrases: [zh('我要看急诊，请帮我。'), en('I need emergency care, please help me.'), ja('救急で診てもらいたいです。手伝ってください。')],
    pronunciation: 'wǒ yào kàn jízhěn, qǐng bāng wǒ.',
    usage: '把屏幕转向分诊台或前台医护人员。',
  },
  {
    card_id: 'ER-002', title: '请叫救护车', category: 'emergency', tier: 'green',
    scenario: '需要紧急转运到医院',
    phrases: [zh('请叫救护车。这里地址是……'), en('Please call an ambulance. The address is …'), ja('救急車を呼んでください。住所は……です。')],
    pronunciation: 'qǐng jiào jiùhùchē. zhèlǐ dìzhǐ shì……',
    usage: '同时指向手机地图上的当前位置。',
  },
  {
    card_id: 'ER-003', title: '胸痛/呼吸困难', category: 'emergency', tier: 'yellow',
    scenario: '胸痛或喘不上气时，请立即寻求医疗帮助',
    phrases: [zh('我胸痛 / 喘不上气。'), en('I have chest pain / trouble breathing.'), ja('胸が痛い / 息が苦しいです。')],
    pronunciation: 'wǒ xiōng tòng / chuǎn bù shàng qì.',
    usage: '把屏幕转向医护人员；此卡仅说明症状，不构成诊断。',
    review_note: '统一表述为「立即寻求医疗帮助」，可以吗？',
  },
  {
    card_id: 'ER-004', title: '药物过敏', category: 'emergency', tier: 'yellow',
    scenario: '有药物过敏史，让医护知道你对什么药过敏',
    phrases: [zh('我对某些药过敏（请看我的过敏清单）。'), en('I have a drug allergy (see my allergy list).'), ja('薬アレルギーがあります（アレルギーのある薬のリストを見せてください）。')],
    pronunciation: 'wǒ duì mǒu xiē yào guòmǐn.',
    usage: '把屏幕转向医护人员，并出示具体过敏药名或清单；不要只出示这张卡。',
    review_note: '不写具体药名，只让用户出示过敏清单，可以吗？',
  },
  {
    card_id: 'ER-005', title: '我正在服药', category: 'emergency', tier: 'yellow',
    scenario: '让医生知道你正在服用的其他药物',
    phrases: [zh('我现在正在吃这些药（出示药盒）。'), en('I am currently taking these medications (showing the box).'), ja('現在これらの薬を服用しています（箱を見せる）。')],
    pronunciation: 'wǒ xiànzài zhèngzài chī zhèxiē yào.',
    usage: '同时出示药盒或用药清单；请医生确认是否可以继续使用。',
    review_note: '仅表达「正在服药」，不含剂量或调整建议，可以吗？',
  },
  {
    card_id: 'ER-006', title: '这里疼', category: 'emergency', tier: 'green',
    scenario: '指出疼痛或不适的具体位置',
    phrases: [zh('这里疼（指部位）。'), en('It hurts here (pointing).'), ja('ここが痛いです（指で示す）。')],
    pronunciation: 'zhèlǐ téng.',
    usage: '指着疼痛部位给医护看。',
  },
  {
    card_id: 'ER-007', title: '流血不止', category: 'emergency', tier: 'yellow',
    scenario: '伤口出血无法止住',
    phrases: [zh('我在流血，止不住。'), en('I am bleeding and cannot stop it.'), ja('出血が止まりません。')],
    pronunciation: 'wǒ zài liúxuè, zhǐ bù zhù.',
    usage: '把屏幕转向医护人员；同时按住伤口。',
    review_note: '保留「按住伤口」作为通用急救提示，可以吗？',
  },
  {
    card_id: 'ER-008', title: '我需要陪同', category: 'emergency', tier: 'green',
    scenario: '身体不适，希望有人帮忙办理手续',
    phrases: [zh('我身体不舒服，能请人帮我办手续吗？'), en('I feel unwell. Could someone help me with the paperwork?'), ja('具合が悪いので、手続きを手伝ってもらえますか？')],
    pronunciation: 'wǒ shēntǐ bù shūfu, néng qǐng rén bāng wǒ bàn shǒuxù ma?',
    usage: '把屏幕转向工作人员，请求协助。',
  },

  // ========== 挂号 REGISTRATION (6) ==========
  {
    card_id: 'RG-001', title: '我要挂号', category: 'registration', tier: 'green',
    scenario: '到达医院，需要挂号就诊',
    phrases: [zh('我要挂号。'), en('I would like to register for an appointment.'), ja('受診の登録をしたいです。')],
    pronunciation: 'wǒ yào guàhào.',
    usage: '把屏幕转向挂号窗口或自助机旁的工作人员。',
  },
  {
    card_id: 'RG-002', title: '用护照实名', category: 'registration', tier: 'green',
    scenario: '挂号需要实名认证，确认护照是否可用',
    phrases: [zh('这是我的护照，可以用它挂号吗？'), en('Here is my passport. Can I register with it?'), ja('これがパスポートです。これで登録できますか？')],
    pronunciation: 'zhè shì wǒ de hùzhào, kěyǐ yòng tā guàhào ma?',
    usage: '同时递上护照。',
  },
  {
    card_id: 'RG-003', title: '不知道挂什么科', category: 'registration', tier: 'green',
    scenario: '不确定应该看哪个科室',
    phrases: [zh('我哪里不舒服，应该挂哪个科？'), en('I have discomfort here. Which department should I register for?'), ja('ここが具合が悪いのですが、どの科を受診すればいいですか？')],
    pronunciation: 'wǒ nǎlǐ bù shūfu, yīnggāi guà nǎge kē?',
    usage: '同时指出不舒服的部位；请分诊台推荐科室。',
  },
  {
    card_id: 'RG-004', title: '可以预约吗', category: 'registration', tier: 'green',
    scenario: '希望预约之后的就诊时间',
    phrases: [zh('可以预约明天的号吗？'), en('Can I book an appointment for tomorrow?'), ja('明日の予約はできますか？')],
    pronunciation: 'kěyǐ yùyuē míngtiān de hào ma?',
    usage: '如需要指定科室，可加上科室名称。',
  },
  {
    card_id: 'RG-005', title: '有翻译服务吗', category: 'registration', tier: 'green',
    scenario: '询问医院是否提供翻译或英文服务',
    phrases: [zh('请问有翻译服务吗？或者会说英语的医生？'), en('Do you provide interpretation services? Is there a doctor who speaks English?'), ja('通訳サービスはありますか？英語を話せる医師はいますか？')],
    pronunciation: 'qǐngwèn yǒu fānyì fúwù ma? huòzhě huì shuō yīngyǔ de yīshēng?',
    usage: '把屏幕转向工作人员。',
  },
  {
    card_id: 'RG-006', title: '取消或改约', category: 'registration', tier: 'green',
    scenario: '需要取消或修改已预约的号',
    phrases: [zh('我想取消 / 改约。这是我的预约信息。'), en('I would like to cancel / reschedule my appointment. Here are my booking details.'), ja('予約をキャンセル / 変更したいです。これが予約情報です。')],
    pronunciation: 'wǒ xiǎng qǔxiāo / gǎi yuē. zhè shì wǒ de yùyuē xìnxī.',
    usage: '同时出示预约短信或确认码。',
  },

  // ========== 支付 PAYMENT (5) ==========
  {
    card_id: 'PM-001', title: '怎么付款', category: 'payment', tier: 'green',
    scenario: '询问缴费方式与地点',
    phrases: [zh('请问在哪里付款？可以怎么付？'), en('Where do I pay, and what payment methods are accepted?'), ja('どこで支払いますか？支払い方法は何がありますか？')],
    pronunciation: 'qǐngwèn zài nǎlǐ fùkuǎn? kěyǐ zěnme fù?',
    usage: '把屏幕转向收费窗口或工作人员。',
  },
  {
    card_id: 'PM-002', title: '国际信用卡', category: 'payment', tier: 'green',
    scenario: '确认是否可以用 Visa / Mastercard 等国际卡',
    phrases: [zh('可以刷国际信用卡吗？（Visa / Mastercard）'), en('Can I pay with an international credit card (Visa / Mastercard)?'), ja('国際クレジットカードは使えますか？（Visa / Mastercard）')],
    pronunciation: 'kěyǐ shuā guójì xìnyòngkǎ ma?',
    usage: '同时出示卡片；部分医院仅支持现金或移动支付。',
  },
  {
    card_id: 'PM-003', title: '我有商业保险', category: 'payment', tier: 'green',
    scenario: '使用商业医疗保险直付或理赔',
    phrases: [zh('我有商业医疗保险，可以直接结算吗？'), en('I have private health insurance. Can you bill them directly?'), ja('民間医療保険があります。直接精算できますか？')],
    pronunciation: 'wǒ yǒu shāngyè yīliáo bǎoxiǎn, kěyǐ zhíjiē jiésuàn ma?',
    usage: '同时出示保险卡；直付通常仅限指定医院与保险公司。',
  },
  {
    card_id: 'PM-004', title: '我需要报销材料', category: 'payment', tier: 'green',
    scenario: '需要先自费，事后向保险公司报销',
    phrases: [zh('我需要报销用的发票和材料，请问在哪里开？'), en('I need an invoice and documents for insurance reimbursement. Where can I get them?'), ja('保険の払い戻しに必要な領収書と書類はどこで貰えますか？')],
    pronunciation: 'wǒ xūyào bàoxiāo yòng de fāpiào hé cáiliào, qǐngwèn zài nǎlǐ kāi?',
    usage: '把屏幕转向收费处；建议同时索要病历与费用明细。',
  },
  {
    card_id: 'PM-005', title: '费用是多少', category: 'payment', tier: 'green',
    scenario: '询问检查或治疗的费用',
    phrases: [zh('请问费用大概是多少？'), en('Approximately how much will this cost?'), ja('費用はだいたいいくらですか？')],
    pronunciation: 'qǐngwèn fèiyòng dàgài shì duōshao?',
    usage: '把屏幕转向工作人员；用于确认是否需要现金准备。',
  },

  // ========== 取药 PHARMACY (5) ==========
  {
    card_id: 'PH-001', title: '在哪里取药', category: 'pharmacy', tier: 'green',
    scenario: '看完医生后找药房取药',
    phrases: [zh('请问在哪里取药？'), en('Where is the pharmacy to collect my medicine?'), ja('薬はどこで受け取れますか？')],
    pronunciation: 'qǐngwèn zài nǎlǐ qǔyào?',
    usage: '把屏幕转向导诊或药房工作人员。',
  },
  {
    card_id: 'PH-002', title: '这个药怎么吃', category: 'pharmacy', tier: 'yellow',
    scenario: '不清楚药品的服用方法',
    phrases: [zh('这个药怎么吃？一天几次？饭前还是饭后？'), en('How should I take this medicine? How many times a day? Before or after meals?'), ja('この薬はどう飲みますか？1日何回？食前それとも食後？')],
    pronunciation: 'zhège yào zěnme chī? yītiān jǐ cì? fànqián háishì fànhòu?',
    usage: '把屏幕转向药师；请务必遵医嘱，此卡仅帮助提问。',
    review_note: '只向药师提问，不含剂量或用法，可以吗？',
  },
  {
    card_id: 'PH-003', title: '我有过敏史', category: 'pharmacy', tier: 'yellow',
    scenario: '取药时提醒药师注意过敏史',
    phrases: [zh('我有过敏史，请核对一下这个药。'), en('I have allergies. Please double-check this medicine for me.'), ja('アレルギーがあります。この薬を確認してください。')],
    pronunciation: 'wǒ yǒu guòmǐn shǐ, qǐng héduì yíxià zhège yào.',
    usage: '把屏幕转向药师，并说明具体过敏物质。',
    review_note: '只提醒药师核对，具体过敏物质由用户另写，可以吗？',
  },
  {
    card_id: 'PH-004', title: '要英文药名', category: 'pharmacy', tier: 'green',
    scenario: '需要药品的英文名称，方便回国后购买或咨询',
    phrases: [zh('请告诉我这个药的英文名称。'), en('Please tell me the English name of this medicine.'), ja('この薬の英語名を教えてください。')],
    pronunciation: 'qǐng gàosu wǒ zhège yào de yīngwén míngchēng.',
    usage: '把屏幕转向药师；建议同时拍下药盒。',
  },
  {
    card_id: 'PH-005', title: '需要处方吗', category: 'pharmacy', tier: 'green',
    scenario: '询问购买药品是否需要处方',
    phrases: [zh('买这个药需要处方吗？'), en('Do I need a prescription to buy this medicine?'), ja('この薬を買うのに処方箋は必要ですか？')],
    pronunciation: 'mǎi zhège yào xūyào chǔfāng ma?',
    usage: '把屏幕转向药师。',
  },

  // ========== 问诊 CONSULTATION (6) ==========
  {
    card_id: 'CN-001', title: '我需要翻译', category: 'consultation', tier: 'green',
    scenario: '语言不通，需要翻译协助',
    phrases: [zh('我需要翻译，请问可以帮忙吗？'), en('I need an interpreter. Could you help me, please?'), ja('通訳が必要です。手伝っていただけますか？')],
    pronunciation: 'wǒ xūyào fānyì, qǐngwèn kěyǐ bāngmáng ma?',
    usage: '把屏幕转向医生或工作人员。',
  },
  {
    card_id: 'CN-002', title: '请写下来', category: 'consultation', tier: 'green',
    scenario: '听不懂口头说明，请对方写下来',
    phrases: [zh('抱歉我听不懂，可以写下来给我看吗？'), en('Sorry, I don’t understand. Could you write it down for me?'), ja('すみません、聞き取れません。書いて見せていただけますか？')],
    pronunciation: 'bàoqiàn wǒ tīng bù dǒng, kěyǐ xiě xiàlái gěi wǒ kàn ma?',
    usage: '把屏幕转向医生；也可指指纸笔。',
  },
  {
    card_id: 'CN-003', title: '描述症状', category: 'consultation', tier: 'yellow',
    scenario: '向医生描述症状（基础表达，非诊断）',
    phrases: [zh('我头痛 / 发烧 / 咳嗽 / 肚子疼。'), en('I have a headache / fever / cough / stomachache.'), ja('頭が痛い / 熱がある / 咳が出る / お腹が痛いです。')],
    pronunciation: 'wǒ tóutòng / fāshāo / késou / dùzi téng.',
    usage: '选出符合的症状，或配合症状描述卡使用；此卡仅帮助表达。',
    review_note: '只列举症状，不含诊断含义，可以吗？',
  },
  {
    card_id: 'CN-004', title: '要英文病历', category: 'consultation', tier: 'green',
    scenario: '需要英文诊断证明或病历，用于保险理赔',
    phrases: [zh('可以给我一份英文病历或诊断证明吗？'), en('Could I get a medical record or diagnosis certificate in English?'), ja('英語の診療記録または診断書をいただけますか？')],
    pronunciation: 'kěyǐ gěi wǒ yí fèn yīngwén bìnglì ma?',
    usage: '把屏幕转向医生或病案室；部分机构需要额外申请。',
  },
  {
    card_id: 'CN-005', title: '何时复查', category: 'consultation', tier: 'green',
    scenario: '询问复诊时间与注意事项',
    phrases: [zh('我需要什么时候来复查？有什么要注意的？'), en('When should I come back for a follow-up? Anything I should be careful about?'), ja('いつ再診に来ればいいですか？注意点はありますか？')],
    pronunciation: 'wǒ xūyào shénme shíhou lái fùchá? yǒu shénme yào zhùyì de?',
    usage: '把屏幕转向医生；建议同时记下医嘱。',
  },
  {
    card_id: 'CN-006', title: '复印检查报告', category: 'consultation', tier: 'green',
    scenario: '需要复印化验单或影像报告',
    phrases: [zh('可以复印我的检查报告吗？在哪里办理？'), en('Could I get copies of my test results? Where should I go?'), ja('検査結果のコピーを貰えますか？どこで手続きしますか？')],
    pronunciation: 'kěyǐ fùyìn wǒ de jiǎnchá bàogào ma? zài nǎlǐ bànlǐ?',
    usage: '把屏幕转向护士站或病案室。',
  },
];

// 写入 Markdown 文件
mkdirSync(OUT_DIR, { recursive: true });
for (const card of cards) {
  const categoryDir = join(OUT_DIR, card.card_id.slice(0, 2).toLowerCase());
  mkdirSync(categoryDir, { recursive: true });

  const frontmatter = [
    '---',
    `card_id: "${card.card_id}"`,
    `title: "${card.title}"`,
    `category: ${card.category}`,
    `tier: ${card.tier}`,
    `city: [all]`,
    `verified_at: ${VERIFIED}`,
    `scenario:`,
    ...['zh', 'en', 'ja'].map((l) => `  ${l}: "${(descriptions[card.card_id]?.scenario?.[l] ?? card.scenario).replaceAll('"', '\\"')}"`),
    `pronunciation: "${card.pronunciation.replaceAll('"', '\\"')}"`,
    `usage:`,
    ...['zh', 'en', 'ja'].map((l) => `  ${l}: "${(descriptions[card.card_id]?.usage?.[l] ?? card.usage).replaceAll('"', '\\"')}"`),
    `medical_reviewed: ${card.tier === 'yellow' ? 'false' : 'true'}`,
    ...(card.review_note ? [`review_note: "${card.review_note.replaceAll('"', '\\"')}"`] : []),
    'phrases:',
    ...card.phrases.map((p) =>
      `  - lang: ${p.lang}\n    flag: "${p.flag}"\n    label: "${p.label}"\n    text: "${p.text.replaceAll('"', '\\"')}"`
    ),
    '---',
  ].join('\n');

  const body = [
    '',
    `# ${card.card_id} · ${card.title}`,
    '',
    `> ${card.scenario}`,
    '',
    `<!-- scenario / usage 的多语版本见上方 frontmatter，由前端按界面语言渲染 -->`,
    `**发音提示**：${card.pronunciation}`,
    '',
    '',
    '---',
    '',
    '<!-- 卡片内容由前端组件从 frontmatter 渲染；此文件为唯一内容源。 -->',
    '',
  ].join('\n');

  writeFileSync(join(categoryDir, `${card.card_id}.md`), frontmatter + body, 'utf8');
}

console.log(`✅ 生成 ${cards.length} 张话术卡到 src/content/cards/`);
