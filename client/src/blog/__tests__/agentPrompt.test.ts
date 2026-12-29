import { describe, expect, it } from 'vitest';
import { AKAI_REPO_URL, buildAgentPrompt, ensurePromptTools, hasMainTool, toolRepoUrl } from '../agentPrompt';

const iwin = {
  id: 131,
  title: 'iWIN 兒少上網問卷結果閱讀站',
  description: '將本校回饋與全國結果連結收在一頁。',
  url: 'https://cagoooo.github.io/iwin-115-survey/',
  tags: ['iWIN', '兒少上網'],
};
const googleSitesTool = {
  id: 20,
  title: '外部平台工具',
  description: '放在 Google Sites 的工具。',
  url: 'https://sites.google.com/view/example',
};

describe('文章專屬 AI 開發提示詞', () => {
  it('GitHub Pages 與 GitHub 公開 repo 工具都能對應到原始碼網址，其他平台沒有獨立 repo', () => {
    expect(toolRepoUrl('https://cagoooo.github.io/iwin-115-survey/')).toBe('https://github.com/cagoooo/iwin-115-survey');
    expect(toolRepoUrl('https://cagoooo.github.io/it-cockpit/#/unit/3')).toBe('https://github.com/cagoooo/it-cockpit');
    expect(toolRepoUrl('https://github.com/cagoooo/tw-school-gongwen-autofill')).toBe('https://github.com/cagoooo/tw-school-gongwen-autofill');
    expect(toolRepoUrl('https://github.com/cagoooo/tw-school-gongwen-autofill/blob/main/README.md')).toBe('https://github.com/cagoooo/tw-school-gongwen-autofill');
    expect(toolRepoUrl('https://sites.google.com/view/example')).toBeNull();
    expect(toolRepoUrl('/Akai/tool/100')).toBeNull();
  });

  it('每篇提示詞含主工具、原始碼 repo 與文章網址', () => {
    const prompt = buildAgentPrompt({ slug: 'iwin-131', title: '#131 先看本校', toolIds: [131, 20] }, [googleSitesTool, iwin]);
    expect(prompt).toContain('#131 iWIN 兒少上網問卷結果閱讀站');
    expect(prompt).toContain('https://github.com/cagoooo/iwin-115-survey');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/iwin-131/');
    expect(prompt).toContain('石門國小');
  });

  it('只聚焦文章主角一個工具：不列其他相關工具與工具集總 repo', () => {
    const prompt = buildAgentPrompt({ slug: 'iwin-131', title: '#131 先看本校', toolIds: [131, 20] }, [googleSitesTool, iwin]);
    expect(prompt).not.toContain('#20 外部平台工具');
    expect(prompt).not.toContain('可選擇性參考');
    expect(prompt).not.toContain(AKAI_REPO_URL);
    expect(prompt).toContain('這次只以這一個作品為參考');
  });

  it('每個步驟標題自成一行，內容換到下一行', () => {
    const prompt = buildAgentPrompt({ slug: 'iwin-131', title: 'T', toolIds: [131] }, [iwin]);
    expect(prompt).toContain('2. **讀懂原作品**：\n如果你能在我的電腦執行指令');
    expect(prompt).toContain('11. **帶我上線**：\n把作品推到我的 GitHub');
    expect(prompt).not.toMatch(/^\d+\. \*\*[^*]+\*\*：\S/m);
  });

  it('致謝段請改造者附上工具介紹頁連結，讓作品連回本站', () => {
    const withRepo = buildAgentPrompt({ slug: 'iwin-131', title: 'T', toolIds: [131] }, [iwin]);
    expect(withRepo).toMatch(/頁尾註明[^]*- 工具介紹頁：https:\/\/cagoooo\.github\.io\/Akai\/tool\/131\/\n- 原始碼：https:\/\/github\.com\/cagoooo\/iwin-115-survey/);
    const noRepo = buildAgentPrompt({ slug: 'g', title: 'G', toolIds: [20] }, [googleSitesTool]);
    expect(noRepo).toMatch(/頁尾註明[^]*- 工具介紹頁：https:\/\/cagoooo\.github\.io\/Akai\/tool\/20\//);
    expect(noRepo).not.toContain('- 原始碼：https');
  });

  it('不同文章產生不同內容', () => {
    const a = buildAgentPrompt({ slug: 'a', title: 'A', toolIds: [131] }, [iwin, googleSitesTool]);
    const b = buildAgentPrompt({ slug: 'b', title: 'B', toolIds: [20] }, [iwin, googleSitesTool]);
    expect(a).not.toBe(b);
    expect(b).toContain('沒有獨立的 GitHub repo');
  });

  it('工具目錄還沒載入時仍給出工具編號與介紹頁', () => {
    const prompt = buildAgentPrompt({ slug: 'x', title: 'X', toolIds: [131] }, []);
    expect(prompt).toContain('#131');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/131/');
  });

  it('新手電腦也能一路做到上線：環境檢查、下載原始碼、換成自己的雲端專案、上線確認', () => {
    const prompt = buildAgentPrompt({ slug: 'iwin-131', title: 'T', toolIds: [131] }, [iwin]);
    expect(prompt).toContain('先確認我的電腦準備好了');
    expect(prompt).toContain('一次只問一題');
    expect(prompt).toContain('（https://github.com/cagoooo/iwin-115-survey）下載到一個新的資料夾');
    expect(prompt).toContain('最小可用版本');
    expect(prompt).toContain('不要直接修改原作者的 repo');
    expect(prompt).toContain('不能沿用');
    expect(prompt).toContain('先建立 .gitignore');
    expect(prompt).toContain('開啟 GitHub Pages');
  });

  it('找不到授權時改為參考構想、自己重寫，不整段複製', () => {
    const prompt = buildAgentPrompt({ slug: 'iwin-131', title: 'T', toolIds: [131] }, [iwin]);
    expect(prompt).toContain('package.json 的 license 欄位');
    expect(prompt).toContain('**找不到明確授權時**');
    expect(prompt).toContain('不要整段複製原始碼');
  });

  it('沒有獨立原始碼的工具改以線上畫面推敲', () => {
    const prompt = buildAgentPrompt({ slug: 'g', title: 'G', toolIds: [20] }, [googleSitesTool]);
    expect(prompt).toContain('這個工具沒有獨立原始碼，請以線上試用畫面推敲');
    expect(prompt).not.toContain('先看 README');
  });

  it('動手前先對齊概念：讀完原作品後逐題追問、複述需求，確認前不提方案也不寫程式', () => {
    const prompt = buildAgentPrompt({ slug: 'iwin-131', title: 'T', toolIds: [131] }, [iwin]);
    const read = prompt.indexOf('**讀懂原作品**');
    const align = prompt.indexOf('**先跟我對齊概念，再談做法**');
    const options = prompt.indexOf('**提出 2～3 個改良方向**');
    expect(read).toBeGreaterThan(-1);
    expect(align).toBeGreaterThan(read);
    expect(options).toBeGreaterThan(align);
    expect(prompt).toContain('舉例追問，不要自己假設');
    expect(prompt).toContain('需不需要登入');
    expect(prompt).toContain('做到什麼程度就算成功');
    expect(prompt).toContain('反問我最常用的是哪一兩個');
    expect(prompt).toContain('「我理解的需求」');
    expect(prompt).toContain('我確認之前，不要提方案，也不要寫程式');
    expect(prompt).toContain('11. **帶我上線**：');
  });
});

describe('ensurePromptTools（文章頁剛打開就按複製，v3.6.216）', () => {
  const post = { toolIds: [131, 45] };
  const other = { id: 45, title: '文字雲', description: '收集關鍵詞', url: 'https://cagoooo.github.io/cloud' };

  it('主角工具已在手上就不重新載入', async () => {
    let called = 0;
    const result = await ensurePromptTools(post, [iwin], async () => { called++; return []; });
    expect(result).toEqual([iwin]);
    expect(called).toBe(0);
    expect(hasMainTool(post, [iwin])).toBe(true);
  });

  it('工具清單還是空的時，等目錄載入後只留文章相關的工具', async () => {
    expect(hasMainTool(post, [])).toBe(false);
    const result = await ensurePromptTools(post, [], async () => [other, iwin, { ...other, id: 99 }]);
    expect(result.map((t) => t.id)).toEqual([45, 131]);
    const prompt = buildAgentPrompt({ slug: 'x', title: 't', toolIds: [131, 45] }, result);
    expect(prompt).toContain('- 工具：#131 iWIN 兒少上網問卷結果閱讀站');
    expect(prompt).not.toContain('文章介紹的 #131 工具');
  });

  it('目錄載入失敗或逾時，退回手上的資料，不讓按鈕卡住', async () => {
    await expect(ensurePromptTools(post, [other], async () => { throw new Error('offline'); })).resolves.toEqual([other]);
    const never = () => new Promise<never>(() => {});
    await expect(ensurePromptTools(post, [], never, 20)).resolves.toEqual([]);
  });
});

describe('直接套用版提示詞（#141 iPad 電量監控站）', () => {
  const monitor = {
    id: 141,
    title: 'iPad 電量監控站｜Jamf 充電車自動巡查',
    description: '每 30 分鐘自動讀取 Jamf 的全校 iPad 電量。',
    url: 'https://cagoooo.github.io/ipad-battery-monitor/',
    tags: ['Jamf', 'iPad'],
  };
  const prompt = buildAgentPrompt({ slug: 'ipad-141', title: '#141 T', toolIds: [141, 46] }, [monitor]);

  it('照範本套用，不走重新開發', () => {
    expect(prompt).toContain('套用成我們學校的版本');
    expect(prompt).toContain('不要重寫程式');
    expect(prompt).toContain('--template cagoooo/ipad-battery-monitor');
    expect(prompt).not.toContain('提出 2～3 個改良方向');
    expect(prompt).not.toContain('Firebase');
  });

  it('涵蓋別校要改的設定：config.json、Jamf Secrets、Pages、Apps Script 鬧鐘', () => {
    for (const key of ['config.json', 'JAMF_URL', 'JAMF_USER', 'JAMF_PASSWORD', 'GCHAT_WEBHOOK', 'JAMF_SEND_UPDATE_INVENTORY', 'GitHub Actions', 'gas/Code.gs']) {
      expect(prompt).toContain(key);
    }
  });

  it('提醒密碼不要貼進對話、平板名稱不能有學生姓名', () => {
    expect(prompt).toContain('不要叫我把密碼貼到對話裡');
    expect(prompt).toContain('學生姓名或學號');
  });

  it('使用學校現有的 Jamf 帳號設定', () => {
    expect(prompt).toContain('使用學校現有的 Jamf 管理帳號和密碼');
    expect(prompt).not.toContain('API 角色與用戶端');
    expect(prompt).not.toContain('請教育局的 Jamf 管理者');
  });

  it('使用目前的排程與首次初始化保護', () => {
    expect(prompt).toContain('每 30 分鐘');
    expect(prompt).not.toContain('每 15 分鐘');
    expect(prompt).toContain('電量紀錄保留 14 天');
    expect(prompt).toContain('initialize_history');
    expect(prompt).toContain('只有資料檔回應 404');
    expect(prompt).toContain('其他讀取失敗會停止更新');
  });

  it('提到各台平板一鍵跳轉 Jamf 排查，且不放帳密', () => {
    expect(prompt).toContain('到 Jamf 排查這台');
    expect(prompt).toContain('mobileDevices.html?id=95&o=r');
    expect(prompt).toContain('公開網頁不存帳密');
    expect(prompt).toContain('jamfConsoleUrl');
  });

  it('附原始碼、設定說明與工具介紹頁', () => {
    expect(prompt).toContain('https://github.com/cagoooo/ipad-battery-monitor#給其他學校改成自己的版本');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/141/');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/ipad-141/');
  });

  it('其他工具仍用原本的開發提示詞', () => {
    const other = buildAgentPrompt({ slug: 'iwin-131', title: 'T', toolIds: [131] }, [iwin]);
    expect(other).toContain('提出 2～3 個改良方向');
  });
});

describe('直接建置版提示詞（#117 線上調代課系統）', () => {
  const substitute = {
    id: 117,
    title: '石門國小線上調代課系統',
    description: '全校課表與線上調代課系統。',
    url: 'https://cagoooo.github.io/smes-substitute/',
  };
  const prompt = buildAgentPrompt({ slug: 'substitute-117', title: '#117 T', toolIds: [117] }, [substitute]);

  it('照原架構建置，不改做純前端小工具', () => {
    expect(prompt).toContain('不要從零重寫');
    expect(prompt).not.toContain('提出 2～3 個改良方向');
    expect(prompt).not.toContain('localStorage');
  });

  it('涵蓋從新電腦到驗收的必要步驟與設定', () => {
    for (const key of ['第 0 步', '第 12 步', 'clasp create-script', 'School.local.js', 'API_URL', 'OAUTH_CLIENT_ID', 'FRONTEND_URL', 'ALLOWED_DOMAINS', 'GitHub Actions', '驗收']) {
      expect(prompt).toContain(key);
    }
  });

  it('附原始碼、介紹文章與工具介紹頁', () => {
    expect(prompt).toContain('https://github.com/cagoooo/smes-substitute');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/substitute-117/');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/117/');
    expect(prompt).not.toContain('@@');
  });
});

describe('外縣市學校改造專用提示詞（#156 公文自動填入小幫手）', () => {
  const gongwen = {
    id: 156,
    title: '公文自動填入小幫手｜學校公文自動化外掛',
    description: 'MIT 開源 Chrome 擴充功能（桃園市實戰版），附外縣市四步改造手冊。',
    url: 'https://github.com/cagoooo/tw-school-gongwen-autofill',
    tags: ['公文系統', 'MIT 開源', 'Chrome 擴充功能'],
  };
  const prompt = buildAgentPrompt(
    { slug: 'gongwen-autofill-156-tw-school-open-source', title: '#156 把公文自動填入小幫手 MIT 開源', toolIds: [156, 123, 72] },
    [gongwen],
  );

  it('不從零重寫，直接指向外縣市改造手冊與專屬規格說明檔產出流程', () => {
    expect(prompt).toContain('不要從零重寫');
    expect(prompt).toContain('docs/ADAPTATION-GUIDE.md');
    expect(prompt).toContain('docs/COUNTY-ADAPTATION.md');
    expect(prompt).toContain('路線 A（最快速 MVP）');
    expect(prompt).toContain('路線 B（完整流程）');
    // 已有縣市版本就不重做；測試指令、Node 版本與 NSS 對接檔跟著開源倉現況（2026-12-24）
    expect(prompt).toContain('各縣市版本');
    expect(prompt).toContain('python test/run-all.py');
    expect(prompt).toContain('extension/nss.js');
    expect(prompt).not.toContain('Node.js 18+');
    expect(prompt).not.toContain('提出 2～3 個改良方向');
  });

  it('涵蓋四條安全底線與 DevTools 去識別化採集流程', () => {
    for (const key of ['100% 本機運行', '自然人憑證 PIN 碼', '絕不自動按儲存發布', '預設全部不勾選', '第 0 步', '第 8 步', 'manifest.json', 'odis.js', 'edms.js']) {
      expect(prompt).toContain(key);
    }
  });

  it('附開源原始碼、教學影片、介紹文章與工具介紹頁', () => {
    expect(prompt).toContain('https://github.com/cagoooo/tw-school-gongwen-autofill');
    expect(prompt).toContain('https://youtu.be/HjLUcOu5ylQ');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/gongwen-autofill-156-tw-school-open-source/');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/156/');
  });
});

describe('改造專用提示詞（#157 兩校交流 3D 互動簡報）', () => {
  const deck = {
    id: 157,
    title: '兩校交流 3D 互動簡報',
    description: '左邊投影片、右邊 3D 場景的開源簡報。',
    url: 'https://cagoooo.github.io/Akai/chshs-exchange-2026/',
  };
  const folder = 'https://github.com/cagoooo/Akai/tree/main/client/public/chshs-exchange-2026';
  const prompt = buildAgentPrompt({ slug: 'exchange-157', title: '#157 T', toolIds: [157, 117] }, [deck]);

  it('原始碼連到簡報資料夾，其他工具不受影響', () => {
    expect(toolRepoUrl(deck.url)).toBe(folder);
    expect(toolRepoUrl('https://cagoooo.github.io/Akai/')).toBe('https://github.com/cagoooo/Akai');
    expect(prompt).toContain(folder);
  });

  it('只下載子資料夾，並列出一定要換的地方', () => {
    expect(prompt).toContain('sparse-checkout set client/public/chshs-exchange-2026');
    for (const key of ['shots', 'APP_VERSION', 'PREFIX', 'QR code', 'og-image.png', 'MIT 授權']) expect(prompt).toContain(key);
    expect(prompt).not.toContain('提出 2～3 個改良方向');
  });
});

describe('內含師生照片的作品（#158 聖誕節成果網站）', () => {
  const site = {
    id: 158,
    title: '三天，一個聖誕',
    description: '校園活動成果網站。',
    url: 'https://cagoooo.github.io/smes-christmas-2026/',
  };
  const prompt = buildAgentPrompt({ slug: 'christmas-158', title: '#158 T', toolIds: [158, 140] }, [site]);

  it('不給原始碼連結，也不請 Agent 下載照片、影片或整個專案', () => {
    expect(toolRepoUrl(site.url)).toBeNull();
    expect(toolRepoUrl('https://cagoooo.github.io/smes-christmas-2027/')).toBe('https://github.com/cagoooo/smes-christmas-2027');
    expect(prompt).not.toContain('github.com/cagoooo/smes-christmas-2026');
    expect(prompt).not.toContain('git clone');
    expect(prompt).toContain('不開放下載改作');
    expect(prompt).toContain('照片與影片一律換成我自己的素材');
  });
});

describe('改造與擴充專用提示詞（#159 國語字音字形訓練平台）', () => {
  const phonics = {
    id: 159,
    title: '國語字音字形訓練平台（國小・國中語文競賽）',
    description: '內建國小組 796 題與國中組 400 題自編練習題（對照教育部辭典）。',
    url: 'https://cagoooo.github.io/Phonics/',
    tags: ['字音字形', '國小國語', '國中組', '語文競賽'],
  };
  const prompt = buildAgentPrompt(
    {
      slug: 'phonics-159-practice',
      title: '#159 國語字音字形訓練平台（國小・國中語文競賽）｜從兩個「載」開始，練到能在紙上寫出來',
      toolIds: [159],
    },
    [phonics],
  );

  it('沿用雙組別架構與教育部辭典自動驗證，不從零重寫', () => {
    expect(prompt).toContain('不要從零重寫');
    expect(prompt).toContain('國小組 796 題＋國中組 400 題');
    expect(prompt).toContain('https://cagoooo.github.io/Phonics/?level=junior');
    expect(prompt).toContain('src/data/moeEvidence.ts');
    expect(prompt).toContain('moeAlignment.test.ts');
    expect(prompt).not.toContain('提出 2～3 個改良方向');
  });

  it('涵蓋三條改造路線、去識別化、後端隔離與原生列印守則', () => {
    for (const key of ['路線 A', '路線 B', '路線 C', 'VITE_GAS_URL', 'window.print()', '客語', '台語', '去識別暱稱', 'SJ001', 'FJ001']) {
      expect(prompt).toContain(key);
    }
  });

  it('附開源原始碼、文章網址與工具介紹頁', () => {
    expect(prompt).toContain('https://github.com/cagoooo/Phonics');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/phonics-159-practice/');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/159/');
  });
});

describe('直接使用開源 Skill 專用提示詞（#160 Chrome 商店上架避雷 Skill）', () => {
  const skillTool = {
    id: 160,
    title: 'Chrome 商店上架避雷 Skill｜讓 AI Agent 帶老師從零過審',
    description: 'MIT 開源 Chrome 擴充功能上架與過審避雷 Skill。',
    url: 'https://cagoooo.github.io/chrome-webstore-publish-skill/',
    tags: ['Chrome 商店', 'SKILLS', 'AI Agent'],
  };
  const prompt = buildAgentPrompt(
    {
      slug: 'chrome-webstore-publish-skill-160-guide',
      title: '#160 Chrome 商店上架避雷 Skill：把三次過審與兩次退件經驗，做成讓 AI Agent 帶老師走的開源工作流',
      toolIds: [160, 156, 87, 11],
    },
    [skillTool],
  );

  it('要求直接套用開源 Skill、不從零重寫，且動手前先與開發者對齊規格與計畫', () => {
    expect(prompt).toContain('不要從零重寫這套 Skill');
    expect(prompt).toContain('先跟我對齊規格與上架計畫');
    expect(prompt).toContain('等我確認同意再開始修改程式碼');
    expect(prompt).not.toContain('提出 2～3 個改良方向');
  });

  it('涵蓋完整 6 步工作流、體檢腳本、退件防線與憑證安全守則', () => {
    for (const key of [
      '第 0 步',
      '第 1 步',
      '第 6 步',
      'preflight_check.py',
      'cws_release.py',
      'check_store_status.py',
      'Blue Argon',
      'Yellow Argon',
      'store-baseline.json',
      '--cancel-pending',
      '個人 Gmail 帳號',
      '不公開（Unlisted）',
    ]) {
      expect(prompt).toContain(key);
    }
  });

  it('附開源儲存庫、.skill 下載檔、文章網址與工具介紹頁', () => {
    expect(prompt).toContain('https://github.com/cagoooo/chrome-webstore-publish-skill');
    expect(prompt).toContain('chrome-webstore-publish.skill');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/chrome-webstore-publish-skill-160-guide/');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/160/');
  });
});

describe('改造與擴充專用提示詞（#161 臺灣客語字音字形訓練平台）', () => {
  const hakka = {
    id: 161,
    title: '臺灣客語字音字形訓練平台（國小・國中語文競賽）',
    description: '五大腔調 2,000 題自編練習題（取材自教育部辭典）。',
    url: 'https://cagoooo.github.io/HakkaPhonics/',
    tags: ['客語字音字形', '四縣腔', '海陸腔', '大埔腔', '饒平腔', '詔安腔'],
  };
  const prompt = buildAgentPrompt(
    {
      slug: 'hakka-phonics-161-practice',
      title: '#161 臺灣客語字音字形訓練平台（國小・國中語文競賽）｜五大腔調 2,000 題、動態拼音鍵盤與 15 分鐘紙本卷',
      toolIds: [161, 159],
    },
    [hakka],
  );

  it('沿用五大腔調架構與教育部客語辭典自動驗證，不從零重寫', () => {
    expect(prompt).toContain('不要從零重寫');
    expect(prompt).toContain('?dialect=dapu');
    expect(prompt).toContain('?dialect=zhaoan');
    expect(prompt).toContain('src/data/moeHakkaEvidence.ts');
    expect(prompt).toContain('moeHakkaAlignment.test.ts');
    expect(prompt).toContain('isValidHakkaSyllable');
    expect(prompt).not.toContain('提出 2～3 個改良方向');
  });

  it('涵蓋三條改造路線、CC BY-ND 授權與原生列印紅線', () => {
    for (const key of ['路線 A', '路線 B', '路線 C', 'CC BY-ND 3.0 TW', 'window.print()', '南四縣腔', '臺灣台語', 'bb']) {
      expect(prompt).toContain(key);
    }
  });

  it('附開源原始碼、文章網址與工具介紹頁', () => {
    expect(prompt).toContain('https://github.com/cagoooo/HakkaPhonics');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/blog/hakka-phonics-161-practice/');
    expect(prompt).toContain('https://cagoooo.github.io/Akai/tool/161/');
  });
});
