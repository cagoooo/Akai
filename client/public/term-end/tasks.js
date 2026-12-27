const boxes = [...document.querySelectorAll('.verify input')];
const key = 'akai-term-end-checklist-v1';
const save = document.querySelector('#save');
function update() {
  const checked = boxes.filter(input => input.checked).map(input => input.id);
  document.querySelector('#status').textContent = '已核對 ' + checked.length + ' / ' + boxes.length + ' 項';
  document.querySelector('progress').value = checked.length;
  try {
    if (checked.length) localStorage.setItem(key, JSON.stringify(checked));
    else localStorage.removeItem(key);
    save.textContent = '只在這台裝置的瀏覽器記住勾選';
  } catch {
    save.textContent = '無法儲存進度，關閉後會清除';
  }
}
try {
  const stored = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(stored)) boxes.forEach(input => { input.checked = stored.includes(input.id); });
} catch { save.textContent = '無法讀取舊進度'; }
boxes.forEach(input => input.addEventListener('change', update));
update();
document.querySelector('.actions').hidden = false;
document.querySelector('#print').onclick = () => window.print();
document.querySelector('#clear').onclick = () => {
  if (!boxes.some(input => input.checked) || !window.confirm('清除本頁的勾選進度？')) return;
  boxes.forEach(input => { input.checked = false; });
  update();
};
for (const button of document.querySelectorAll('.copy')) {
  button.hidden = false;
  button.setAttribute('aria-live', 'polite');
  button.onclick = async () => {
    const sample = button.closest('.sample').querySelector('p');
    try {
      await navigator.clipboard.writeText(sample.textContent);
      button.textContent = '已複製';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(sample);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = '請手動複製';
    }
    setTimeout(() => { button.textContent = '複製'; }, 2500);
  };
}

