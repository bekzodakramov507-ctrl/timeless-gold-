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
REMOTE['assets/products/p5-1.jpg'] = 'https://live.staticflickr.com/7395/9825951164_2dd4ea7e4d_b.jpg';
REMOTE['assets/products/p5-2.jpg'] = 'https://live.staticflickr.com/2437/5787859074_db19ee2953_b.jpg';
REMOTE['assets/products/p25-1.jpg'] = 'https://live.staticflickr.com/7089/7220038118_37d435f6e3_b.jpg';
REMOTE['assets/products/p25-2.jpg'] = 'https://live.staticflickr.com/7244/7220168868_e2ee80dddd_b.jpg';
REMOTE['assets/products/p37-1.jpg'] = 'https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg';
REMOTE['assets/products/p37-2.jpg'] = 'https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg';
REMOTE['assets/products/p38-1.jpg'] = 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg';
REMOTE['assets/products/p38-2.jpg'] = 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg';
REMOTE['assets/products/p39-1.jpg'] = 'https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg';
REMOTE['assets/products/p39-2.jpg'] = 'https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg';
REMOTE['assets/products/p40-1.jpg'] = 'https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg';
REMOTE['assets/products/p40-2.jpg'] = 'https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg';
REMOTE['assets/products/p41-1.jpg'] = 'https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg';
REMOTE['assets/products/p41-2.jpg'] = 'https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg';
REMOTE['assets/products/p42-1.jpg'] = 'https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg';
REMOTE['assets/products/p42-2.jpg'] = 'https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg';
REMOTE['assets/products/p43-1.jpg'] = 'https://live.staticflickr.com/7089/7220038118_37d435f6e3_b.jpg';
REMOTE['assets/products/p43-2.jpg'] = 'https://live.staticflickr.com/7089/7220038118_37d435f6e3_b.jpg';
REMOTE['assets/products/p44-1.jpg'] = 'https://live.staticflickr.com/7101/7215457006_57ba66cc7e_b.jpg';
REMOTE['assets/products/p44-2.jpg'] = 'https://live.staticflickr.com/7101/7215457006_57ba66cc7e_b.jpg';
REMOTE['assets/products/p45-1.jpg'] = 'https://live.staticflickr.com/5112/7220168956_bbceef5291_b.jpg';
REMOTE['assets/products/p45-2.jpg'] = 'https://live.staticflickr.com/5112/7220168956_bbceef5291_b.jpg';
REMOTE['assets/products/p46-1.jpg'] = 'https://live.staticflickr.com/7244/7220168868_e2ee80dddd_b.jpg';
REMOTE['assets/products/p46-2.jpg'] = 'https://live.staticflickr.com/7244/7220168868_e2ee80dddd_b.jpg';
REMOTE['assets/products/p47-1.jpg'] = 'https://live.staticflickr.com/7575/15970910579_52908ce826_b.jpg';
REMOTE['assets/products/p47-2.jpg'] = 'https://live.staticflickr.com/7575/15970910579_52908ce826_b.jpg';
REMOTE['assets/products/p48-1.jpg'] = 'https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg';
REMOTE['assets/products/p48-2.jpg'] = 'https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg';
REMOTE['assets/products/p49-1.jpg'] = 'https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg';
REMOTE['assets/products/p49-2.jpg'] = 'https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg';
REMOTE['assets/products/p50-1.jpg'] = 'https://live.staticflickr.com/5318/14267803467_5d2d3c63d2.jpg';
REMOTE['assets/products/p50-2.jpg'] = 'https://live.staticflickr.com/5318/14267803467_5d2d3c63d2.jpg';
REMOTE['assets/products/p51-1.jpg'] = 'https://live.staticflickr.com/2556/13009234163_e80a10f81a.jpg';
REMOTE['assets/products/p51-2.jpg'] = 'https://live.staticflickr.com/2556/13009234163_e80a10f81a.jpg';
REMOTE['assets/products/p52-1.jpg'] = 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg';
REMOTE['assets/products/p52-2.jpg'] = 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg';
REMOTE['assets/products/p53-1.jpg'] = 'https://live.staticflickr.com/7386/8917583452_1cdebb69c6.jpg';
REMOTE['assets/products/p53-2.jpg'] = 'https://live.staticflickr.com/7386/8917583452_1cdebb69c6.jpg';
REMOTE['assets/products/p54-1.jpg'] = 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjk0OS0xMzAteC5qcGc.jpg';
REMOTE['assets/products/p54-2.jpg'] = 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjk0OS0xMzAteC5qcGc.jpg';
REMOTE['assets/products/p55-1.jpg'] = 'https://live.staticflickr.com/2437/5787859074_db19ee2953_b.jpg';
REMOTE['assets/products/p55-2.jpg'] = 'https://live.staticflickr.com/2437/5787859074_db19ee2953_b.jpg';
REMOTE['assets/products/p56-1.jpg'] = 'https://live.staticflickr.com/2191/5787299639_bfd4703f18_b.jpg';
REMOTE['assets/products/p56-2.jpg'] = 'https://live.staticflickr.com/2191/5787299639_bfd4703f18_b.jpg';
REMOTE['assets/products/p57-1.jpg'] = 'https://live.staticflickr.com/5101/5787857186_600819ba28_b.jpg';
REMOTE['assets/products/p57-2.jpg'] = 'https://live.staticflickr.com/5101/5787857186_600819ba28_b.jpg';
REMOTE['assets/products/p58-1.jpg'] = 'https://live.staticflickr.com/5307/5787299461_df2b0933a1_b.jpg';
REMOTE['assets/products/p58-2.jpg'] = 'https://live.staticflickr.com/5307/5787299461_df2b0933a1_b.jpg';
REMOTE['assets/products/p59-1.jpg'] = 'https://live.staticflickr.com/5256/5511634443_a3587217de_m.jpg';
REMOTE['assets/products/p59-2.jpg'] = 'https://live.staticflickr.com/5256/5511634443_a3587217de_m.jpg';
REMOTE['assets/products/p60-1.jpg'] = 'https://live.staticflickr.com/8090/8421908605_b35ef5ae90_b.jpg';
REMOTE['assets/products/p60-2.jpg'] = 'https://live.staticflickr.com/8090/8421908605_b35ef5ae90_b.jpg';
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
