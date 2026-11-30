const steps = [
  {
    id: 'contract',
    title: '签约与定金',
    date: '11 月 29 日',
    summary: '签买卖合同、居间服务合同与补充协议，支付定金和佣金。签约当天不是产权过户，先确认签约地点和实际办理事项。',
    actions: ['核对房屋及车位最新产调', '签买卖合同、居间合同及补充协议', '定金与佣金分别支付到正式账户', '取得合同、收据、税费清单与后续时间表'],
    documents: ['身份证、户口簿、结婚证', '贷款银行卡及征信流水资料', '卖方产权人及房屋、车位证件', '租客放弃优先购买权与腾房文件'],
    warning: '验房未完成时，保留重大瑕疵解除及退款条款。不要签空白文件，不要把款项转给经纪人个人。'
  },
  {
    id: 'registration',
    title: '网签与资金监管',
    date: '签约后尽快办理',
    summary: '完成网签备案与资金监管协议，确定每笔自有资金进入监管账户的金额、时间和释放条件。',
    actions: ['办理网签备案', '签存量房资金监管协议', '明确住宅与车位是否一起监管', '取得监管账户信息及付款节点表'],
    documents: ['正式买卖合同', '双方身份与产权材料', '监管协议及双方银行卡', '首付款支付安排'],
    warning: '监管协议要写清交易解除时如何退款，交房保证金与户口保证金分别何时释放。'
  },
  {
    id: 'loan',
    title: '组合贷申请与批贷',
    date: '过户前完成审批',
    summary: '目标为公积金 210 万、商贷 100 万。银行评估房屋，公积金中心与商贷银行分别审批，批贷后签贷款合同。',
    actions: ['提交组合贷材料', '按银行要求支付首付并取得凭证', '跟踪公积金额度与商贷利率', '确认批贷有效期覆盖 1 月 20 日'],
    documents: ['收入证明、银行流水与征信', '公积金及补充公积金信息', '买卖合同与首付款证明', '还款银行卡与卖方收款资料'],
    warning: '如果公积金未足额批准 210 万，按合同事先约定的方案处理。不要在批贷前承诺无条件现金补齐。'
  },
  {
    id: 'vacant',
    title: '租客腾空与预交割',
    date: '1 月 17 日',
    summary: '原租约到期。租客腾空后检查房屋状态、设备及费用，但此时正式过户尚未完成，应使用腾空及预交割文件。',
    actions: ['确认租客全部搬离', '检查家具设备与签约清单', '测试空调、地暖、新风与排水', '记录水电燃气表计并拍照留证'],
    documents: ['租客腾房确认', '租赁押金及费用结清证明', '物品交割清单', '腾空及预交割记录'],
    warning: '未写清权利义务前，不要提前入住。租客未按期腾空时，启动交房保证金和违约责任条款。'
  },
  {
    id: 'transfer',
    title: '缴税与产权过户',
    date: '1 月 20 日',
    summary: '批贷后办理审税、缴税、住宅及车位转移登记。当天重点是自有资金和产权转移，不是现金付清 310 万贷款。',
    actions: ['按约定补足监管内自有资金', '缴纳住宅契税与车位税费', '办理住宅及车位转移登记', '配合银行落实新抵押登记'],
    documents: ['批贷及贷款合同材料', '买卖双方身份与产权资料', '税费清单及缴款银行卡', '监管资金到账证明'],
    warning: '合同不能要求买方在过户当天现金付清全部 500 万。非买方原因导致银行放款变化，不应直接认定买方违约。'
  },
  {
    id: 'disbursement',
    title: '银行放款与资金结算',
    date: '过户及抵押落实后',
    summary: '公积金与商贷进入放款审核，贷款发放后由监管体系按约定向卖方结算，保证金继续按条件保留。',
    actions: ['查询公积金与商贷放款进度', '核对贷款金额和到账账户', '确认监管资金划付卖方', '保留交房及户口保证金'],
    documents: ['新不动产权证', '抵押登记材料', '银行放款凭证', '监管资金结算记录'],
    warning: '放款时间不等于过户时间。任何延迟及责任都按合同区分银行原因、买方原因和卖方原因。'
  },
  {
    id: 'handover',
    title: '物业交割与迁户',
    date: '满足合同交付条件后',
    summary: '完成房屋、车位、钥匙、设备、表计与费用交割。户口迁出后释放对应保证金，随后办理公积金冲还贷。',
    actions: ['签正式物业交割清单', '结清物业及车位管理费', '核对全部户口迁出', '选择公积金月冲或年冲'],
    documents: ['钥匙、门禁与车位资料', '水电燃气及网络结算记录', '户口迁出证明', '保证金释放确认'],
    warning: '交房和迁户是两项不同条件，分别检查、分别释放保证金。保存完整合同、票据、验房报告和交割记录。'
  }
];

const signingGroups = [
  {
    title: '权属与租约',
    items: [
      ['sign-title-1', '房屋及车位最新产调已核对', '确认产权人、抵押、查封、居住权及异议登记'],
      ['sign-title-2', '全部应签字产权人已到场或提供有效委托', '不接受缺少产权人同意的签约'],
      ['sign-title-3', '车位号与产权证一致并可同步转移', '确认车位不是使用权或固定租赁位'],
      ['sign-title-4', '租客已书面放弃优先购买权', '同时核对原租赁合同截止日及续租条款'],
      ['sign-title-5', '1 月 17 日腾空及费用结清已有书面约束', '原租赁押金、租金和欠费不由买方承接']
    ]
  },
  {
    title: '贷款与付款',
    items: [
      ['sign-loan-1', '190 万首付是否含定金已写清', '定金后续转为首付款，金额与路径一致'],
      ['sign-loan-2', '公积金 210 万与商贷 100 万不足时有处理方案', '明确补现金期限或无责解除条件'],
      ['sign-loan-3', '1 月 20 日只要求自有资金按约到账', '310 万贷款由银行在过户抵押后发放'],
      ['sign-loan-4', '非买方原因导致放款延迟不直接算买方违约', '银行原因与买方原因需要区分'],
      ['sign-loan-5', '资金监管金额、缴款节点与释放条件已确认', '同时明确交易解除后的退款路径']
    ]
  },
  {
    title: '费用与交付',
    items: [
      ['sign-fee-1', '税费估算清单已逐项核对', '住宅契税、车位税费与卖方个税分别列明'],
      ['sign-fee-2', '卖方个税自行承担已写入正式合同', '核税方式变化也不能转嫁给买方'],
      ['sign-fee-3', '佣金费率、金额、发票与退费规则已确认', '没有未披露的贷款费或过户代办费'],
      ['sign-fee-4', '交房保证金与户口保证金分别约定', '满足交房和迁户条件后分别释放']
    ]
  },
  {
    title: '验房与退出',
    items: [
      ['sign-exit-1', '免费验房项目、机构与正式报告已确认', '明确是否覆盖渗漏、泡水、暗管、地暖与电气'],
      ['sign-exit-2', '重大瑕疵时定金与佣金退还机制已写明', '覆盖泡水、结构及重大隐蔽工程问题'],
      ['sign-exit-3', '卖方历史瑕疵披露已写入补充协议', '包括泡水、渗漏、火灾、结构拆改与主管道维修'],
      ['sign-exit-4', '签约后不得新增租赁、抵押或居住权', '房屋与设备保持签约时状态']
    ]
  }
];

const inspectionGroups = [
  {
    title: '泡水和渗漏',
    items: [
      ['inspect-water-1', '检查踢脚线、门框底部和地板起拱', '寻找历史泡水的低位水线、锈蚀和霉味'],
      ['inspect-water-2', '检查沙发、床和衣柜后方', '避免家具遮住修补过的墙面'],
      ['inspect-water-3', '检查窗框、外墙转角、阳台与空调孔', '必要时在雨后复查或经同意做喷水测试'],
      ['inspect-water-4', '查看楼上厨卫与楼下对应顶面', '交叉验证当前及历史渗漏']
    ]
  },
  {
    title: '防水和管道',
    items: [
      ['inspect-pipe-1', '检查厨卫柜体、吊顶、管根与门槛石', '关注柜内潮湿、霉斑与返味'],
      ['inspect-pipe-2', '多点同时通水并检查排水速度', '记录水压、流量、返水与返味'],
      ['inspect-pipe-3', '检查公共立管、管道井与检修口', '询问同单元堵塞和返水历史'],
      ['inspect-pipe-4', '必要时安排闭水、加压或内窥检测', '须经卖方同意并由专业人员操作']
    ]
  },
  {
    title: '电气和设备',
    items: [
      ['inspect-device-1', '检查配电箱、漏电保护、接地与低位插座', '低位插座异常锈蚀可能提示泡水'],
      ['inspect-device-2', '实际运行中央空调并检查漏水异响', '确认制冷制热与控制器正常'],
      ['inspect-device-3', '运行地暖并核对历史维修记录', '暗漏或反复维修需要专项检测'],
      ['inspect-device-4', '运行新风、热水器及厨卫设备', '核对留存家具家电清单']
    ]
  },
  {
    title: '结构和报告',
    items: [
      ['inspect-report-1', '检查裂缝走向、门窗变形与墙体改动', '疑似拆改承重墙时升级专业结构检测'],
      ['inspect-report-2', '索取物业历史报修与卖方维修记录', '重点核对防水、主管道、地暖与外墙'],
      ['inspect-report-3', '取得逐房间照片、数值与问题分级报告', '区分确定问题、疑似问题与需进一步检测事项'],
      ['inspect-report-4', '按问题报价并决定维修、扣价或退出', '装修另留 10% 至 15% 不可预见费']
    ]
  }
];

const benefits = [
  { group: 'money', title: '房款安全 链家保障', summary: '按要求操作并进行资金监管', text: '经上海链家居间成交并协助办理后续流程，按交易风险告知及房款安全标准操作，同时进行资金监管，符合标准时保障交易资金安全。', limit: '先确认本单是否满足全部适用条件' },
  { group: 'money', title: '签前查封 先行垫付', summary: '签约前已经存在依法查封', text: '若交易房屋在签署上海市房地产买卖合同前已被国家机关依法查封，符合条款时先行垫付买方已支付的购房款，同时退还居间服务费。', limit: '签约前产调仍是必要动作' },
  { group: 'money', title: '交易不成 佣金全退', summary: '最终未能成功办理过户', text: '经上海链家居间成交的二手房，最终未成功办理过户，满足适用条件和范围时，按承诺期限退还已经收取的居间服务费。', limit: '签约当天必须拿到完整退费条件与时限' },
  { group: 'money', title: '税费精算 补偿差额', summary: '以正式税费估算清单为依据', text: '在计税条件不变时，实际缴纳税费与税费估算清单相比产生误差并造成损失，符合条款时补偿超出正负 5% 的部分。', limit: '住宅、车位与卖方个税分别列明' },
  { group: 'money', title: '不吃差价 吃一赔十', summary: '经纪服务收费明码标价', text: '如发现上海链家经纪人赚取房屋差价，按承诺十倍退还客户差价部分房款。公开条款同时明确不收取居间服务费以外的费用，委托代付款项除外。', limit: '发现额外费用时先要求书面解释' },
  { group: 'process', title: '不利设施 签前披露', summary: '披露条款规定的周边设施', text: '包括规定距离内的高压变电站、公墓或殡仪馆、垃圾焚烧发电厂，以及符合噪声条件的民用机场。', limit: '不等于覆盖所有高架、地铁和商业噪声' },
  { group: 'process', title: '房屋筛查 最高原价回购', summary: '筛查房屋本体结构内特殊事件', text: '若房屋本体结构内曾发生自杀、他杀事件，且链家未在签买卖合同前披露，符合条款时对交易房屋进行原价回购。', limit: '适用对象和事件范围以完整细则为准' },
  { group: 'process', title: '交易枉跑 补偿一千', summary: '指定环节未能一次办结', text: '在链家陪同或指引下办理网签、贷款、过户、缴税、领新产证、户口迁出及物业交割时，符合枉跑定义的无责方可获补偿。', limit: '符合条件的无责枉跑方 1000 元每次' },
  { group: 'process', title: '真实房源 假一赔百元', summary: '房源满足四项真实标准', text: '在职经纪人各渠道发布的房源应满足真实存在、真实在售、真实价格、真实图片。', limit: '符合承诺条件时补偿 100 元' },
  { group: 'process', title: '换房解约 补偿损失', summary: '适用于房屋置换场景', text: '当客户出售房屋的下家违约，进一步导致买进入交易解约并产生实际损失，符合条款时补偿定金差额部分。', limit: '你们首套无房，本单基本不适用' },
  { group: 'after', title: '房屋漏水 保固补偿', summary: '签前未如实告知漏水情况', text: '自过户之日起 24 个月内，房屋主体结构内发生符合条款的漏水现象，链家进行维修或给予维修费用相等金额补偿。', limit: '最高补偿 2 万元，不能替代独立验房' },
  { group: 'after', title: '物业交割 损失垫付', summary: '覆盖物业欠费与物品交割问题', text: '符合条款的物业、水电燃气等欠费由链家按约垫付。签确认物业交割清单后，合同约定物品未收到且原业主拒不返还或补充的，也可按约垫付。', limit: '物品交割最高垫付 2 万元' }
];

const storageKeys = { checks: 'renheng-checks', steps: 'renheng-steps', theme: 'renheng-theme', comments: 'renheng-comments', custom: 'renheng-custom-checks' };
const readJSON = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; }
};
let checks = readJSON(storageKeys.checks, {});
let completedSteps = readJSON(storageKeys.steps, []);
let comments = readJSON(storageKeys.comments, []).map(comment => comment.author === '\u4e2d\u4ecb' ? { ...comment, author: '链家经纪人' } : comment);
let customItems = readJSON(storageKeys.custom, []);
let currentStep = 0;
let signingFilter = 'all';
let benefitFilter = 'all';
let toastTimer;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function countDone(groups) {
  const items = groups.flatMap(group => group.items);
  return { done: items.filter(([id]) => checks[id]).length, total: items.length };
}

function saveCustomItems() {
  localStorage.setItem(storageKeys.custom, JSON.stringify(customItems));
}

function renderCustomItems() {
  const list = document.getElementById('custom-check-list');
  list.innerHTML = '';
  if (!customItems.length) {
    const empty = document.createElement('p');
    empty.className = 'custom-empty';
    empty.textContent = '还没有自定义事项。可以在上方添加垃圾处理器、智能家居、设备运行或任何临时确认项。';
    list.appendChild(empty);
  } else {
    customItems.forEach(item => {
      const label = document.createElement('label');
      label.className = 'custom-check-item';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = item.done;
      input.setAttribute('aria-label', item.title);
      input.addEventListener('change', () => {
        item.done = input.checked;
        saveCustomItems();
        renderCustomItems();
      });
      const text = document.createElement('span');
      text.className = 'check-text';
      const title = document.createElement('strong');
      title.textContent = item.title;
      text.appendChild(title);
      if (item.note) {
        const note = document.createElement('small');
        note.textContent = item.note;
        text.appendChild(note);
      }
      const remove = document.createElement('button');
      remove.className = 'custom-delete';
      remove.type = 'button';
      remove.textContent = '删除';
      remove.setAttribute('aria-label', `删除${item.title}`);
      remove.addEventListener('click', event => {
        event.preventDefault();
        customItems = customItems.filter(candidate => candidate.id !== item.id);
        saveCustomItems();
        renderCustomItems();
        showToast('自定义检查事项已删除');
      });
      label.append(input, text, remove);
      list.appendChild(label);
    });
  }
  const done = customItems.filter(item => item.done).length;
  document.getElementById('custom-count').textContent = `${done} / ${customItems.length}`;
  updateCollabOutput();
}

function setupCustomChecks() {
  document.getElementById('custom-check-form').addEventListener('submit', event => {
    event.preventDefault();
    const titleField = document.getElementById('custom-check-title');
    const noteField = document.getElementById('custom-check-note');
    const error = document.getElementById('custom-check-error');
    const title = titleField.value.trim();
    const note = noteField.value.trim();
    if (!title) {
      error.textContent = '请先填写检查事项，例如“验收垃圾处理器是否可用”。';
      error.hidden = false;
      titleField.focus();
      return;
    }
    const duplicate = customItems.some(item => item.title === title && item.note === note);
    if (duplicate) {
      error.textContent = '这项检查已经在清单中，可以直接勾选或编辑原事项。';
      error.hidden = false;
      titleField.focus();
      return;
    }
    error.hidden = true;
    customItems.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, title, note, done: false });
    saveCustomItems();
    titleField.value = '';
    noteField.value = '';
    renderCustomItems();
    showToast('自定义检查事项已添加');
  });
}

function encodeSync(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let binary = '';
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

function decodeSync(text) {
  const binary = atob(text.trim());
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function updateCollabOutput() {
  const signing = countDone(signingGroups);
  const inspection = countDone(inspectionGroups);
  const customDone = customItems.filter(item => item.done).length;
  const current = steps.find(step => !completedSteps.includes(step.id));
  const openItems = signingGroups.flatMap(group => group.items).filter(([id]) => !checks[id]).slice(0, 8);
  const lines = [
    '仁恒西郊购房流程沟通纪要',
    '',
    `当前环节：${current ? current.title : '全部流程已标记完成'}`,
    `交易流程：${completedSteps.length} / ${steps.length}`,
    `签约检查：${signing.done} / ${signing.total}`,
    `验房检查：${inspection.done} / ${inspection.total}`,
    `自定义检查：${customDone} / ${customItems.length}`,
    '',
    '待确认事项：'
  ];
  if (openItems.length) {
    openItems.forEach(([, title]) => lines.push(`- ${title}`));
    const remaining = signing.total - signing.done - openItems.length;
    if (remaining > 0) lines.push(`- 另有 ${remaining} 项待确认`);
  } else {
    lines.push('- 签约检查已全部完成');
  }
  if (customItems.length) {
    lines.push('', '自定义检查事项：');
    customItems.forEach(item => lines.push(`- [${item.done ? '已完成' : '待检查'}] ${item.title}${item.note ? `：${item.note}` : ''}`));
  }
  lines.push('', `双方留言（${comments.length} 条）：`);
  if (comments.length) {
    comments.forEach(comment => lines.push(`[${comment.time}] ${comment.author}：${comment.text}`));
  } else {
    lines.push('暂无留言，请链家经纪人补充遗漏环节、材料或约定。');
  }
  document.getElementById('collab-summary').value = lines.join('\n');
  document.getElementById('sync-code').value = encodeSync({ version: 1, checks, completedSteps, comments, customItems });
}

function renderComments() {
  const list = document.getElementById('comments-list');
  list.innerHTML = '';
  if (!comments.length) {
    const empty = document.createElement('p');
    empty.className = 'comment-empty';
    empty.textContent = '暂无留言。链家经纪人可在上方补充遗漏环节、材料变化或双方约定。';
    list.appendChild(empty);
  } else {
    comments.forEach(comment => {
      const article = document.createElement('article');
      article.className = 'comment-item';
      const meta = document.createElement('div');
      meta.className = 'comment-meta';
      const identity = document.createElement('strong');
      identity.textContent = `${comment.author}留言`;
      const time = document.createElement('time');
      time.textContent = comment.time;
      const remove = document.createElement('button');
      remove.className = 'comment-delete';
      remove.type = 'button';
      remove.textContent = '删除';
      remove.setAttribute('aria-label', `删除${comment.author}的留言`);
      remove.addEventListener('click', () => {
        comments = comments.filter(item => item.id !== comment.id);
        localStorage.setItem(storageKeys.comments, JSON.stringify(comments));
        renderComments();
        showToast('留言已删除');
      });
      meta.append(identity, time, remove);
      const body = document.createElement('p');
      body.className = 'comment-body';
      body.textContent = comment.text;
      article.append(meta, body);
      list.appendChild(article);
    });
  }
  updateCollabOutput();
}

async function copyText(id) {
  const field = document.getElementById(id);
  try {
    await navigator.clipboard.writeText(field.value);
    showToast(id === 'sync-code' ? '同步码已复制，请私下发给对方' : '沟通纪要已复制');
  } catch (_) {
    field.focus();
    field.select();
    const copied = document.execCommand('copy');
    showToast(copied ? '内容已复制' : '复制失败，请手动全选复制');
  }
}

function setupCollab() {
  document.getElementById('comment-form').addEventListener('submit', event => {
    event.preventDefault();
    const author = document.getElementById('comment-author').value;
    const field = document.getElementById('comment-text');
    const error = document.getElementById('comment-error');
    const text = field.value.trim();
    if (!text) {
      error.textContent = '请先填写需要补充或确认的内容。';
      error.hidden = false;
      field.focus();
      return;
    }
    error.hidden = true;
    comments.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      author,
      text,
      time: new Date().toLocaleString('zh-CN', { hour12: false })
    });
    localStorage.setItem(storageKeys.comments, JSON.stringify(comments));
    field.value = '';
    renderComments();
    showToast('留言已加入沟通纪要');
  });
  document.querySelectorAll('[data-copy-target]').forEach(button => {
    button.addEventListener('click', () => copyText(button.dataset.copyTarget));
  });
  document.getElementById('import-sync').addEventListener('click', () => {
    const error = document.getElementById('sync-error');
    const input = document.getElementById('import-code').value.trim();
    if (!input) {
      error.textContent = '请先粘贴对方发来的同步码。';
      error.hidden = false;
      return;
    }
    try {
      const incoming = decodeSync(input);
      if (!incoming || incoming.version !== 1 || typeof incoming.checks !== 'object' || !Array.isArray(incoming.completedSteps) || !Array.isArray(incoming.comments)) {
        throw new Error('invalid format');
      }
      Object.entries(incoming.checks).forEach(([id, value]) => {
        if (typeof value === 'boolean') checks[id] = value;
      });
      const validStepIds = new Set(steps.map(step => step.id));
      completedSteps = [...new Set([...completedSteps, ...incoming.completedSteps.filter(id => validStepIds.has(id))])];
      const knownComments = new Set(comments.map(comment => `${comment.author}\n${comment.text}`));
      incoming.comments.forEach(comment => {
        const valid = comment && ['链家经纪人', '买方', '卖方'].includes(comment.author) && typeof comment.text === 'string' && comment.text.trim() && typeof comment.time === 'string';
        const key = valid ? `${comment.author}\n${comment.text}` : '';
        if (valid && !knownComments.has(key)) {
          comments.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, author: comment.author, text: comment.text.trim().slice(0, 500), time: comment.time });
          knownComments.add(key);
        }
      });
      if (Array.isArray(incoming.customItems)) {
        incoming.customItems.forEach(item => {
          const valid = item && typeof item.title === 'string' && item.title.trim() && typeof item.note === 'string' && typeof item.done === 'boolean';
          if (!valid) return;
          const title = item.title.trim().slice(0, 120);
          const note = item.note.trim().slice(0, 240);
          const existing = customItems.find(candidate => candidate.title === title && candidate.note === note);
          if (existing) {
            existing.done = existing.done || item.done;
          } else {
            customItems.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, title, note, done: item.done });
          }
        });
      }
      localStorage.setItem(storageKeys.checks, JSON.stringify(checks));
      localStorage.setItem(storageKeys.steps, JSON.stringify(completedSteps));
      localStorage.setItem(storageKeys.comments, JSON.stringify(comments));
      saveCustomItems();
      error.hidden = true;
      document.getElementById('import-code').value = '';
      updateChecklistViews();
      renderStepNav();
      renderStepDetail();
      renderComments();
      renderCustomItems();
      showToast('对方的勾选和留言已合并');
    } catch (_) {
      error.textContent = '同步码无法识别。请确认复制了对方生成的完整同步码，而不是沟通纪要正文。';
      error.hidden = false;
    }
  });
}

function renderStepNav() {
  const nav = document.getElementById('step-nav');
  nav.innerHTML = steps.map((step, index) => `
    <button class="step-button ${completedSteps.includes(step.id) ? 'is-complete' : ''}" id="step-tab-${step.id}" type="button" role="tab" aria-selected="${index === currentStep}" aria-controls="step-detail" tabindex="${index === currentStep ? 0 : -1}" data-step="${index}">
      <span class="step-number">${completedSteps.includes(step.id) ? '✓' : index + 1}</span>
      <span class="step-button-title">${step.title}</span>
      <span class="step-button-date">${step.date}</span>
    </button>`).join('');
  nav.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => selectStep(Number(button.dataset.step)));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
      selectStep((currentStep + direction + steps.length) % steps.length);
      document.querySelector(`[data-step="${currentStep}"]`).focus();
    });
  });
}

function selectStep(index) {
  currentStep = index;
  renderStepNav();
  renderStepDetail();
}

function renderStepDetail() {
  const step = steps[currentStep];
  const done = completedSteps.includes(step.id);
  const detail = document.getElementById('step-detail');
  detail.setAttribute('aria-labelledby', `step-tab-${step.id}`);
  detail.innerHTML = `
    <div class="step-detail-inner">
      <p class="step-date">${step.date}</p>
      <h3>${step.title}</h3>
      <p class="step-summary">${step.summary}</p>
      <div class="step-columns">
        <div><h4>需要完成</h4><ul>${step.actions.map(item => `<li>${item}</li>`).join('')}</ul></div>
        <div><h4>材料与凭证</h4><ul>${step.documents.map(item => `<li>${item}</li>`).join('')}</ul></div>
      </div>
      <div class="step-warning"><strong>这一环节特别注意</strong>${step.warning}</div>
      <div class="step-actions">
        <button class="button button-secondary" id="step-prev" type="button" ${currentStep === 0 ? 'disabled' : ''}>上一环节</button>
        <div class="step-actions-right">
          <button class="button button-secondary" id="step-complete" type="button">${done ? '取消完成' : '标记完成'}</button>
          <button class="button" id="step-next" type="button" ${currentStep === steps.length - 1 ? 'disabled' : ''}>下一环节</button>
        </div>
      </div>
    </div>`;
  document.getElementById('step-prev').addEventListener('click', () => selectStep(currentStep - 1));
  document.getElementById('step-next').addEventListener('click', () => selectStep(currentStep + 1));
  document.getElementById('step-complete').addEventListener('click', () => {
    completedSteps = done ? completedSteps.filter(id => id !== step.id) : [...completedSteps, step.id];
    localStorage.setItem(storageKeys.steps, JSON.stringify(completedSteps));
    renderStepNav();
    renderStepDetail();
    updateCollabOutput();
    showToast(done ? `已取消“${step.title}”的完成标记` : `“${step.title}”已完成`);
  });
}

function groupItemTemplate(item) {
  const [id, title, note] = item;
  return `<label class="check-item" data-check-item="${id}">
    <input type="checkbox" data-check="${id}" ${checks[id] ? 'checked' : ''}>
    <span class="check-text"><strong>${title}</strong><small>${note}</small></span>
  </label>`;
}

function renderChecklistGroups(target, groups, filter = 'all') {
  const container = document.getElementById(target);
  const hadContent = container.children.length > 0;
  const openTitles = new Set([...container.querySelectorAll('details[open] summary > span:first-child')].map(element => element.textContent));
  let visibleGroups = 0;
  container.innerHTML = groups.map((group, groupIndex) => {
    const items = group.items.filter(([id]) => filter === 'all' || (filter === 'done' ? checks[id] : !checks[id]));
    if (!items.length) return '';
    visibleGroups += 1;
    const done = group.items.filter(([id]) => checks[id]).length;
    return `<details class="check-group" ${(!hadContent && groupIndex === 0) || openTitles.has(group.title) || filter !== 'all' ? 'open' : ''}>
      <summary><span>${group.title}</span><span class="group-count">${done} / ${group.items.length}</span></summary>
      <div class="check-items">${items.map(groupItemTemplate).join('')}</div>
    </details>`;
  }).join('');
  container.querySelectorAll('[data-check]').forEach(input => input.addEventListener('change', handleCheckChange));
  return visibleGroups;
}

function handleCheckChange(event) {
  const input = event.target;
  checks[input.dataset.check] = input.checked;
  localStorage.setItem(storageKeys.checks, JSON.stringify(checks));
  updateChecklistViews();
}

function updateChecklistViews() {
  const signTotal = signingGroups.flatMap(group => group.items).length;
  const signDone = signingGroups.flatMap(group => group.items).filter(([id]) => checks[id]).length;
  const inspectionTotal = inspectionGroups.flatMap(group => group.items).length;
  const inspectionDone = inspectionGroups.flatMap(group => group.items).filter(([id]) => checks[id]).length;
  document.getElementById('signing-count').textContent = `${signDone} / ${signTotal}`;
  document.getElementById('inspection-count').textContent = `${inspectionDone} / ${inspectionTotal}`;
  const signVisible = renderChecklistGroups('signing-groups', signingGroups, signingFilter);
  renderChecklistGroups('inspection-groups', inspectionGroups);
  document.getElementById('signing-empty').hidden = signVisible > 0;
  updateCollabOutput();
  if (signDone === signTotal) showToast('签约检查全部完成，可以带着清单去签字了');
}

function renderBenefits() {
  const grid = document.getElementById('benefit-grid');
  const visible = benefits.filter(item => benefitFilter === 'all' || item.group === benefitFilter);
  grid.innerHTML = visible.map(item => `<details class="benefit-card">
    <summary><div><strong>${item.title}</strong><span>${item.summary}</span></div></summary>
    <div class="benefit-content"><p>${item.text}</p><span class="benefit-limit">${item.limit}</span></div>
  </details>`).join('');
  document.getElementById('benefit-empty').hidden = visible.length > 0;
}

function monthlyPayment(principalWan, annualRate, years) {
  const principal = principalWan * 10000;
  const months = years * 12;
  const rate = annualRate / 100 / 12;
  if (principal === 0) return 0;
  if (rate === 0) return principal / months;
  return principal * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
}

function calculateLoan(event) {
  if (event) event.preventDefault();
  const ids = ['public-loan', 'commercial-loan', 'loan-years', 'public-rate', 'commercial-rate', 'monthly-deposit'];
  const values = Object.fromEntries(ids.map(id => [id, Number(document.getElementById(id).value)]));
  const error = document.getElementById('loan-error');
  const invalid = values['public-loan'] < 0 || values['commercial-loan'] < 0 || values['public-loan'] + values['commercial-loan'] <= 0 || values['loan-years'] < 1 || values['loan-years'] > 30 || values['public-rate'] < 0 || values['public-rate'] > 15 || values['commercial-rate'] < 0 || values['commercial-rate'] > 15 || values['monthly-deposit'] < 0 || ids.some(id => !Number.isFinite(values[id]));
  if (invalid) {
    error.textContent = '请检查输入：贷款总额需大于 0，年限为 1 至 30 年，金额和缴存额不能为负数，利率应在 0% 至 15% 之间。';
    error.hidden = false;
    return;
  }
  error.hidden = true;
  const payment = monthlyPayment(values['public-loan'], values['public-rate'], values['loan-years']) + monthlyPayment(values['commercial-loan'], values['commercial-rate'], values['loan-years']);
  const cash = Math.max(0, payment - values['monthly-deposit']);
  const format = value => new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(Math.round(value));
  document.getElementById('monthly-payment').textContent = `${format(payment)} 元`;
  document.getElementById('cash-payment').textContent = `${format(cash)} 元`;
}

function setupTheme() {
  const button = document.getElementById('theme-toggle');
  const update = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    button.textContent = dark ? '浅色' : '深色';
    button.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#101a16' : '#f3f6f1';
  };
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(storageKeys.theme, next);
    update();
  });
  update();
}

function setupNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '收起' : '菜单';
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '菜单';
  }));
}

function setupFilters() {
  document.querySelectorAll('[data-sign-filter]').forEach(button => button.addEventListener('click', () => {
    signingFilter = button.dataset.signFilter;
    document.querySelectorAll('[data-sign-filter]').forEach(item => item.classList.toggle('active', item === button));
    updateChecklistViews();
  }));
  document.querySelectorAll('[data-benefit-filter]').forEach(button => button.addEventListener('click', () => {
    benefitFilter = button.dataset.benefitFilter;
    document.querySelectorAll('[data-benefit-filter]').forEach(item => item.classList.toggle('active', item === button));
    renderBenefits();
  }));
}

function setupPrinting() {
  ['print-page', 'print-final'].forEach(id => document.getElementById(id).addEventListener('click', () => window.print()));
  let openDetails = [];
  window.addEventListener('beforeprint', () => {
    openDetails = [...document.querySelectorAll('details[open]')];
    document.querySelectorAll('details').forEach(detail => { detail.open = true; });
  });
  window.addEventListener('afterprint', () => {
    document.querySelectorAll('details[open]').forEach(detail => { detail.open = false; });
    openDetails.forEach(detail => { detail.open = true; });
  });
}

function setupReset() {
  document.getElementById('reset-progress').addEventListener('click', () => {
    if (!window.confirm('确定清空所有签约、验房和流程勾选吗？此操作只影响本机保存的进度。')) return;
    checks = {};
    completedSteps = [];
    customItems = customItems.map(item => ({ ...item, done: false }));
    localStorage.removeItem(storageKeys.checks);
    localStorage.removeItem(storageKeys.steps);
    saveCustomItems();
    renderCustomItems();
    updateChecklistViews();
    renderStepNav();
    renderStepDetail();
    showToast('本机保存的全部勾选已清空');
  });
}

function setupReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
    return;
  }
  document.body.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

renderStepNav();
renderStepDetail();
updateChecklistViews();
renderBenefits();
renderComments();
renderCustomItems();
setupCustomChecks();
setupCollab();
setupTheme();
setupNavigation();
setupFilters();
setupPrinting();
setupReset();
setupReveal();
document.getElementById('loan-form').addEventListener('submit', calculateLoan);
calculateLoan();
