import { ChapterId } from '../types/chemistry';

export interface MindmapNode {
  id: string;
  label: string;
  detail?: string;
  children?: MindmapNode[];
}

export interface ChapterMindmap {
  chapterId: ChapterId;
  title: string;
  root: MindmapNode;
}

export const CHAPTER_MINDMAPS: ChapterMindmap[] = [
  {
    chapterId: 'ch1',
    title: 'Chương 1: Ester – Lipid',
    root: {
      id: 'm1-root',
      label: 'CHƯƠNG 1: ESTER – LIPID (Bài 1 – Bài 2)',
      children: [
        {
          id: 'm1-ester',
          label: '1. Ester (RCOOR′)',
          children: [
            {
              id: 'm1-ester-ct',
              label: 'Khái niệm & Danh pháp',
              children: [
                { id: 'm1-1', label: 'Thay nhóm –OH ở –COOH của carboxylic acid bằng –OR′ (R′ ≠ H)' },
                { id: 'm1-2', label: 'Ester no, đơn chức, mạch hở: CₙH₂ₙO₂ (n ≥ 2)' },
                { id: 'm1-3', label: 'Tên gọi: Tên gốc R′ + tên gốc acid RCOO⁻ (đuôi -ate). VD: CH₃COOC₂H₅ → ethyl acetate' },
              ],
            },
            {
              id: 'm1-ester-vl',
              label: 'Tính chất vật lí',
              children: [
                { id: 'm1-4', label: 'Không có liên kết H liên phân tử → t° sôi thấp hơn acid và alcohol tương ứng' },
                { id: 'm1-5', label: 'Ít tan trong nước, nhẹ hơn nước, có mùi thơm đặc trưng (hoa quả)' },
              ],
            },
            {
              id: 'm1-ester-hh',
              label: 'Tính chất hóa học & Điều chế',
              children: [
                { id: 'm1-6', label: 'Thủy phân trong acid (thuận nghịch): RCOOR′ + H₂O ⇌ RCOOH + R′OH (H₂SO₄, t°)' },
                { id: 'm1-7', label: 'Xà phòng hóa (kiềm, 1 chiều): RCOOR′ + NaOH → RCOONa + R′OH' },
                { id: 'm1-8', label: 'Trường hợp đặc biệt: HCOOR′ (tráng bạc); CH₃COOCH=CH₂ + NaOH → muối + CH₃CHO; CH₃COOC₆H₅ + 2NaOH → 2 muối + H₂O' },
                { id: 'm1-9', label: 'Điều chế: RCOOH + R′OH ⇌ RCOOR′ + H₂O (H₂SO₄ đặc, t°)' },
              ],
            },
          ],
        },
        {
          id: 'm1-lipid',
          label: '2. Lipid & Chất béo',
          children: [
            {
              id: 'm1-10',
              label: 'Chất béo = Triester của glycerol C₃H₅(OH)₃ với acid béo: (RCOO)₃C₃H₅',
            },
            {
              id: 'm1-11',
              label: '4 chất béo trọng tâm',
              children: [
                { id: 'm1-11a', label: 'No, rắn: Tripalmitin (C₁₅H₃₁COO)₃C₃H₅ (M=806) · Tristearin (C₁₇H₃₅COO)₃C₃H₅ (M=890)' },
                { id: 'm1-11b', label: 'Không no, lỏng: Triolein (C₁₇H₃₃COO)₃C₃H₅ (M=884, 3 C=C) · Trilinolein (C₁₇H₃₁COO)₃C₃H₅ (M=878, 6 C=C)' },
              ],
            },
            {
              id: 'm1-12',
              label: 'Acid béo Omega-3 & Omega-6: Liên kết đôi C=C đầu tiên ở C3 hoặc C6 tính từ đầu –CH₃' },
            {
              id: 'm1-13',
              label: 'Phản ứng: Thủy phân (tạo glycerol), cộng H₂ (lỏng → rắn), oxi hóa bởi O₂ (ôi thiu)' },
          ],
        },
        {
          id: 'm1-soap',
          label: '3. Xà phòng & Chất giặt rửa',
          children: [
            { id: 'm1-14', label: 'Cấu tạo chung: Đầu ưa nước (phân cực) + Đuôi kị nước (gốc hydrocarbon dài)' },
            { id: 'm1-15', label: 'Xà phòng: Muối Na/K của acid béo → Tạo kết tủa Ca²⁺, Mg²⁺ trong nước cứng; dễ phân hủy sinh học' },
            { id: 'm1-16', label: 'Chất giặt rửa tổng hợp: R–OSO₃Na, R–C₆H₄–SO₃Na → Dùng tốt trong nước cứng' },
          ],
        },
      ],
    },
  },
  {
    chapterId: 'ch2',
    title: 'Chương 2: Carbohydrate',
    root: {
      id: 'm2-root',
      label: 'CHƯƠNG 2: CARBOHYDRATE (Bài 4 – Bài 6)',
      children: [
        {
          id: 'm2-mono',
          label: '1. Monosaccharide: Glucose & Fructose (C₆H₁₂O₆, M = 180)',
          children: [
            { id: 'm2-1', label: 'Glucose: 5 nhóm –OH + 1 nhóm –CHO (vòng 6 cạnh α/β-glucose)' },
            { id: 'm2-2', label: 'Fructose: 5 nhóm –OH + 1 nhóm –CO– ở C2 (vòng 5 và 6 cạnh)' },
            {
              id: 'm2-3',
              label: 'Tính chất giống nhau',
              children: [
                { id: 'm2-3a', label: '+ Cu(OH)₂ (t° thường) → Dung dịch xanh lam (polyalcohol)' },
                { id: 'm2-3b', label: '+ Tollens [Ag(NH₃)₂]OH → 2Ag↓; + Cu(OH)₂/OH⁻, t° → Cu₂O↓ đỏ gạch' },
                { id: 'm2-3c', label: '+ H₂ (Ni, t°) → Sorbitol (C₆H₁₄O₆)' },
              ],
            },
            { id: 'm2-4', label: 'Phân biệt: Nước Br₂ → Glucose làm mất màu (tạo gluconic acid); Fructose KHÔNG mất màu' },
            { id: 'm2-5', label: 'Lên men glucose: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑' },
          ],
        },
        {
          id: 'm2-di',
          label: '2. Disaccharide: Saccharose & Maltose (C₁₂H₂₂O₁₁, M = 342)',
          children: [
            {
              id: 'm2-6',
              label: 'Saccharose (đường mía)',
              children: [
                { id: 'm2-6a', label: 'Cấu tạo: α-glucose + β-fructose qua liên kết α-1,2-glycoside' },
                { id: 'm2-6b', label: 'Không mở vòng → KHÔNG tráng bạc, KHÔNG mất màu Br₂; hòa tan Cu(OH)₂ → xanh lam' },
                { id: 'm2-6c', label: 'Thủy phân (H⁺/enzyme) → 1 glucose + 1 fructose' },
              ],
            },
            {
              id: 'm2-7',
              label: 'Maltose (đường mạch nha)',
              children: [
                { id: 'm2-7a', label: 'Cấu tạo: 2 α-glucose qua liên kết α-1,4-glycoside (còn 1 –OH hemiacetal)' },
                { id: 'm2-7b', label: 'Mở vòng được → CÓ tráng bạc (2Ag), mất màu Br₂, hòa tan Cu(OH)₂' },
                { id: 'm2-7c', label: 'Thủy phân → 2 glucose' },
              ],
            },
          ],
        },
        {
          id: 'm2-poly',
          label: '3. Polysaccharide: Tinh bột & Cellulose ((C₆H₁₀O₅)ₙ, M mắt xích = 162)',
          children: [
            {
              id: 'm2-8',
              label: 'Tinh bột',
              children: [
                { id: 'm2-8a', label: 'Amylose (mạch không phân nhánh, α-1,4-glycoside, xoắn lò xo) + Amylopectin (phân nhánh, α-1,4 và α-1,6)' },
                { id: 'm2-8b', label: 'Hồ tinh bột + I₂ → màu xanh tím; thủy phân hoàn toàn → glucose' },
              ],
            },
            {
              id: 'm2-9',
              label: 'Cellulose',
              children: [
                { id: 'm2-9a', label: 'Mạch không phân nhánh gồm β-glucose qua liên kết β-1,4-glycoside; dạng [C₆H₇O₂(OH)₃]ₙ' },
                { id: 'm2-9b', label: 'Tan trong nước Schweizer [Cu(NH₃)₄](OH)₂; + 3nHNO₃ đặc (H₂SO₄ đặc) → cellulose trinitrate (M=297n)' },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    chapterId: 'ch3',
    title: 'Chương 3: Hợp chất chứa nitrogen',
    root: {
      id: 'm3-root',
      label: 'CHƯƠNG 3: HỢP CHẤT CHỨA NITROGEN (Bài 8 – Bài 10)',
      children: [
        {
          id: 'm3-amine',
          label: '1. Amine',
          children: [
            { id: 'm3-1', label: 'Bậc amine = số gốc hydrocarbon gắn trực tiếp vào N (Bậc I: RNH₂, II: RNHR′, III: RNR′R″)' },
            { id: 'm3-2', label: 'Lực base: (CH₃)₂NH > CH₃NH₂ > NH₃ > C₆H₅NH₂ (aniline không đổi màu quỳ)' },
            {
              id: 'm3-3',
              label: 'Phản ứng đặc trưng',
              children: [
                { id: 'm3-3a', label: '+ Acid (HCl) → muối ammonium (tan)' },
                { id: 'm3-3b', label: 'CH₃NH₂ / C₂H₅NH₂ + Cu(OH)₂ → dung dịch phức xanh lam' },
                { id: 'm3-3c', label: 'Alkylamine bậc I + HNO₂ → R–OH + N₂↑; Aniline + HNO₂ (0–5°C) → muối diazonium' },
                { id: 'm3-3d', label: 'Aniline + 3Br₂ → 2,4,6-tribromoaniline (kết tủa trắng)' },
              ],
            },
          ],
        },
        {
          id: 'm3-aa',
          label: '2. Amino acid & Peptide',
          children: [
            { id: 'm3-4', label: 'Cấu tạo tạp chức (–NH₂ và –COOH), tồn tại dạng ion lưỡng cực H₃N⁺–R–COO⁻ (rắn, t°nc cao)' },
            { id: 'm3-5', label: '5 chất trọng tâm: Gly (75, pI≈6) · Ala (89, pI≈6) · Val (117, pI≈6) · Lys (146, quỳ xanh, pI≈9,7) · Glu (147, quỳ đỏ, pI≈3,2)' },
            { id: 'm3-6', label: 'Điện di: pH < pI → cation (về cực âm –); pH > pI → anion (về cực dương +); pH = pI → đứng yên' },
            { id: 'm3-7', label: 'Tính lưỡng tính (+ HCl và + NaOH), ester hóa, trùng ngưng (ε-aminocaproic acid)' },
            { id: 'm3-8', label: 'Peptide: k gốc α-amino acid nối bằng (k−1) liên kết –CO–NH–; từ tripeptide trở lên có phản ứng màu biuret (màu tím)' },
          ],
        },
        {
          id: 'm3-pro',
          label: '3. Protein & Enzyme',
          children: [
            { id: 'm3-9', label: 'Hình sợi (keratin, fibroin: không tan) vs Hình cầu (albumin, hemoglobin: tan tạo dd keo)' },
            { id: 'm3-10', label: 'Đông tụ bởi nhiệt, acid, kiềm, muối kim loại nặng; Biuret → màu tím; + HNO₃ đặc → kết tủa vàng' },
            { id: 'm3-11', label: 'Enzyme: xúc tác sinh học có tính chọn lọc và hiệu suất rất cao' },
          ],
        },
      ],
    },
  },
  {
    chapterId: 'ch4',
    title: 'Chương 4: Polymer',
    root: {
      id: 'm4-root',
      label: 'CHƯƠNG 4: POLYMER (Bài 12 – Bài 13)',
      children: [
        {
          id: 'm4-gen',
          label: '1. Đại cương Polymer',
          children: [
            { id: 'm4-1', label: 'Mạch không phân nhánh (PE, PVC, cellulose) · Phân nhánh (amylopectin) · Mạng không gian (cao su lưu hóa, PPF)' },
            { id: 'm4-2', label: 'Phản ứng hóa học: Giữ nguyên mạch (PVC + Cl₂) · Cắt mạch (thủy phân, nhiệt phân) · Tăng mạch (lưu hóa –S–S–)' },
            { id: 'm4-3', label: 'Điều chế: Trùng hợp (có C=C hoặc vòng caprolactam) vs Trùng ngưng (≥ 2 nhóm chức, tách H₂O)' },
          ],
        },
        {
          id: 'm4-mat',
          label: '2. Vật liệu Polymer',
          children: [
            { id: 'm4-4', label: 'Chất dẻo: PE, PP, PVC, PS, PMMA (thủy tinh hữu cơ, trùng hợp), PPF (nhiệt rắn) & Vật liệu composite (nền + cốt)' },
            {
              id: 'm4-5',
              label: 'Tơ (3 nhóm)',
              children: [
                { id: 'm4-5a', label: 'Tự nhiên: bông, len, tơ tằm' },
                { id: 'm4-5b', label: 'Bán tổng hợp (nhân tạo): tơ visco, cellulose acetate' },
                { id: 'm4-5c', label: 'Tổng hợp: nylon-6,6 (trùng ngưng), capron, nitron/olon (trùng hợp acrylonitrile)' },
              ],
            },
            { id: 'm4-6', label: 'Cao su: Thiên nhiên (cis-polyisoprene) · Tổng hợp (Buna, Buna-S, Buna-N, chloroprene)' },
            { id: 'm4-7', label: 'Keo dán tổng hợp: nhựa vá săm, keo epoxy, poly(urea-formaldehyde)' },
          ],
        },
      ],
    },
  },
  {
    chapterId: 'ch5_b15',
    title: 'Bài 15: Thế điện cực & Nguồn điện hóa học',
    root: {
      id: 'm5-root',
      label: 'BÀI 15: THẾ ĐIỆN CỰC VÀ NGUỒN ĐIỆN HÓA HỌC',
      children: [
        {
          id: 'm5-e0',
          label: '1. Cặp oxi hóa – khử & Thế điện cực chuẩn (E°)',
          children: [
            { id: 'm5-1', label: 'Điều kiện chuẩn: C_ion = 1 M, P_khí = 1 bar, T = 25°C (298 K); mốc E°(2H⁺/H₂) = 0,00 V' },
            { id: 'm5-2', label: 'Ý nghĩa E°: E° càng lớn → tính oxi hóa dạng Oxh càng mạnh, tính khử dạng Kh càng yếu' },
            { id: 'm5-3', label: 'Quy tắc α: Oxh(E° lớn) + Kh(E° nhỏ) → Kh(E° lớn) + Oxh(E° nhỏ)' },
          ],
        },
        {
          id: 'm5-pin',
          label: '2. Pin điện hóa (Pin Galvani Zn–Cu)',
          children: [
            { id: 'm5-4', label: 'Anode (cực âm –): Zn → Zn²⁺ + 2e (quá trình oxi hóa, thanh Zn tan dần)' },
            { id: 'm5-5', label: 'Cathode (cực dương +): Cu²⁺ + 2e → Cu (quá trình khử, thanh Cu dày lên)' },
            { id: 'm5-6', label: 'Dòng electron: từ Anode (–) → Cathode (+) qua dây dẫn' },
            { id: 'm5-7', label: 'Cầu muối (KCl / KNO₃): dẫn ion, khép kín mạch và trung hòa điện tích hai dung dịch' },
            { id: 'm5-8', label: 'Suất điện động chuẩn: E°_pin = E°_cathode − E°_anode = +0,34 − (−0,76) = 1,10 V' },
          ],
        },
        {
          id: 'm5-src',
          label: '3. Một số nguồn điện hóa học phổ biến',
          children: [
            { id: 'm5-9', label: 'Pin nhiên liệu (H₂–O₂): hiệu suất cao, thân thiện môi trường (chỉ tạo H₂O)' },
            { id: 'm5-10', label: 'Pin Li-ion: nhẹ, mật độ năng lượng cao, sạc lại được (điện thoại, xe điện)' },
            { id: 'm5-11', label: 'Acquy chì: dùng khởi động động cơ, giá rẻ nhưng nặng và chứa chì độc hại' },
          ],
        },
      ],
    },
  },
];

export function mindmapNodeToText(node: MindmapNode, prefix = '', isLast = true, isRoot = true): string {
  const lines: string[] = [];
  if (isRoot) {
    lines.push(node.label);
  } else {
    lines.push(`${prefix}${isLast ? '└── ' : '├── '}${node.label}`);
  }
  const children = node.children ?? [];
  const nextPrefix = isRoot ? '' : `${prefix}${isLast ? '    ' : '│   '}`;
  children.forEach((child, idx) => {
    lines.push(mindmapNodeToText(child, nextPrefix, idx === children.length - 1, false));
  });
  return lines.join('\n');
}
