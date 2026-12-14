import { ChapterMeta, LessonNote } from '../types/chemistry';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    shortLabel: 'Chương 1',
    title: 'Ester – Lipid',
    subtitle: 'Ester, chất béo, xà phòng và chất giặt rửa',
    lessonsRange: 'Bài 1 – Bài 2',
    examWeight: '22% đề HK1',
    summary:
      'Cấu tạo, danh pháp ester và lipid; phản ứng thủy phân trong môi trường acid/kiềm; acid béo omega-3/omega-6; cơ chế giặt rửa của xà phòng và chất giặt rửa tổng hợp.',
  },
  {
    id: 'ch2',
    shortLabel: 'Chương 2',
    title: 'Carbohydrate',
    subtitle: 'Monosaccharide, disaccharide và polysaccharide',
    lessonsRange: 'Bài 4 – Bài 6',
    examWeight: '24% đề HK1',
    summary:
      'Cấu tạo mạch hở và mạch vòng của glucose, fructose, saccharose, maltose, tinh bột (amylose/amylopectin) và cellulose; phản ứng tráng bạc, Cu(OH)₂, thủy phân và nhận biết.',
  },
  {
    id: 'ch3',
    shortLabel: 'Chương 3',
    title: 'Hợp chất chứa nitrogen',
    subtitle: 'Amine, amino acid, peptide và protein',
    lessonsRange: 'Bài 8 – Bài 10',
    examWeight: '26% đề HK1',
    summary:
      'Bậc amine, lực base, phản ứng với HNO₂ và nước Br₂; tính lưỡng tính và điện di của amino acid; phản ứng màu biuret của peptide, protein và sự đông tụ.',
  },
  {
    id: 'ch4',
    shortLabel: 'Chương 4',
    title: 'Polymer',
    subtitle: 'Đại cương và vật liệu polymer',
    lessonsRange: 'Bài 12 – Bài 13',
    examWeight: '16% đề HK1',
    summary:
      'Phân loại cấu trúc mạch, phản ứng trùng hợp và trùng ngưng; chất dẻo, composite, tơ tự nhiên/nhân tạo/tổng hợp, cao su lưu hóa và keo dán.',
  },
  {
    id: 'ch5_b15',
    shortLabel: 'Bài 15',
    title: 'Thế điện cực & Nguồn điện hóa học',
    subtitle: 'Chương 5: Pin điện và điện phân (trọng tâm Bài 15)',
    lessonsRange: 'Bài 15',
    examWeight: '12% đề HK1',
    summary:
      'Cặp oxi hóa – khử, thế điện cực chuẩn E°, quy tắc alpha, cấu tạo pin Galvani Zn–Cu, tính suất điện động chuẩn và các nguồn điện hóa học.',
  },
];

export const LESSON_NOTES: LessonNote[] = [
  // CHƯƠNG 1
  {
    id: 'ch1-b1',
    chapterId: 'ch1',
    lessonNumber: 'Bài 1',
    title: 'Ester – Lipid',
    durationMinutes: 15,
    coreConcepts: [
      'Ester đơn chức có công thức chung RCOOR′ (R là H hoặc gốc hydrocarbon; R′ là gốc hydrocarbon). Ester no, đơn chức, mạch hở có CTTQ: CₙH₂ₙO₂ (n ≥ 2).',
      'Danh pháp: Tên gốc R′ + tên gốc acid RCOO⁻ (đổi đuôi -ic thành -ate). Ví dụ: CH₃COOC₂H₅ là ethyl acetate; HCOOCH₃ là methyl formate; CH₂=CHCOOCH₃ là methyl acrylate.',
      'Tính chất vật lí: Ester không tạo được liên kết hydrogen liên phân tử nên có nhiệt độ sôi thấp hơn acid và alcohol có cùng số C hoặc phân tử khối tương đương; ít tan trong nước, nhẹ hơn nước, thường có mùi thơm dễ chịu.',
      'Phản ứng thủy phân: Trong môi trường acid là phản ứng thuận nghịch (H₂SO₄ loãng, t°). Trong môi trường kiềm (xà phòng hóa) là phản ứng một chiều, tạo muối carboxylate và alcohol (hoặc aldehyde/ketone/2 muối nếu là ester đặc biệt).',
      'Chất béo (triglyceride) là triester của glycerol (C₃H₅(OH)₃) với các acid béo (monocarboxylic acid mạch không phân nhánh, số C chẵn thường 12–24C).',
      'Acid béo không no omega-3 (như α-linolenic acid, EPA, DHA) có nối đôi C=C đầu tiên ở C số 3 tính từ đầu methyl (–CH₃); omega-6 (như linoleic acid) ở vị trí C số 6.',
    ],
    keyReactions: [
      {
        label: 'Phản ứng ester hóa (thuận nghịch)',
        equation: 'RCOOH + R′OH ⇌ RCOOR′ + H₂O',
        condition: 'H₂SO₄ đặc, đun nóng',
        note: 'H₂SO₄ đặc vừa làm xúc tác vừa hút nước giúp cân bằng chuyển dịch theo chiều thuận.',
      },
      {
        label: 'Phản ứng xà phòng hóa ester thường',
        equation: 'RCOOR′ + NaOH → RCOONa + R′OH',
        condition: 't° (phản ứng một chiều)',
      },
      {
        label: 'Thủy phân ester của phenol',
        equation: 'CH₃COOC₆H₅ + 2NaOH → CH₃COONa + C₆H₅ONa + H₂O',
        condition: 't° (tỉ lệ mol 1 : 2)',
        note: 'Tạo 2 muối và nước, không thu được alcohol.',
      },
      {
        label: 'Hydro hóa chất béo lỏng',
        equation: '(C₁₇H₃₃COO)₃C₃H₅ + 3H₂ → (C₁₇H₃₅COO)₃C₃H₅',
        condition: 'Ni, t°, p',
        note: 'Chuyển triolein (lỏng) thành tristearin (rắn) để sản xuất bơ nhân tạo.',
      },
    ],
    formulas: [
      { name: 'Methyl formate', formula: 'HCOOCH₃', molarMass: 'M = 60', note: 'Tráng bạc được do có nhóm HCOO–' },
      { name: 'Ethyl acetate', formula: 'CH₃COOC₂H₅', molarMass: 'M = 88', note: 'Dung môi phổ biến, mùi thơm' },
      { name: 'Vinyl acetate', formula: 'CH₃COOCH=CH₂', molarMass: 'M = 86', note: 'Thủy phân tạo CH₃CHO' },
      { name: 'Methyl methacrylate', formula: 'CH₂=C(CH₃)COOCH₃', molarMass: 'M = 100', note: 'Trùng hợp tạo thủy tinh hữu cơ PMMA' },
      { name: 'Tripalmitin (no, rắn)', formula: '(C₁₅H₃₁COO)₃C₃H₅', molarMass: 'M = 806', note: 'Gốc palmitic acid (15C + 1C)' },
      { name: 'Tristearin (no, rắn)', formula: '(C₁₇H₃₅COO)₃C₃H₅', molarMass: 'M = 890', note: 'Gốc stearic acid (17C + 1C)' },
      { name: 'Triolein (không no, lỏng)', formula: '(C₁₇H₃₃COO)₃C₃H₅', molarMass: 'M = 884', note: 'Có 3 liên kết π (C=C), 1 nối đôi mỗi gốc' },
      { name: 'Trilinolein (không no, lỏng)', formula: '(C₁₇H₃₁COO)₃C₃H₅', molarMass: 'M = 878', note: 'Có 6 liên kết π (C=C), 2 nối đôi mỗi gốc' },
    ],
    comparisonTable: {
      title: 'Phản ứng thủy phân các loại ester đặc biệt với NaOH',
      headers: ['Loại ester', 'Ví dụ điển hình', 'Tỉ lệ n(NaOH) : n(ester)', 'Sản phẩm hữu cơ thu được'],
      rows: [
        { criterion: 'Ester thường', values: ['CH₃COOC₂H₅', '1 : 1', 'CH₃COONa + C₂H₅OH (alcohol)'] },
        { criterion: 'Ester có –CH=CH– gắn O', values: ['CH₃COOCH=CH₂', '1 : 1', 'CH₃COONa + CH₃CHO (aldehyde)'] },
        { criterion: 'Ester có –C(R)=CH₂ gắn O', values: ['CH₃COOC(CH₃)=CH₂', '1 : 1', 'CH₃COONa + CH₃COCH₃ (ketone)'] },
        { criterion: 'Ester của phenol', values: ['CH₃COOC₆H₅', '2 : 1', 'CH₃COONa + C₆H₅ONa + H₂O'] },
      ],
    },
    examTraps: [
      'Ester có dạng HCOOR′ tham gia phản ứng tráng bạc (tỉ lệ 1 : 2 Ag) vì chứa nhóm chức aldehyde trong gốc formate.',
      'Chất béo KHÔNG phải là ester đơn chức; khi thủy phân 1 mol chất béo luôn cần tối đa 3 mol NaOH và thu được 1 mol glycerol (C₃H₅(OH)₃, M = 92).',
      'Thủy phân chất béo trong môi trường kiềm thu được xà phòng; tách xà phòng bằng cách thêm dung dịch NaCl bão hòa (muối ăn) để xà phòng nổi lên trên.',
    ],
  },
  {
    id: 'ch1-b2',
    chapterId: 'ch1',
    lessonNumber: 'Bài 2',
    title: 'Xà phòng và chất giặt rửa',
    durationMinutes: 10,
    coreConcepts: [
      'Xà phòng là hỗn hợp muối sodium hoặc potassium của các acid béo (ví dụ: C₁₅H₃₁COONa, C₁₇H₃₅COOK) cùng một số phụ gia.',
      'Chất giặt rửa tổng hợp không phải muối của acid béo nhưng có tác dụng giặt rửa tương tự xà phòng, thường là muối sodium alkylsulfate (R–OSO₃Na) hoặc sodium alkylbenzenesulfonate (R–C₆H₄–SO₃Na).',
      'Cấu tạo phân tử chất giặt rửa gồm 2 phần: Đuôi kị nước (gốc hydrocarbon mạch dài, tan trong dầu mỡ) và Đầu ưa nước (nhóm –COO⁻, –OSO₃⁻, –SO₃⁻, tan trong nước).',
      'Cơ chế tẩy rửa: Đuôi kị nước xâm nhập vào vết dầu mỡ, đầu ưa nước hướng ra ngoài nước, tạo nhũ tương và kéo vết bẩn tách khỏi bề mặt vải.',
    ],
    keyReactions: [
      {
        label: 'Điều chế xà phòng từ chất béo',
        equation: '(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃',
        condition: 'Đun nóng',
      },
      {
        label: 'Xà phòng mất tác dụng trong nước cứng',
        equation: '2C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca ↓',
        note: 'Tạo kết tủa với ion Ca²⁺, Mg²⁺ làm giảm bọt và bám cặn lên vải.',
      },
    ],
    comparisonTable: {
      title: 'So sánh Xà phòng và Chất giặt rửa tổng hợp',
      headers: ['Tiêu chí', 'Xà phòng', 'Chất giặt rửa tổng hợp'],
      rows: [
        { criterion: 'Thành phần chính', values: ['Muối Na/K của acid béo', 'Sodium alkylsulfate / alkylbenzenesulfonate'] },
        { criterion: 'Trong nước cứng (Ca²⁺, Mg²⁺)', values: ['Tạo kết tủa, giảm tác dụng', 'Không tạo kết tủa, vẫn giặt tốt'] },
        { criterion: 'Khả năng phân hủy sinh học', values: ['Dễ phân hủy, thân thiện môi trường', 'Mạch nhánh khó phân hủy hơn'] },
        { criterion: 'Nguồn nguyên liệu sản xuất', values: ['Chất béo thiên nhiên / alkane', 'Sản phẩm từ dầu mỏ'] },
      ],
    },
    examTraps: [
      'Chất giặt rửa tự nhiên (quả bồ kết, bồ hòn) chứa saponin tạo bọt làm sạch dịu nhẹ.',
      'Xà phòng dùng muối Na (xà phòng cứng/bánh) hay muối K (xà phòng mềm/lỏng), KHÔNG dùng muối Ca/Mg.',
    ],
  },

  // CHƯƠNG 2
  {
    id: 'ch2-b4',
    chapterId: 'ch2',
    lessonNumber: 'Bài 4',
    title: 'Carbohydrate · Glucose và Fructose',
    durationMinutes: 16,
    coreConcepts: [
      'Carbohydrate là hợp chất hữu cơ tạp chức, thường có công thức chung Cₙ(H₂O)ₘ. Chia thành 3 loại: Monosaccharide (glucose, fructose), Disaccharide (saccharose, maltose), Polysaccharide (tinh bột, cellulose).',
      'Glucose và fructose là đồng phân cấu tạo của nhau (C₆H₁₂O₆, M = 180). Glucose là polyhydroxy aldehyde (có 5 nhóm –OH và 1 nhóm –CHO ở mạch hở). Fructose là polyhydroxy ketone (có 5 nhóm –OH và 1 nhóm –CO– ở C2).',
      'Trong dung dịch, glucose tồn tại chủ yếu ở dạng mạch vòng 6 cạnh (α-glucose và β-glucose); fructose tồn tại chủ yếu ở dạng mạch vòng 5 cạnh và 6 cạnh.',
      'Tính chất giống nhau: Đều có nhiều nhóm –OH kề nhau nên hòa tan Cu(OH)₂ tạo dung dịch xanh lam; đều tham gia phản ứng tráng bạc (tạo 2Ag) và khử Cu(OH)₂/OH⁻ đun nóng tạo kết tủa đỏ gạch Cu₂O (vì trong môi trường kiềm, fructose chuyển hóa thuận nghịch thành glucose).',
      'Phản ứng lên men glucose tạo ethanol (C₂H₅OH) hoặc lactic acid (CH₃CH(OH)COOH).',
    ],
    keyReactions: [
      {
        label: 'Tính chất polyalcohol với Cu(OH)₂',
        equation: '2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O',
        condition: 'Nhiệt độ thường',
        note: 'Dung dịch có màu xanh lam đặc trưng.',
      },
      {
        label: 'Phản ứng với thuốc thử Tollens (tráng bạc)',
        equation: 'CH₂OH[CHOH]₄CHO + 2[Ag(NH₃)₂]OH → CH₂OH[CHOH]₄COONH₄ + 2Ag↓ + 3NH₃ + H₂O',
        condition: 'Đun nóng nhẹ',
        note: 'Cả glucose và fructose đều cho kết tủa Ag với tỉ lệ 1 : 2.',
      },
      {
        label: 'Phản ứng phân biệt glucose với fructose (nước Br₂)',
        equation: 'CH₂OH[CHOH]₄CHO + Br₂ + H₂O → CH₂OH[CHOH]₄COOH + 2HBr',
        note: 'Glucose làm mất màu nước bromine (tạo gluconic acid); fructose KHÔNG làm mất màu nước bromine.',
      },
      {
        label: 'Lên men rượu từ glucose',
        equation: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑',
        condition: 'Enzyme',
      },
    ],
    comparisonTable: {
      title: 'So sánh nhanh Glucose và Fructose',
      headers: ['Thuốc thử / Tính chất', 'Glucose (đường nho)', 'Fructose (đường mật ong)'],
      rows: [
        { criterion: 'Nhóm chức mạch hở', values: ['5 nhóm –OH và 1 nhóm –CHO', '5 nhóm –OH và 1 nhóm –CO–'] },
        { criterion: 'Cu(OH)₂ ở nhiệt độ thường', values: ['Dung dịch xanh lam', 'Dung dịch xanh lam'] },
        { criterion: 'Thuốc thử Tollens / Cu(OH)₂, t°', values: ['Có Ag↓ / Cu₂O↓ đỏ gạch', 'Có Ag↓ / Cu₂O↓ đỏ gạch'] },
        { criterion: 'Nước bromine (Br₂)', values: ['Làm mất màu nước Br₂', 'Không làm mất màu nước Br₂'] },
        { criterion: 'Cộng H₂ (Ni, t°)', values: ['Tạo sorbitol (C₆H₁₄O₆)', 'Tạo sorbitol (C₆H₁₄O₆)'] },
      ],
    },
    examTraps: [
      'Cẩn thận bẫy kinh điển: Thuốc thử Tollens KHÔNG phân biệt được glucose và fructose vì trong môi trường kiềm, fructose chuyển hóa thành glucose nên cả hai đều tráng bạc.',
      'Để phân biệt glucose và fructose, phải dùng nước bromine (Br₂): chỉ glucose làm mất màu.',
      'Glucose có nồng độ trong máu người bình thường khoảng 4,4 – 7,2 mmol/L (tương đương 80 – 130 mg/dL).',
    ],
  },
  {
    id: 'ch2-b5',
    chapterId: 'ch2',
    lessonNumber: 'Bài 5',
    title: 'Saccharose và Maltose',
    durationMinutes: 12,
    coreConcepts: [
      'Saccharose và maltose đều là disaccharide có công thức phân tử C₁₂H₂₂O₁₁ (M = 342).',
      'Saccharose cấu tạo từ 1 đơn vị α-glucose và 1 đơn vị β-fructose liên kết qua nguyên tử O giữa C1(glucose) và C2(fructose) — gọi là liên kết α-1,2-glycoside. Không còn nhóm –OH hemiacetal tự do nên KHÔNG thể mở vòng.',
      'Maltose cấu tạo từ 2 đơn vị α-glucose liên kết qua nguyên tử O giữa C1 và C4 (liên kết α-1,4-glycoside). Còn 1 nhóm –OH hemiacetal tự do nên CÓ thể mở vòng tạo nhóm –CHO.',
      'Cả hai đều có nhiều nhóm –OH kề nhau nên hòa tan Cu(OH)₂ ở nhiệt độ thường tạo dung dịch xanh lam.',
      'Thủy phân trong môi trường acid hoặc enzyme: Saccharose tạo 1 glucose + 1 fructose; Maltose tạo 2 glucose.',
    ],
    keyReactions: [
      {
        label: 'Thủy phân saccharose',
        equation: 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)',
        condition: 'H⁺ hoặc enzyme sucrase, t°',
      },
      {
        label: 'Thủy phân maltose',
        equation: 'C₁₂H₂₂O₁₁ + H₂O → 2C₆H₁₂O₆ (glucose)',
        condition: 'H⁺ hoặc enzyme maltase, t°',
      },
    ],
    comparisonTable: {
      title: 'Phân biệt Saccharose và Maltose',
      headers: ['Tính chất', 'Saccharose (đường mía)', 'Maltose (đường mạch nha)'],
      rows: [
        { criterion: 'Đơn vị cấu tạo', values: ['1 α-glucose + 1 β-fructose', '2 α-glucose'] },
        { criterion: 'Liên kết glycoside', values: ['α-1,2-glycoside', 'α-1,4-glycoside'] },
        { criterion: 'Khả năng mở vòng', values: ['Không mở vòng', 'Mở vòng tạo nhóm –CHO'] },
        { criterion: 'Thuốc thử Tollens / Cu(OH)₂, t°', values: ['Không phản ứng', 'Có phản ứng (2Ag↓ / Cu₂O↓)'] },
        { criterion: 'Làm mất màu nước Br₂', values: ['Không', 'Có'] },
      ],
    },
    examTraps: [
      'Saccharose không có phản ứng tráng bạc trực tiếp, nhưng dung dịch thu được sau khi thủy phân saccharose bằng acid (rồi trung hòa bằng kiềm) lại cho phản ứng tráng bạc (tạo 4Ag cho 1 mol saccharose ban đầu).',
      'Maltose có nhóm –OH hemiacetal ở gốc glucose thứ hai nên vừa có tính chất của polyalcohol, vừa có tính chất của aldehyde.',
    ],
  },
  {
    id: 'ch2-b6',
    chapterId: 'ch2',
    lessonNumber: 'Bài 6',
    title: 'Tinh bột và Cellulose',
    durationMinutes: 14,
    coreConcepts: [
      'Tinh bột và cellulose đều là polysaccharide có công thức chung (C₆H₁₀O₅)ₙ (mắt xích C₆H₁₀O₅ có M = 162), nhưng KHÔNG phải đồng phân của nhau vì giá trị n và cấu trúc khác nhau.',
      'Tinh bột gồm 2 thành phần: Amylose (mạch không phân nhánh, các gốc α-glucose nối với nhau bằng liên kết α-1,4-glycoside, cuộn xoắn lò xo) và Amylopectin (mạch phân nhánh, chứa liên kết α-1,4 và α-1,6-glycoside).',
      'Cellulose gồm các gốc β-glucose nối với nhau bằng liên kết β-1,4-glycoside tạo mạch dài không phân nhánh, xếp song song thành bó sợi bền chắc.',
      'Mỗi mắt xích cellulose có 3 nhóm –OH tự do: viết gọn là [C₆H₇O₂(OH)₃]ₙ.',
      'Tinh bột tác dụng với dung dịch I₂ tạo hợp chất màu xanh tím (nhờ cấu trúc xoắn của amylose hấp phụ I₂). Cellulose không tan trong nước và các dung môi thông thường, nhưng tan được trong nước Schweizer ([Cu(NH₃)₄](OH)₂).',
    ],
    keyReactions: [
      {
        label: 'Thủy phân tinh bột hoặc cellulose',
        equation: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (glucose)',
        condition: 'H⁺ hoặc enzyme, t°',
      },
      {
        label: 'Phản ứng tạo cellulose trinitrate (thuốc súng không khói)',
        equation: '[C₆H₇O₂(OH)₃]ₙ + 3nHNO₃ → [C₆H₇O₂(ONO₂)₃]ₙ + 3nH₂O',
        condition: 'H₂SO₄ đặc, t°',
        note: 'Mỗi mắt xích cellulose trinitrate có phân tử khối M = 297.',
      },
    ],
    examTraps: [
      'Tinh bột và cellulose KHÔNG tham gia phản ứng tráng bạc và KHÔNG hòa tan Cu(OH)₂ ở nhiệt độ thường.',
      'Khi đun nóng hồ tinh bột + I₂ thấy mất màu xanh tím, để nguội lại xuất hiện màu xanh tím trở lại.',
      'Cellulose phản ứng với HNO₃ đặc/H₂SO₄ đặc là phản ứng ester hóa vô cơ (tạo nhóm nitrate –ONO₂, không phải hợp chất nitro).',
    ],
  },

  // CHƯƠNG 3
  {
    id: 'ch3-b8',
    chapterId: 'ch3',
    lessonNumber: 'Bài 8',
    title: 'Amine',
    durationMinutes: 14,
    coreConcepts: [
      'Amine được tạo thành khi thay thế một hay nhiều nguyên tử H trong NH₃ bằng gốc hydrocarbon. Bậc của amine là số gốc hydrocarbon liên kết trực tiếp với nguyên tử N (bậc I: R–NH₂, bậc II: R–NH–R′, bậc III: R–N(R′)R″).',
      'Phân loại: Alkylamine (nguyên tử N gắn với gốc alkyl, ví dụ CH₃NH₂) và Arylamine (nguyên tử N gắn trực tiếp với vòng benzene, ví dụ aniline C₆H₅NH₂).',
      'Danh pháp thay thế: Tên hydrocarbon (bỏ e) + vị trí nhóm amine + amine. Ví dụ: CH₃NH₂ (methanamine), CH₃CH₂NH₂ (ethanamine), CH₃NHCH₂CH₃ (N-methylethanamine), C₆H₅NH₂ (benzenamine / aniline).',
      'Tính chất vật lí: Methylamine, dimethylamine, trimethylamine, ethylamine là chất khí ở điều kiện thường, mùi khai khó chịu, tan nhiều trong nước. Aniline là chất lỏng, không màu (để lâu trong không khí bị oxi hóa chuyển màu nâu đen), ít tan trong nước, độc.',
      'Tính base: Alkylamine có tính base mạnh hơn NH₃ (làm quỳ tím hóa xanh, phenolphthalein hóa hồng). Arylamine như aniline có tính base rất yếu (yếu hơn NH₃, KHÔNG làm đổi màu quỳ tím hay phenolphthalein).',
    ],
    keyReactions: [
      {
        label: 'Tính base tác dụng với acid',
        equation: 'CH₃NH₂ + HCl → CH₃NH₃Cl (methylammonium chloride)',
        note: 'Aniline ít tan trong nước nhưng tan tốt trong dung dịch HCl tạo C₆H₅NH₃Cl.',
      },
      {
        label: 'Methylamine/Ethylamine tạo phức với Cu(OH)₂',
        equation: 'Cu(OH)₂ + 4CH₃NH₂ → [Cu(CH₃NH₂)₄](OH)₂',
        note: 'Tạo dung dịch phức màu xanh lam (tương tự NH₃).',
      },
      {
        label: 'Alkylamine bậc I tác dụng với HNO₂',
        equation: 'CH₃CH₂NH₂ + HONO → CH₃CH₂OH + N₂↑ + H₂O',
        condition: 'NaNO₂ + HCl, nhiệt độ thường',
      },
      {
        label: 'Aniline tác dụng với HNO₂ ở nhiệt độ thấp (0–5°C)',
        equation: 'C₆H₅NH₂ + HONO + HCl → [C₆H₅N₂]⁺Cl⁻ + 2H₂O',
        condition: '0 – 5°C (tạo muối diazonium)',
      },
      {
        label: 'Phản ứng thế ở vòng thơm của aniline',
        equation: 'C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr',
        note: 'Tạo kết tủa trắng 2,4,6-tribromoaniline ngay ở nhiệt độ thường (dùng nhận biết aniline).',
      },
    ],
    examTraps: [
      'Cẩn thận xác định bậc amine: CH₃CH(NH₂)CH₃ là amine bậc I (vì N chỉ gắn với 1 gốc isopropyl), KHÔNG phải bậc II!',
      'So sánh lực base trong nước: (CH₃)₂NH > CH₃NH₂ > NH₃ > C₆H₅NH₂ (arylamine luôn yếu hơn NH₃ do cặp e của N liên hợp vào vòng benzene).',
      'Để rửa lọ đựng aniline, dùng dung dịch HCl để chuyển aniline thành muối tan, sau đó tráng lại bằng nước sạch.',
    ],
  },
  {
    id: 'ch3-b9',
    chapterId: 'ch3',
    lessonNumber: 'Bài 9',
    title: 'Amino acid và Peptide',
    durationMinutes: 16,
    coreConcepts: [
      'Amino acid là hợp chất hữu cơ tạp chức chứa đồng thời nhóm amino (–NH₂) và nhóm carboxyl (–COOH). Các amino acid thiên nhiên cấu tạo nên protein đều là α-amino acid.',
      'Ở trạng thái rắn và trong dung dịch trung tính, amino acid tồn tại chủ yếu ở dạng ion lưỡng cực: H₃N⁺–R–COO⁻. Vì vậy chúng là chất rắn kết tinh, nhiệt độ nóng chảy cao, dễ tan trong nước.',
      'Tính chất điện di: Mỗi amino acid có giá trị pI (điểm đẳng điện). Khi pH < pI: tồn tại dạng cation, di chuyển về cực âm (–). Khi pH > pI: tồn tại dạng anion, di chuyển về cực dương (+). Khi pH = pI: không di chuyển.',
      'Tính lưỡng tính: Amino acid tác dụng được với cả acid mạnh (HCl) và base mạnh (NaOH). Ngoài ra còn tham gia phản ứng ester hóa nhóm –COOH (với alcohol/HCl khí) và phản ứng trùng ngưng (như ε-aminocaproic acid tạo tơ capron).',
      'Peptide được tạo thành từ các đơn vị α-amino acid nối với nhau qua liên kết peptide (–CO–NH–). Số liên kết peptide trong mạch hở gồm k gốc là (k − 1).',
    ],
    formulas: [
      { name: 'Glycine (Gly)', formula: 'H₂N–CH₂–COOH', molarMass: 'M = 75', note: '2C, pI ≈ 6,0, quỳ tím không đổi màu' },
      { name: 'Alanine (Ala)', formula: 'CH₃–CH(NH₂)–COOH', molarMass: 'M = 89', note: '3C, pI ≈ 6,0, quỳ tím không đổi màu' },
      { name: 'Valine (Val)', formula: '(CH₃)₂CH–CH(NH₂)–COOH', molarMass: 'M = 117', note: '5C, pI ≈ 6,0, quỳ tím không đổi màu' },
      { name: 'Glutamic acid (Glu)', formula: 'HOOC–[CH₂]₂–CH(NH₂)–COOH', molarMass: 'M = 147', note: '2 –COOH, 1 –NH₂; pI ≈ 3,2; quỳ hóa ĐỎ' },
      { name: 'Lysine (Lys)', formula: 'H₂N–[CH₂]₄–CH(NH₂)–COOH', molarMass: 'M = 146', note: '1 –COOH, 2 –NH₂; pI ≈ 9,7; quỳ hóa XANH' },
    ],
    keyReactions: [
      {
        label: 'Tính lưỡng tính của glycine',
        equation: 'H₂NCH₂COOH + HCl → ClH₃NCH₂COOH  |  H₂NCH₂COOH + NaOH → H₂NCH₂COONa + H₂O',
      },
      {
        label: 'Thủy phân peptide (trong acid hoặc kiềm)',
        equation: 'H₂N–CH₂–CO–NH–CH(CH₃)–COOH + H₂O → Gly + Ala',
        condition: 'H⁺ hoặc OH⁻, t° (hoặc enzyme)',
      },
      {
        label: 'Phản ứng màu biuret (phân biệt dipeptide và tripeptide trở lên)',
        equation: 'Peptide (≥ 3 gốc α-amino acid) + Cu(OH)₂/OH⁻ → Phức màu tím',
        note: 'Dipeptide (chỉ có 1 liên kết –CO–NH–) KHÔNG cho phản ứng màu biuret!',
      },
    ],
    examTraps: [
      'Cẩn thận chiều gọi tên peptide: luôn đọc từ đầu N (còn nhóm –NH₂ tự do) đến đầu C (còn nhóm –COOH tự do). Ví dụ Gly–Ala khác với Ala–Gly.',
      'Dipeptide KHÔNG có phản ứng màu biuret (phải từ tripeptide trở lên, tức có từ 2 liên kết peptide trở lên).',
      'Đề bài điện di hay cho hỗn hợp Gly (pI ≈ 6,0), Glu (pI ≈ 3,2), Lys (pI ≈ 9,7) ở pH = 6,0: khi đó Gly đứng yên, Glu mang điện tích âm (về cực dương +), Lys mang điện tích dương (về cực âm –).',
    ],
  },
  {
    id: 'ch3-b10',
    chapterId: 'ch3',
    lessonNumber: 'Bài 10',
    title: 'Protein và Enzyme',
    durationMinutes: 10,
    coreConcepts: [
      'Protein là hợp chất cao phân tử cấu tạo từ một hay nhiều chuỗi polypeptide. Protein đơn giản chỉ gồm các gốc α-amino acid (albumin, fibroin); protein phức tạp chứa thêm thành phần phi protein (nucleic acid, heme trong hemoglobin).',
      'Phân loại theo hình dạng: Protein hình sợi (keratin ở tóc/móng, collagen ở da/gân, fibroin ở tơ tằm) không tan trong nước; Protein hình cầu (albumin lòng trắng trứng, hemoglobin trong máu) tan trong nước tạo dung dịch keo.',
      'Sự đông tụ protein: Dưới tác dụng của nhiệt độ cao, acid, kiềm hoặc muối kim loại nặng (Cu²⁺, Pb²⁺, Hg²⁺), protein bị biến tính và kết tủa (ví dụ luộc trứng, làm riêu cua, làm đậu phụ).',
      'Enzyme phần lớn là các protein đóng vai trò xúc tác sinh học: có tính chọn lọc cao (mỗi enzyme chỉ xúc tác cho một hoặc một số phản ứng nhất định) và hiệu suất xúc tác rất lớn.',
    ],
    keyReactions: [
      {
        label: 'Phản ứng màu biuret của protein',
        equation: 'Protein + Cu(OH)₂ / OH⁻ → Hợp chất phức màu tím đặc trưng',
      },
      {
        label: 'Phản ứng của protein với HNO₃ đặc',
        equation: 'Protein + HNO₃ đặc → Kết tủa màu vàng',
        note: 'Do phản ứng nitro hóa vòng thơm của các gốc amino acid như tyrosine, phenylalanine.',
      },
    ],
    examTraps: [
      'Lòng trắng trứng (albumin) phản ứng với Cu(OH)₂ trong kiềm tạo màu tím (biuret), KHÔNG phải xanh lam như glucose.',
      'Khi bị ngộ độc muối kim loại nặng (Pb²⁺, Hg²⁺), người ta thường cho uống lòng trắng trứng hoặc sữa để protein kết tủa giữ lại ion kim loại nặng.',
    ],
  },

  // CHƯƠNG 4
  {
    id: 'ch4-b12',
    chapterId: 'ch4',
    lessonNumber: 'Bài 12',
    title: 'Đại cương về Polymer',
    durationMinutes: 12,
    coreConcepts: [
      'Polymer là những hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ (mắt xích) liên kết với nhau tạo nên. Phân tử nhỏ ban đầu tạo nên polymer gọi là monomer.',
      'Phân loại theo cấu trúc mạch: Mạch không phân nhánh (PE, PVC, amylose, cellulose, cao su thiên nhiên), Mạch phân nhánh (amylopectin, glycogen), Mạng không gian (cao su lưu hóa, nhựa bakelite/PPF).',
      'Tính chất vật lí: Đa số là chất rắn, không bay hơi, không có nhiệt độ nóng chảy xác định (nóng chảy ở một khoảng nhiệt độ). Nhựa nhiệt dẻo (PE, PP, PVC) khi đun nóng mềm ra và tái chế được; nhựa nhiệt rắn (PPF) không nóng chảy khi đun nóng mà bị phân hủy.',
      'Phản ứng hóa học gồm 3 loại: (1) Giữ nguyên mạch polymer (ví dụ PVC + Cl₂, PVA thủy phân –OCOCH₃ thành –OH); (2) Cắt mạch polymer (thủy phân tinh bột/cellulose/nylon/protein, nhiệt phân PS tạo styrene); (3) Tăng mạch polymer (lưu hóa cao su tạo cầu nối disulfide –S–S–).',
      'Điều chế: Trùng hợp (monomer có liên kết bội C=C hoặc vòng kém bền như caprolactam) và Trùng ngưng (monomer có ít nhất 2 nhóm chức có khả năng phản ứng tạo liên kết và giải phóng phân tử nhỏ như H₂O).',
    ],
    keyReactions: [
      {
        label: 'Phản ứng trùng hợp tổng hợp PVC',
        equation: 'nCH₂=CHCl → (–CH₂–CHCl–)ₙ',
        condition: 't°, p, xt',
      },
      {
        label: 'Phản ứng trùng ngưng tổng hợp Nylon-6,6',
        equation: 'nH₂N[CH₂]₆NH₂ + nHOOC[CH₂]₄COOH → (–HN[CH₂]₆NH–CO[CH₂]₄CO–)ₙ + 2nH₂O',
        condition: 't°, p, xt',
      },
    ],
    examTraps: [
      'Phân biệt Polymer trùng hợp vs trùng ngưng: Capron (polycaproamide) có thể điều chế cả bằng trùng hợp caprolactam lẫn trùng ngưng ε-aminocaproic acid.',
      'Thủy tinh hữu cơ PMMA điều chế bằng phản ứng TRÙNG HỢP methyl methacrylate (không phải trùng ngưng!).',
      'Tơ visco và tơ cellulose acetate thuộc loại tơ bán tổng hợp (nhân tạo), KHÔNG phải tơ tổng hợp hoàn toàn.',
    ],
  },
  {
    id: 'ch4-b13',
    chapterId: 'ch4',
    lessonNumber: 'Bài 13',
    title: 'Vật liệu Polymer',
    durationMinutes: 14,
    coreConcepts: [
      'Chất dẻo: Gồm polymer nền + chất độn, chất hóa dẻo. Các chất dẻo thông dụng: PE, PP, PVC, PS, PMMA (thủy tinh hữu cơ), PPF (nhựa phenol-formaldehyde). Cần hạn chế rác thải nhựa và vi nhựa.',
      'Vật liệu composite: Gồm vật liệu nền (polymer nhiệt dẻo hoặc nhiệt rắn) + vật liệu cốt (sợi thủy tinh, sợi carbon, bột đá...) giúp tăng độ bền cơ học, nhẹ, chống ăn mòn.',
      'Tơ: Polymer hình sợi dài và mảnh, bền chắc. Chia làm 3 loại: Tơ tự nhiên (bông, len, tơ tằm); Tơ bán tổng hợp/nhân tạo (visco, cellulose acetate); Tơ tổng hợp (polyamide như nylon-6,6, capron và tơ nitron/olon từ acrylonitrile).',
      'Cao su: Có tính đàn hồi. Cao su thiên nhiên là polyisoprene cấu hình cis-(1,4). Cao su tổng hợp gồm: cao su buna (từ buta-1,3-diene), buna-S (đồng trùng hợp với styrene), buna-N (đồng trùng hợp với acrylonitrile), cao su chloroprene, cao su isoprene.',
      'Keo dán tổng hợp: Tạo màng mỏng kết dính bền vững giữa hai bề mặt (nhựa vá săm từ cao su thiên nhiên hòa tan trong dung môi hữu cơ, keo dán epoxy gồm 2 thành phần, keo poly(urea-formaldehyde)).',
    ],
    keyReactions: [
      {
        label: 'Tổng hợp tơ nitron (olon)',
        equation: 'nCH₂=CH–CN → (–CH₂–CH(CN)–)ₙ',
        condition: 't°, p, xt',
      },
      {
        label: 'Tổng hợp thủy tinh hữu cơ (PMMA)',
        equation: 'nCH₂=C(CH₃)COOCH₃ → (–CH₂–C(CH₃)(COOCH₃)–)ₙ',
        condition: 't°, p, xt',
      },
      {
        label: 'Đồng trùng hợp tạo cao su buna-S',
        equation: 'nCH₂=CH–CH=CH₂ + nC₆H₅CH=CH₂ → (–CH₂–CH=CH–CH₂–CH(C₆H₅)–CH₂–)ₙ',
        condition: 't°, p, xt (Na)',
      },
    ],
    comparisonTable: {
      title: 'Tổng hợp các Polymer trọng tâm thi Học kì I',
      headers: ['Tên vật liệu / Polymer', 'Monomer ban đầu', 'Phương pháp điều chế', 'Phân loại & Tính chất đặc trưng'],
      rows: [
        { criterion: 'PE / PP / PVC / PS', values: ['Ethylene / Propylene / Vinyl chloride / Styrene', 'Trùng hợp', 'Chất dẻo (nhiệt dẻo)'] },
        { criterion: 'Thủy tinh hữu cơ (PMMA)', values: ['Methyl methacrylate', 'Trùng hợp', 'Chất dẻo trong suốt, không vỡ'] },
        { criterion: 'Tơ nitron (olon)', values: ['Acrylonitrile (CH₂=CH–CN)', 'Trùng hợp', 'Tơ tổng hợp, giữ nhiệt tốt'] },
        { criterion: 'Tơ nylon-6,6', values: ['Hexamethylenediamine + Adipic acid', 'Trùng ngưng', 'Tơ polyamide (kém bền trong acid/kiềm)'] },
        { criterion: 'Cao su buna-S / buna-N', values: ['Buta-1,3-diene + Styrene / Acrylonitrile', 'Đồng trùng hợp', 'Cao su tổng hợp (buna-N chống dầu tốt)'] },
        { criterion: 'Tơ visco, cellulose acetate', values: ['Xuất phát từ cellulose', 'Chế biến hóa học', 'Tơ bán tổng hợp (nhân tạo)'] },
      ],
    },
    examTraps: [
      'Tơ tằm và len (protein) có liên kết –CO–NH–; Nylon-6,6 và capron (polyamide) cũng có liên kết –CO–NH– → đều KÉM BỀN khi giặt bằng xà phòng có độ kiềm cao hoặc trong môi trường acid.',
      'Cao su thiên nhiên và cao su buna đều có liên kết đôi C=C trong mạch nên làm mất màu nước bromine và phản ứng được với HCl.',
    ],
  },

  // CHƯƠNG 5 - BÀI 15
  {
    id: 'ch5-b15',
    chapterId: 'ch5_b15',
    lessonNumber: 'Bài 15',
    title: 'Thế điện cực và Nguồn điện hóa học',
    durationMinutes: 16,
    coreConcepts: [
      'Cặp oxi hóa – khử: Dạng oxi hóa (Mⁿ⁺) và dạng khử (M) của cùng một nguyên tố kim loại tạo thành cặp oxi hóa – khử Mⁿ⁺/M (ví dụ Cu²⁺/Cu, Zn²⁺/Zn, Ag⁺/Ag, Fe³⁺/Fe²⁺).',
      'Thế điện cực chuẩn (E°): Đo ở điều kiện chuẩn (nồng độ ion kim loại 1 M, áp suất khí 1 bar, nhiệt độ 25°C = 298 K) so với điện cực hydrogen chuẩn (E°(2H⁺/H₂) = 0,00 V).',
      'Ý nghĩa giá trị E°: E° càng lớn thì tính oxi hóa của dạng oxi hóa càng mạnh và tính khử của dạng khử càng yếu. Kim loại có E° < 0 (như Mg, Zn, Fe) đẩy được H₂ ra khỏi dung dịch acid HCl/H₂SO₄ loãng.',
      'Quy tắc α (alpha): Cho 2 cặp Oxh₁/Kh₁ và Oxh₂/Kh₂ với E°₁ < E°₂. Phản ứng tự xảy ra theo chiều: Oxh₂ + Kh₁ → Kh₂ + Oxh₁ (chất oxi hóa mạnh hơn tác dụng với chất khử mạnh hơn tạo ra chất oxi hóa yếu hơn và chất khử yếu hơn).',
      'Pin Galvani (ví dụ pin Zn–Cu): Anode (cực âm –): thanh Zn nhúng trong ZnSO₄ 1M, xảy ra quá trình OXI HÓA (Zn → Zn²⁺ + 2e), khối lượng thanh Zn giảm. Cathode (cực dương +): thanh Cu nhúng trong CuSO₄ 1M, xảy ra quá trình KHỬ (Cu²⁺ + 2e → Cu), khối lượng thanh Cu tăng.',
      'Chiều dòng electron đi qua dây dẫn ngoài từ Anode (–) sang Cathode (+). Cầu muối (chứa KCl hoặc KNO₃ bão hòa) giúp dẫn ion, khép kín mạch điện và trung hòa điện tích hai dung dịch.',
      'Suất điện động chuẩn của pin điện hóa: E°_pin = E°_cathode − E°_anode = E°(+) − E°(−). Với pin Zn–Cu: E°_pin = +0,34 − (−0,76) = 1,10 V.',
    ],
    keyReactions: [
      {
        label: 'Quá trình tại Anode (–) của pin Zn–Cu',
        equation: 'Zn(s) → Zn²⁺(aq) + 2e',
        note: 'Quá trình oxi hóa (khối lượng điện cực Zn giảm dần).',
      },
      {
        label: 'Quá trình tại Cathode (+) của pin Zn–Cu',
        equation: 'Cu²⁺(aq) + 2e → Cu(s)',
        note: 'Quá trình khử (khối lượng điện cực Cu tăng dần, màu xanh CuSO₄ nhạt dần).',
      },
      {
        label: 'Phản ứng tổng quát trong pin Zn–Cu',
        equation: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
        note: 'E°_pin = +0,34 − (−0,76) = 1,10 V.',
      },
    ],
    comparisonTable: {
      title: 'Bảng thế điện cực chuẩn một số cặp hay gặp (25°C)',
      headers: ['Cặp Oxh/Kh', 'E° (V)', 'Ghi chú ứng dụng'],
      rows: [
        { criterion: 'Mg²⁺/Mg', values: ['−2,37 V', 'Kim loại hoạt động mạnh, khử H⁺ rất dễ'] },
        { criterion: 'Al³⁺/Al', values: ['−1,66 V', 'Đẩy được Zn, Fe, Cu khỏi dung dịch muối'] },
        { criterion: 'Zn²⁺/Zn', values: ['−0,76 V', 'Anode trong pin Zn–Cu'] },
        { criterion: 'Fe²⁺/Fe', values: ['−0,44 V', 'Fe tác dụng HCl tạo muối Fe²⁺'] },
        { criterion: 'Ni²⁺/Ni', values: ['−0,26 V', 'Đẩy được H₂ khỏi acid loãng'] },
        { criterion: '2H⁺/H₂', values: ['0,00 V', 'Điện cực hydrogen chuẩn (mốc so sánh)'] },
        { criterion: 'Cu²⁺/Cu', values: ['+0,34 V', 'Không tác dụng HCl; Cathode trong pin Zn–Cu'] },
        { criterion: 'Fe³⁺/Fe²⁺', values: ['+0,77 V', 'Fe³⁺ oxi hóa được Cu thành Cu²⁺ (E° lớn hơn +0,34 V)'] },
        { criterion: 'Ag⁺/Ag', values: ['+0,80 V', 'Ag⁺ oxi hóa được Fe²⁺ thành Fe³⁺'] },
      ],
    },
    examTraps: [
      'Nhớ đúng cực của pin Galvani (khác với bình điện phân): Trong PIN ĐIỆN HÓA, Anode là cực ÂM (–) xảy ra oxi hóa; Cathode là cực DƯƠNG (+) xảy ra khử.',
      'Công thức tính E°_pin = E°_lớn − E°_nhỏ = E°_cathode − E°_anode (không nhân hệ số cân bằng vào E°!).',
      'Nguồn điện hóa học: Pin nhiên liệu (H₂–O₂) thân thiện môi trường (chỉ tạo H₂O); pin Li-ion nhẹ, mật độ năng lượng cao dùng cho điện thoại/xe điện; acquy chì nặng, dùng khởi động ô tô/xe máy và chứa chì độc hại.',
    ],
  },
];
