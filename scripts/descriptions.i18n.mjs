/**
 * 话术卡说明文字的多语字典
 * scenario（场景）/ usage（使用方式）是给使用者看的说明，需跟随界面语言。
 * 话术本身（phrases）保持多语并列——中文固定给医护看，用户母语高亮。
 *
 * 结构：{ [card_id]: { scenario: {zh,en,ja}, usage: {zh,en,ja} } }
 * 新增语种：在每个对象里加对应 key 即可。
 */

export const descriptions = {
  'ER-001': {
    scenario: { zh: '突发不适或受伤，需要立即就诊', en: 'Sudden illness or injury — seek immediate care', ja: '急な体調不良や怪我で、すぐ受診が必要な時' },
    usage: { zh: '把屏幕转向分诊台或前台医护人员。', en: 'Turn the screen to the triage desk or front-desk staff.', ja: '画面を分診台または受付のスタッフに向けてください。' },
  },
  'ER-002': {
    scenario: { zh: '需要紧急转运到医院', en: 'Need urgent transport to a hospital', ja: '病院への緊急搬送が必要な時' },
    usage: { zh: '同时指向手机地图上的当前位置。', en: 'Also point to your current location on the map.', ja: '同時に地図アプリの現在地も指してください。' },
  },
  'ER-003': {
    scenario: { zh: '胸痛或喘不上气时，请立即寻求医疗帮助', en: 'Chest pain or trouble breathing — seek medical help immediately', ja: '胸の痛みや息苦しさがある時は、すぐ医療機関に助けを求めてください' },
    usage: { zh: '把屏幕转向医护人员；此卡仅说明症状，不构成诊断。', en: 'Turn the screen to medical staff; this only states symptoms, not a diagnosis.', ja: '画面を医療スタッフに向けてください。これは症状の表明であり診断ではありません。' },
  },
  'ER-004': {
    scenario: { zh: '有药物过敏史，让医护知道你对什么药过敏', en: 'Have a drug allergy — show which drug it is', ja: '薬のアレルギーがある時、どの薬かを伝える' },
    usage: { zh: '把屏幕转向医护人员，并出示具体过敏药名或清单；不要只出示这张卡。', en: 'Turn the screen to medical staff and show your specific allergy list — do not rely on this card alone.', ja: '画面を医療スタッフに向け、アレルギーのある薬のリストを見せてください。このカードだけに頼らないでください。' },
  },
  'ER-005': {
    scenario: { zh: '让医生知道你正在服用的其他药物', en: 'Let the doctor know about other medicines you take', ja: '医師に現在服用中の他の薬を伝える時' },
    usage: { zh: '同时出示药盒或用药清单；请医生确认是否可以继续使用。', en: 'Also show the box or medication list; ask the doctor if you can continue.', ja: '薬の箱や服薬リストも見せ、続けて服用してよいか医師に確認してください。' },
  },
  'ER-006': {
    scenario: { zh: '指出疼痛或不适的具体位置', en: 'Point to the exact location of pain or discomfort', ja: '痛みや不快な場所を具体的に示す時' },
    usage: { zh: '指着疼痛部位给医护看。', en: 'Point at the painful area for the medical staff.', ja: '痛い場所を指して医療スタッフに見せてください。' },
  },
  'ER-007': {
    scenario: { zh: '伤口出血无法止住', en: 'Bleeding that will not stop', ja: '出血が止まらない時' },
    usage: { zh: '把屏幕转向医护人员；同时按住伤口。', en: 'Turn the screen to medical staff; apply pressure to the wound.', ja: '画面を医療スタッフに向け、同時に傷を押さえてください。' },
  },
  'ER-008': {
    scenario: { zh: '身体不适，希望有人帮忙办理手续', en: 'Feeling unwell and need help with paperwork', ja: '体調が悪く、手続きの手助けが必要な時' },
    usage: { zh: '把屏幕转向工作人员，请求协助。', en: 'Turn the screen to staff to ask for help.', ja: '画面をスタッフに向けて助けを求めてください。' },
  },

  'RG-001': {
    scenario: { zh: '到达医院，需要挂号就诊', en: 'Arrived at the hospital and need to register', ja: '病院に到着し、受診の登録が必要な時' },
    usage: { zh: '把屏幕转向挂号窗口或自助机旁的工作人员。', en: 'Turn the screen to staff at the registration desk or self-service kiosk.', ja: '受付窓口または自助機の近くのスタッフに画面を向けてください。' },
  },
  'RG-002': {
    scenario: { zh: '挂号需要实名认证，确认护照是否可用', en: 'Registration needs real-name ID — check if a passport works', ja: '受診登録に本人確認が必要 — パスポートが使えるか確認' },
    usage: { zh: '同时递上护照。', en: 'Hand over your passport at the same time.', ja: '同時にパスポートを差し出してください。' },
  },
  'RG-003': {
    scenario: { zh: '不确定应该看哪个科室', en: 'Not sure which department to register for', ja: 'どの診療科を受診すればよいか分からない時' },
    usage: { zh: '同时指出不舒服的部位；请分诊台推荐科室。', en: 'Also point to the uncomfortable area; ask triage to recommend a department.', ja: '不快な場所も指し、分診台に診療科の推薦を求めてください。' },
  },
  'RG-004': {
    scenario: { zh: '希望预约之后的就诊时间', en: 'Want to book an appointment for later', ja: '後の受診日時を予約したい時' },
    usage: { zh: '如需要指定科室，可加上科室名称。', en: 'Add the department name if you need a specific one.', ja: '特定の診療科が必要な場合は、その名称を追加してください。' },
  },
  'RG-005': {
    scenario: { zh: '询问医院是否提供翻译或英文服务', en: 'Ask whether interpretation or English service is available', ja: '通訳や英語サービスがあるか尋ねる時' },
    usage: { zh: '把屏幕转向工作人员。', en: 'Turn the screen to the staff.', ja: '画面をスタッフに向けてください。' },
  },
  'RG-006': {
    scenario: { zh: '需要取消或修改已预约的号', en: 'Need to cancel or reschedule an appointment', ja: '予約のキャンセルや変更が必要な時' },
    usage: { zh: '同时出示预约短信或确认码。', en: 'Also show the booking text or confirmation code.', ja: '予約の確認メッセージやコードも見せてください。' },
  },

  'PM-001': {
    scenario: { zh: '询问缴费方式与地点', en: 'Ask how and where to pay', ja: '支払い方法と場所を尋ねる時' },
    usage: { zh: '把屏幕转向收费窗口或工作人员。', en: 'Turn the screen to the cashier or staff.', ja: '画面を会計窓口またはスタッフに向けてください。' },
  },
  'PM-002': {
    scenario: { zh: '确认是否可以用 Visa / Mastercard 等国际卡', en: 'Check if international cards (Visa / Mastercard) are accepted', ja: '国際カード（Visa / Mastercard）が使えるか確認' },
    usage: { zh: '同时出示卡片；部分医院仅支持现金或移动支付。', en: 'Show your card; some hospitals accept only cash or mobile payment.', ja: 'カードを見せてください。現金やスマホ決済のみの病院もあります。' },
  },
  'PM-003': {
    scenario: { zh: '使用商业医疗保险直付或理赔', en: 'Use private health insurance — direct billing or claim', ja: '民間医療保険の直接精算や請求を利用する時' },
    usage: { zh: '同时出示保险卡；直付通常仅限指定医院与保险公司。', en: 'Show your insurance card; direct billing is usually limited to network hospitals.', ja: '保険証を見せてください。直接精算は提携病院に限られることが多いです。' },
  },
  'PM-004': {
    scenario: { zh: '需要先自费，事后向保险公司报销', en: 'Pay out of pocket first, then claim from insurance', ja: '一旦自己負担し、後で保険に請求する時' },
    usage: { zh: '把屏幕转向收费处；建议同时索要病历与费用明细。', en: 'Turn the screen to the cashier; also ask for the medical record and cost breakdown.', ja: '画面を会計に向け、診療記録と費用明細も請求することをおすすめします。' },
  },
  'PM-005': {
    scenario: { zh: '询问检查或治疗的费用', en: 'Ask about the cost of a test or treatment', ja: '検査や治療の費用を尋ねる時' },
    usage: { zh: '把屏幕转向工作人员；用于确认是否需要现金准备。', en: 'Turn the screen to staff; helps confirm if you need cash.', ja: '画面をスタッフに向けてください。現金が必要か確認できます。' },
  },

  'PH-001': {
    scenario: { zh: '看完医生后找药房取药', en: 'Find the pharmacy to collect medicine after seeing the doctor', ja: '診察後に薬局で薬を受け取る時' },
    usage: { zh: '把屏幕转向导诊或药房工作人员。', en: 'Turn the screen to the guide or pharmacy staff.', ja: '画面を案内係または薬局のスタッフに向けてください。' },
  },
  'PH-002': {
    scenario: { zh: '不清楚药品的服用方法', en: 'Unsure how to take the medicine', ja: '薬の飲み方が分からない時' },
    usage: { zh: '把屏幕转向药师；请务必遵医嘱，此卡仅帮助提问。', en: 'Turn the screen to the pharmacist; always follow the doctor — this card only helps you ask.', ja: '画面を薬剤師に向けてください。必ず医師の指示に従ってください。このカードは質問の補助です。' },
  },
  'PH-003': {
    scenario: { zh: '取药时提醒药师注意过敏史', en: 'Remind the pharmacist about allergies when collecting medicine', ja: '薬の受け取り時にアレルギー歴を薬剤師に伝える時' },
    usage: { zh: '把屏幕转向药师，并说明具体过敏物质。', en: 'Turn the screen to the pharmacist and name the specific allergen.', ja: '画面を薬剤師に向け、具体的なアレルギー物質を伝えてください。' },
  },
  'PH-004': {
    scenario: { zh: '需要药品的英文名称，方便回国后购买或咨询', en: 'Need the English drug name for purchase or advice back home', ja: '帰国後の購入や相談のため英語の薬名が必要な時' },
    usage: { zh: '把屏幕转向药师；建议同时拍下药盒。', en: 'Turn the screen to the pharmacist; take a photo of the box too.', ja: '画面を薬剤師に向け、薬の箱も写真に撮ることをおすすめします。' },
  },
  'PH-005': {
    scenario: { zh: '询问购买药品是否需要处方', en: 'Ask whether a prescription is needed to buy the medicine', ja: '薬の購入に処方箋が必要か尋ねる時' },
    usage: { zh: '把屏幕转向药师。', en: 'Turn the screen to the pharmacist.', ja: '画面を薬剤師に向けてください。' },
  },

  'CN-001': {
    scenario: { zh: '语言不通，需要翻译协助', en: 'Language barrier — need an interpreter', ja: '言葉が通じず、通訳が必要な時' },
    usage: { zh: '把屏幕转向医生或工作人员。', en: 'Turn the screen to the doctor or staff.', ja: '画面を医師またはスタッフに向けてください。' },
  },
  'CN-002': {
    scenario: { zh: '听不懂口头说明，请对方写下来', en: 'Cannot follow spoken instructions — ask them to write it down', ja: '口頭の説明が分からないので、書いてもらいたい時' },
    usage: { zh: '把屏幕转向医生；也可指指纸笔。', en: 'Turn the screen to the doctor; you can also point to paper and pen.', ja: '画面を医師に向け、紙とペンを指すのも良いでしょう。' },
  },
  'CN-003': {
    scenario: { zh: '向医生描述症状（基础表达，非诊断）', en: 'Describe symptoms to the doctor (basic expressions, not a diagnosis)', ja: '医師に症状を伝える（基本的な表現、診断ではありません）' },
    usage: { zh: '选出符合的症状，或配合症状描述卡使用；此卡仅帮助表达。', en: 'Pick the matching symptom, or use with the symptom card; this only helps you express.', ja: '該当する症状を選ぶか、症状カードと併用してください。これは意思表示の補助です。' },
  },
  'CN-004': {
    scenario: { zh: '需要英文诊断证明或病历，用于保险理赔', en: 'Need an English diagnosis certificate or record for insurance claims', ja: '保険請求のため英語の診断書や診療記録が必要な時' },
    usage: { zh: '把屏幕转向医生或病案室；部分机构需要额外申请。', en: 'Turn the screen to the doctor or records office; some places need a separate request.', ja: '画面を医師または病棟事務に向けてください。別途申請が必要な場合もあります。' },
  },
  'CN-005': {
    scenario: { zh: '询问复诊时间与注意事项', en: 'Ask about follow-up timing and precautions', ja: '再診の時期と注意点を尋ねる時' },
    usage: { zh: '把屏幕转向医生；建议同时记下医嘱。', en: 'Turn the screen to the doctor; write down the advice too.', ja: '画面を医師に向け、指示もメモすることをおすすめします。' },
  },
  'CN-006': {
    scenario: { zh: '需要复印化验单或影像报告', en: 'Need copies of lab results or imaging reports', ja: '検査結果や画像報告のコピーが必要な時' },
    usage: { zh: '把屏幕转向护士站或病案室。', en: 'Turn the screen to the nurse station or records office.', ja: '画面を看護師ステーションまたは病棟事務に向けてください。' },
  },
};
