import { describe, expect, it } from 'vitest';
import { convertExternalToolLink, resolveInternalLink } from '../resolveLink';

describe('convertExternalToolLink', () => {
  it('Muse 教材的投影與實作入口不繞回介紹頁', () => {
    for (const path of ['', 'builder/']) {
      const url = 'https://cagoooo.github.io/muse-workshop/' + path;
      expect(convertExternalToolLink(url)).toBe(url);
      expect(resolveInternalLink(url)).toBe(url);
    }
  });

  it('自家工具網址改寫成工具介紹頁', () => {
    expect(convertExternalToolLink('https://cagoooo.github.io/pirls-questioncraft/')).toBe('/tool/87');
  });

  it('工具網址底下的子頁面仍改寫成工具介紹頁', () => {
    expect(convertExternalToolLink('https://cagoooo.github.io/pirls-questioncraft/quiz/')).toBe('/tool/87');
  });

  it('擴充套件下載頁是獨立資源，保留原網址（v3.6.204）', () => {
    const urls = [
      'https://cagoooo.github.io/pirls-questioncraft/extension/',
      'https://cagoooo.github.io/pirls-questioncraft/extension',
      'https://cagoooo.github.io/pirls-questioncraft/extension/#update',
      'https://cagoooo.github.io/pirls-questioncraft/extension/pirls-helper-extension.zip',
    ];
    for (const url of urls) expect(convertExternalToolLink(url)).toBe(url);
  });

  it('剛好學擴充套件教學頁與下載檔保留原網址，首頁仍改寫成工具頁（v3.6.215）', () => {
    const urls = [
      'https://cagoooo.github.io/Akailao/extension.html',
      'https://cagoooo.github.io/Akailao/extension.html#install',
      'https://cagoooo.github.io/Akailao/akailao-chrome-extension.zip',
    ];
    for (const url of urls) expect(convertExternalToolLink(url)).toBe(url);
    expect(convertExternalToolLink('https://cagoooo.github.io/Akailao/')).toBe('/tool/11');
  });

  it('名稱相近但不是 extension 路徑的網址不受例外影響', () => {
    expect(convertExternalToolLink('https://cagoooo.github.io/pirls-questioncraft/extensions-old/')).toBe('/tool/87');
  });

  it('公文自動填入小幫手的官網、練習場與 GitHub 討論頁保留原網址', () => {
    const urls = [
      'https://cagoooo.github.io/tw-school-gongwen-autofill/',
      'https://cagoooo.github.io/tw-school-gongwen-autofill/simulator/',
      'https://github.com/cagoooo/tw-school-gongwen-autofill/discussions',
    ];
    for (const url of urls) {
      expect(convertExternalToolLink(url)).toBe(url);
      expect(resolveInternalLink(url)).toBe(url);
    }
  });

  it('國語字音字形訓練平台的國中組直達連結保留原網址，主首頁仍改寫成工具頁', () => {
    const juniorUrl = 'https://cagoooo.github.io/Phonics/?level=junior';
    expect(convertExternalToolLink(juniorUrl)).toBe(juniorUrl);
    expect(resolveInternalLink(juniorUrl)).toBe(juniorUrl);
    expect(convertExternalToolLink('https://cagoooo.github.io/Phonics/')).toBe('/tool/159');
  });

  it('臺灣客語字音字形訓練平台的五大腔調直達連結保留原網址，主首頁仍改寫成工具頁', () => {
    for (const d of ['sixian', 'hailu', 'dapu', 'raoping', 'zhaoan']) {
      const url = `https://cagoooo.github.io/HakkaPhonics/?dialect=${d}`;
      expect(convertExternalToolLink(url)).toBe(url);
      expect(resolveInternalLink(url)).toBe(url);
    }
    expect(convertExternalToolLink('https://cagoooo.github.io/HakkaPhonics/')).toBe('/tool/161');
  });

  it('臺灣台語字音字形訓練平台的國小組與國中組直達連結保留原網址，主首頁仍改寫成工具頁', () => {
    for (const level of ['elementary', 'junior']) {
      const url = `https://cagoooo.github.io/TaigiPhonics/?level=${level}`;
      expect(convertExternalToolLink(url)).toBe(url);
      expect(resolveInternalLink(url)).toBe(url);
    }
    expect(convertExternalToolLink('https://cagoooo.github.io/TaigiPhonics/')).toBe('/tool/162');
  });

  it('外部網址不改寫', () => {
    expect(convertExternalToolLink('https://aistudio.google.com/apikey')).toBe('https://aistudio.google.com/apikey');
  });
});

describe('resolveInternalLink', () => {
  it('擴充套件下載頁保持外部連結', () => {
    expect(resolveInternalLink('https://cagoooo.github.io/pirls-questioncraft/extension/')).toBe('https://cagoooo.github.io/pirls-questioncraft/extension/');
  });
});
