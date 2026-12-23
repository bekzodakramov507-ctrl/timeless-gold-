const IDS = {
  1:'1758995115842-e90d363a640c', 2:'1758995115785-d13726ac93f0',
  3:'1638617501607-5dfb8b079ebf', 4:'1727990865600-91f8cb8b0168',
  5:'1617038260897-41a1f14a8ca0', 6:'1721807550979-6e662d370e92',
  7:'1701777892740-88419a701472', 8:'1615655114865-4cc1bda5901e',
  9:'1708220040856-131e4f86a1aa', 10:'1611107683227-e9060eccd846',
  11:'1773929345739-94db8a4ccd0c', 12:'1626784215021-2e39ccf971cd',
  13:'1605100804763-247f67b3557e', 14:'1599643478518-a784e4c4c17a',
  15:'1638617501607-5dfb8b079ebf', 16:'1727990865600-91f8cb8b0168',
  17:'1721807550979-6e662d370e92', 18:'1615655114865-4cc1bda5901e',
  19:'1617038260897-41a1f14a8ca0', 20:'1611107683227-e9060eccd846',
  21:'1758995115785-d13726ac93f0', 22:'1708220040856-131e4f86a1aa',
  23:'1773929345739-94db8a4ccd0c', 24:'1626784215021-2e39ccf971cd',
  25:'1617038260897-41a1f14a8ca0', 26:'1758995115842-e90d363a640c',
  27:'1605100804763-247f67b3557e', 28:'1638617501607-5dfb8b079ebf',
  29:'1708220040856-131e4f86a1aa', 30:'1727990865600-91f8cb8b0168',
  31:'1721807550979-6e662d370e92', 32:'1773929345739-94db8a4ccd0c',
  33:'1617038260897-41a1f14a8ca0', 34:'1611107683227-e9060eccd846',
  35:'1758995115785-d13726ac93f0', 36:'1626784215021-2e39ccf971cd'
};
const REMOTE = {};
for (const id in IDS) {
  const u = `https://images.unsplash.com/photo-${IDS[id]}?fm=jpg&q=80&w=1200&h=1200&fit=crop&auto=format`;
  REMOTE[`assets/products/p${id}-1.jpg`] = u;
  REMOTE[`assets/products/p${id}-2.jpg`] = u + '&crop=focalpoint&fp-x=.5&fp-y=.5&fp-z=2.2';
}
function tgErr(el) {
  const step = +(el.dataset.step || 0);
  if (step >= 2) return;
  if (step === 0) {
    el.dataset.step = 1;
    const remote = REMOTE[el.getAttribute('src')];
    if (remote) {
      el.src = remote;
      return;
    }
  }
  el.dataset.step = 2;
  el.src = 'fallback.svg';
}
