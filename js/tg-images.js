const IDS = {
  1: "1758995115842-e90d363a640c",
  2: "1758995115785-d13726ac93f0",
  3: "1638617501607-5dfb8b079ebf",
  4: "1727990865600-91f8cb8b0168",
  5: "1617038260897-41a1f14a8ca0",
  6: "1721807550979-6e662d370e92",
  7: "1701777892740-88419a701472",
  8: "1615655114865-4cc1bda5901e",
  9: "1708220040856-131e4f86a1aa",
  10: "1611107683227-e9060eccd846",
  11: "1773929345739-94db8a4ccd0c",
  12: "1626784215021-2e39ccf971cd",
  13: "1605100804763-247f67b3557e",
  14: "1599643478518-a784e4c4c17a",
  15: "1638617501607-5dfb8b079ebf",
  16: "1727990865600-91f8cb8b0168",
  17: "1721807550979-6e662d370e92",
  18: "1615655114865-4cc1bda5901e",
  19: "1617038260897-41a1f14a8ca0",
  20: "1611107683227-e9060eccd846",
  21: "1758995115785-d13726ac93f0",
  22: "1708220040856-131e4f86a1aa",
  23: "1773929345739-94db8a4ccd0c",
  24: "1626784215021-2e39ccf971cd",
  25: "1617038260897-41a1f14a8ca0",
  26: "1758995115842-e90d363a640c",
  27: "1605100804763-247f67b3557e",
  28: "1638617501607-5dfb8b079ebf",
  29: "1708220040856-131e4f86a1aa",
  30: "1727990865600-91f8cb8b0168",
  31: "1721807550979-6e662d370e92",
  32: "1773929345739-94db8a4ccd0c",
  33: "1617038260897-41a1f14a8ca0",
  34: "1611107683227-e9060eccd846",
  35: "1758995115785-d13726ac93f0",
  36: "1626784215021-2e39ccf971cd",
};
const REMOTE = {};
for (const id in IDS) {
  const u = `https://images.unsplash.com/photo-${IDS[id]}?fm=jpg&q=80&w=1200&h=1200&fit=crop&auto=format`;
  REMOTE[`assets/products/p${id}-1.jpg`] = u;
  REMOTE[`assets/products/p${id}-2.jpg`] =
    u + "&crop=focalpoint&fp-x=.5&fp-y=.5&fp-z=2.2";
}
REMOTE["assets/products/p5-1.jpg"] =
  "https://live.staticflickr.com/7395/9825951164_2dd4ea7e4d_b.jpg";
REMOTE["assets/products/p5-2.jpg"] =
  "https://live.staticflickr.com/2437/5787859074_db19ee2953_b.jpg";
REMOTE["assets/products/p25-1.jpg"] =
  "https://live.staticflickr.com/7089/7220038118_37d435f6e3_b.jpg";
REMOTE["assets/products/p25-2.jpg"] =
  "https://live.staticflickr.com/7244/7220168868_e2ee80dddd_b.jpg";
REMOTE["assets/products/p37-1.jpg"] =
  "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
REMOTE["assets/products/p37-2.jpg"] =
  "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
REMOTE["assets/products/p38-1.jpg"] =
  "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg";
REMOTE["assets/products/p38-2.jpg"] =
  "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg";
REMOTE["assets/products/p39-1.jpg"] =
  "https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg";
REMOTE["assets/products/p39-2.jpg"] =
  "https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg";
REMOTE["assets/products/p40-1.jpg"] =
  "https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg";
REMOTE["assets/products/p40-2.jpg"] =
  "https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg";
REMOTE["assets/products/p41-1.jpg"] =
  "https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg";
REMOTE["assets/products/p41-2.jpg"] =
  "https://live.staticflickr.com/8418/8707982736_ae16711b93.jpg";
REMOTE["assets/products/p42-1.jpg"] =
  "https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg";
REMOTE["assets/products/p42-2.jpg"] =
  "https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg";
REMOTE["assets/products/p43-1.jpg"] =
  "https://live.staticflickr.com/7089/7220038118_37d435f6e3_b.jpg";
REMOTE["assets/products/p43-2.jpg"] =
  "https://live.staticflickr.com/7089/7220038118_37d435f6e3_b.jpg";
REMOTE["assets/products/p44-1.jpg"] =
  "https://live.staticflickr.com/7101/7215457006_57ba66cc7e_b.jpg";
REMOTE["assets/products/p44-2.jpg"] =
  "https://live.staticflickr.com/7101/7215457006_57ba66cc7e_b.jpg";
REMOTE["assets/products/p45-1.jpg"] =
  "https://live.staticflickr.com/5112/7220168956_bbceef5291_b.jpg";
REMOTE["assets/products/p45-2.jpg"] =
  "https://live.staticflickr.com/5112/7220168956_bbceef5291_b.jpg";
REMOTE["assets/products/p46-1.jpg"] =
  "https://live.staticflickr.com/7244/7220168868_e2ee80dddd_b.jpg";
REMOTE["assets/products/p46-2.jpg"] =
  "https://live.staticflickr.com/7244/7220168868_e2ee80dddd_b.jpg";
REMOTE["assets/products/p47-1.jpg"] =
  "https://live.staticflickr.com/7575/15970910579_52908ce826_b.jpg";
REMOTE["assets/products/p47-2.jpg"] =
  "https://live.staticflickr.com/7575/15970910579_52908ce826_b.jpg";
REMOTE["assets/products/p48-1.jpg"] =
  "https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg";
REMOTE["assets/products/p48-2.jpg"] =
  "https://live.staticflickr.com/65535/49061903418_c09e2e6a8e.jpg";
REMOTE["assets/products/p49-1.jpg"] =
  "https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg";
REMOTE["assets/products/p49-2.jpg"] =
  "https://live.staticflickr.com/1696/23818626354_ee396e96e2_b.jpg";
REMOTE["assets/products/p50-1.jpg"] =
  "https://live.staticflickr.com/5318/14267803467_5d2d3c63d2.jpg";
REMOTE["assets/products/p50-2.jpg"] =
  "https://live.staticflickr.com/5318/14267803467_5d2d3c63d2.jpg";
REMOTE["assets/products/p51-1.jpg"] =
  "https://live.staticflickr.com/2556/13009234163_e80a10f81a.jpg";
REMOTE["assets/products/p51-2.jpg"] =
  "https://live.staticflickr.com/2556/13009234163_e80a10f81a.jpg";
REMOTE["assets/products/p52-1.jpg"] =
  "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg";
REMOTE["assets/products/p52-2.jpg"] =
  "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEwL21ldDI0Mjk5MC1pbWFnZS5qcGc.jpg";
REMOTE["assets/products/p53-1.jpg"] =
  "https://live.staticflickr.com/7386/8917583452_1cdebb69c6.jpg";
REMOTE["assets/products/p53-2.jpg"] =
  "https://live.staticflickr.com/7386/8917583452_1cdebb69c6.jpg";
REMOTE["assets/products/p54-1.jpg"] =
  "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjk0OS0xMzAteC5qcGc.jpg";
REMOTE["assets/products/p54-2.jpg"] =
  "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjk0OS0xMzAteC5qcGc.jpg";
REMOTE["assets/products/p55-1.jpg"] =
  "https://live.staticflickr.com/2437/5787859074_db19ee2953_b.jpg";
REMOTE["assets/products/p55-2.jpg"] =
  "https://live.staticflickr.com/2437/5787859074_db19ee2953_b.jpg";
REMOTE["assets/products/p56-1.jpg"] =
  "https://live.staticflickr.com/2191/5787299639_bfd4703f18_b.jpg";
REMOTE["assets/products/p56-2.jpg"] =
  "https://live.staticflickr.com/2191/5787299639_bfd4703f18_b.jpg";
REMOTE["assets/products/p57-1.jpg"] =
  "https://live.staticflickr.com/5101/5787857186_600819ba28_b.jpg";
REMOTE["assets/products/p57-2.jpg"] =
  "https://live.staticflickr.com/5101/5787857186_600819ba28_b.jpg";
REMOTE["assets/products/p58-1.jpg"] =
  "https://live.staticflickr.com/5307/5787299461_df2b0933a1_b.jpg";
REMOTE["assets/products/p58-2.jpg"] =
  "https://live.staticflickr.com/5307/5787299461_df2b0933a1_b.jpg";
REMOTE["assets/products/p43-1.jpg"] =
  "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
REMOTE["assets/products/p43-2.jpg"] =
  "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
REMOTE["assets/products/p44-1.jpg"] =
  "https://live.staticflickr.com/7295/27252711666_abec386fb7_b.jpg";
REMOTE["assets/products/p44-2.jpg"] =
  "https://live.staticflickr.com/7295/27252711666_abec386fb7_b.jpg";
REMOTE["assets/products/p45-1.jpg"] =
  "https://live.staticflickr.com/7298/16354476099_a0a81b9d32.jpg";
REMOTE["assets/products/p45-2.jpg"] =
  "https://live.staticflickr.com/7298/16354476099_a0a81b9d32.jpg";
REMOTE["assets/products/p46-1.jpg"] =
  "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
REMOTE["assets/products/p46-2.jpg"] =
  "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
REMOTE["assets/products/p47-1.jpg"] =
  "https://live.staticflickr.com/4331/36721420305_473d866b30_b.jpg";
REMOTE["assets/products/p47-2.jpg"] =
  "https://live.staticflickr.com/4331/36721420305_473d866b30_b.jpg";
REMOTE["assets/products/p48-1.jpg"] =
  "https://live.staticflickr.com/8427/7702475350_d9c387c418_b.jpg";
REMOTE["assets/products/p48-2.jpg"] =
  "https://live.staticflickr.com/8427/7702475350_d9c387c418_b.jpg";
for (let ringId = 59; ringId <= 108; ringId++) {
  REMOTE[`assets/products/p${ringId}-1.jpg`] =
    "https://live.staticflickr.com/5659/23447746236_04a54ff3ab_b.jpg";
  REMOTE[`assets/products/p${ringId}-2.jpg`] =
    "https://live.staticflickr.com/7295/27252711666_abec386fb7_b.jpg";
}
for (let id = 114; id <= 132; id++) {
  const seed = [
    "jewelry",
    "gold",
    "diamond",
    "ring",
    "earrings",
    "necklace",
    "bracelet",
    "bangle",
    "pendant",
  ][id % 9];
  const url = `https://images.unsplash.com/photo-${
    [
      "1605100804763-247f67b3557e",
      "1535633302705-22fb65d9dfe1",
      "1617038220319-276d3cfab638",
      "1611591437281-460bfbe1220a",
      "1573408301185-9146fe634ad0",
      "1599643478518-a784e4c4c17a",
      "1603561596112-db6c4f3ef0cf",
      "1599643477877-530eb83abc8e",
      "1617038260897-41a1f14a8ca0",
      "1627292441194-7a74c4a8f0d1",
      "1611652022419-a9419f74343d",
      "1611085583191-a3b181a88401",
      "1515562141207-7a88fb7ce338",
      "1588444837495-c6cfeb53f32d",
      "1596944924616-7b38e7cfac36",
      "1576020799627-aeac4d0e9c9b",
      "1598560917505-59a3ad559071",
      "1619119069152-a2b331eb392a",
      "1589987606926-9d7f0b87bf3e",
    ][(id - 114) % 19]
  }?fm=jpg&q=82&w=1200&h=1200&fit=crop&auto=format&${seed}`;
  REMOTE[`assets/products/p${id}-1.jpg`] = url;
  REMOTE[`assets/products/p${id}-2.jpg`] =
    url + "&crop=focalpoint&fp-x=.5&fp-y=.5&fp-z=2.15";
}
REMOTE["assets/products/p59-1.jpg"] =
  "https://live.staticflickr.com/5256/5511634443_a3587217de_m.jpg";
REMOTE["assets/products/p59-2.jpg"] =
  "https://live.staticflickr.com/5256/5511634443_a3587217de_m.jpg";
REMOTE["assets/products/p60-1.jpg"] =
  "https://live.staticflickr.com/8090/8421908605_b35ef5ae90_b.jpg";
REMOTE["assets/products/p60-2.jpg"] =
  "https://live.staticflickr.com/8090/8421908605_b35ef5ae90_b.jpg";

const NEW_JEWELRY_IMAGES = [
  "1617038220319-276d3cfab638",
  "1605100804763-247f67b3557e",
  "1611591437281-460bfbe1220a",
  "1573408301185-9146fe634ad0",
  "1599643478518-a784e4c4c17a",
  "1603561596112-db6c4f3ef0cf",
  "1599643477877-530eb83abc8e",
  "1617038260897-41a1f14a8ca0",
  "1627292441194-7a74c4a8f0d1",
  "1611652022419-a9419f74343d",
  "1611085583191-a3b181a88401",
  "1515562141207-7a88fb7ce338",
  "1588444837495-c6cfeb53f32d",
  "1596944924616-7b38e7cfac36",
  "1576020799627-aeac4d0e9c9b",
  "1598560917505-59a3ad559071",
  "1619119069152-a2b331eb392a",
  "1589987606926-9d7f0b87bf3e",
  "1535633302705-22fb65d9dfe1",
  "1617038220319-276d3cfab638",
  "1605100804763-247f67b3557e",
  "1611591437281-460bfbe1220a",
  "1573408301185-9146fe634ad0",
  "1599643478518-a784e4c4c17a",
];
for (let id = 200; id <= 223; id++) {
  const photo = NEW_JEWELRY_IMAGES[id - 200];
  const url = `https://images.unsplash.com/photo-${photo}?fm=jpg&q=86&w=1200&h=1200&fit=crop&auto=format`;
  REMOTE[`assets/products/p${id}-1.jpg`] = url;
  REMOTE[`assets/products/p${id}-2.jpg`] =
    url + "&crop=focalpoint&fp-x=.5&fp-y=.5&fp-z=2.15";
}

const STABLE_PRODUCT_IMAGES = [
  "assets/products/p1-1.jpg",
  "assets/products/p2-1.jpg",
  "assets/products/p3-1.jpg",
  "assets/products/p6-1.jpg",
  "assets/products/p15-1.jpg",
  "assets/products/p20-1.jpg",
];
for (const id of [9, 10, 11, 14, 17, 21, 22, 28, 29, 39, 100, 102, 103, 111]) {
  const stable =
    STABLE_PRODUCT_IMAGES[
      [9, 10, 11, 14, 17, 21, 22, 28, 29, 39, 100, 102, 103, 111].indexOf(id) %
        STABLE_PRODUCT_IMAGES.length
    ];
  REMOTE[`assets/products/p${id}-1.jpg`] = stable;
  REMOTE[`assets/products/p${id}-2.jpg`] = stable;
}

function tgErr(el) {
  const step = +(el.dataset.step || 0);
  if (step >= 2) return;

  if (step === 0) {
    el.dataset.step = 1;
    const remote = REMOTE[el.getAttribute("src")];
    if (remote) {
      el.src = remote;
      return;
    }
  }

  el.dataset.step = 2;
  el.src = "img/hero-ring.jpg";
}
