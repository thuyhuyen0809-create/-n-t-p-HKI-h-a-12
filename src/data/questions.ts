import { McqQuestion, ShortAnswerQuestion, TrueFalseQuestion } from '../types/chemistry';

export const MCQ_QUESTIONS: McqQuestion[] = [
  // CHƯƠNG 1: Ester - Lipid
  {
    id: 'mcq-1',
    chapterId: 'ch1',
    level: 'Nhận biết',
    prompt: 'Tên gọi của ester có công thức cấu tạo CH₃COOC₂H₅ là',
    options: ['methyl acetate.', 'ethyl acetate.', 'ethyl formate.', 'propyl acetate.'],
    correctIndex: 1,
    explanation:
      'Gốc alcohol R′ là C₂H₅– (ethyl), gốc acid CH₃COO⁻ là acetate. Vậy tên gọi là ethyl acetate.',
  },
  {
    id: 'mcq-2',
    chapterId: 'ch1',
    level: 'Nhận biết',
    prompt: 'Chất béo là triester của acid béo với alcohol nào sau đây?',
    options: ['Ethylene glycol.', 'Methanol.', 'Glycerol.', 'Ethanol.'],
    correctIndex: 2,
    explanation: 'Chất béo (triglyceride) là triester của glycerol (C₃H₅(OH)₃) với các acid béo.',
  },
  {
    id: 'mcq-3',
    chapterId: 'ch1',
    level: 'Thông hiểu',
    prompt: 'Ester nào sau đây khi tác dụng với dung dịch NaOH dư đun nóng thu được hai muối và nước?',
    options: ['CH₃COOCH=CH₂.', 'CH₃COOC₆H₅.', 'HCOOC₂H₅.', 'CH₂=CHCOOCH₃.'],
    correctIndex: 1,
    explanation:
      'CH₃COOC₆H₅ (phenyl acetate) là ester của phenol nên tác dụng với NaOH theo tỉ lệ 1 : 2 tạo ra CH₃COONa, C₆H₅ONa và H₂O.',
  },
  {
    id: 'mcq-4',
    chapterId: 'ch1',
    level: 'Thông hiểu',
    prompt: 'Thủy phân hoàn toàn vinyl acetate (CH₃COOCH=CH₂) bằng dung dịch NaOH đun nóng thu được sản phẩm hữu cơ gồm',
    options: [
      'CH₃COONa và CH₂=CHOH.',
      'CH₃COONa và CH₃CHO.',
      'CH₃COOH và CH₃CHO.',
      'HCOONa và CH₃COCH₃.',
    ],
    correctIndex: 1,
    explanation:
      'Gốc alcohol không no CH₂=CH–OH kém bền chuyển vị ngay thành aldehyde CH₃CHO. Sản phẩm là CH₃COONa và CH₃CHO.',
  },
  {
    id: 'mcq-5',
    chapterId: 'ch1',
    level: 'Thông hiểu',
    prompt: 'Trong số các chất: (1) CH₃COOH, (2) HCOOCH₃, (3) C₂H₅OH, chất có nhiệt độ sôi thấp nhất là',
    options: ['(1) CH₃COOH.', '(2) HCOOCH₃.', '(3) C₂H₅OH.', 'Cả (2) và (3) bằng nhau.'],
    correctIndex: 1,
    explanation:
      'HCOOCH₃ (M = 60) không có liên kết hydrogen liên phân tử nên nhiệt độ sôi thấp hơn hẳn C₂H₅OH (M = 46) và CH₃COOH (M = 60).',
  },
  {
    id: 'mcq-6',
    chapterId: 'ch1',
    level: 'Nhận biết',
    prompt: 'Phát biểu nào sau đây đúng về xà phòng và chất giặt rửa tổng hợp?',
    options: [
      'Xà phòng giặt rửa tốt trong nước cứng chứa nhiều ion Ca²⁺, Mg²⁺.',
      'Chất giặt rửa tổng hợp thường là muối sodium hoặc potassium của acid béo.',
      'Phân tử chất giặt rửa đều gồm một đầu ưa nước gắn với một đuôi kị nước.',
      'Xà phòng không có khả năng phân hủy sinh học trong tự nhiên.',
    ],
    correctIndex: 2,
    explanation:
      'Mọi chất giặt rửa (cả xà phòng và chất giặt rửa tổng hợp) đều có cấu tạo gồm đầu ưa nước và đuôi kị nước. Xà phòng bị mất tác dụng trong nước cứng vì tạo kết tủa với Ca²⁺, Mg²⁺.',
  },

  // CHƯƠNG 2: Carbohydrate
  {
    id: 'mcq-7',
    chapterId: 'ch2',
    level: 'Nhận biết',
    prompt: 'Carbohydrate nào sau đây thuộc loại monosaccharide?',
    options: ['Saccharose.', 'Maltose.', 'Fructose.', 'Cellulose.'],
    correctIndex: 2,
    explanation: 'Glucose và fructose (C₆H₁₂O₆) là monosaccharide; saccharose và maltose là disaccharide; tinh bột và cellulose là polysaccharide.',
  },
  {
    id: 'mcq-8',
    chapterId: 'ch2',
    level: 'Thông hiểu',
    prompt: 'Thuốc thử nào sau đây dùng để phân biệt dung dịch glucose và dung dịch fructose?',
    options: [
      'Dung dịch Cu(OH)₂ ở nhiệt độ thường.',
      'Thuốc thử Tollens ([Ag(NH₃)₂]OH).',
      'Nước bromine (Br₂).',
      'Cu(OH)₂/NaOH đun nóng.',
    ],
    correctIndex: 2,
    explanation:
      'Glucose làm mất màu nước bromine do có nhóm –CHO oxi hóa thành gluconic acid; fructose không phản ứng với nước Br₂. Thuốc thử Tollens và Cu(OH)₂ đều cho hiện tượng giống nhau với cả hai chất.',
  },
  {
    id: 'mcq-9',
    chapterId: 'ch2',
    level: 'Thông hiểu',
    prompt: 'Chất nào sau đây thuộc loại disaccharide nhưng KHÔNG có phản ứng tráng bạc?',
    options: ['Glucose.', 'Maltose.', 'Saccharose.', 'Tinh bột.'],
    correctIndex: 2,
    explanation:
      'Saccharose (C₁₂H₂₂O₁₁) cấu tạo từ α-glucose và β-fructose qua liên kết α-1,2-glycoside nên không còn nhóm –OH hemiacetal tự do để mở vòng, do đó không tráng bạc.',
  },
  {
    id: 'mcq-10',
    chapterId: 'ch2',
    level: 'Nhận biết',
    prompt: 'Amylose trong tinh bột được tạo thành từ nhiều đơn vị α-glucose nối với nhau bằng liên kết nào?',
    options: ['α-1,4-glycoside.', 'β-1,4-glycoside.', 'α-1,6-glycoside.', 'α-1,2-glycoside.'],
    correctIndex: 0,
    explanation:
      'Amylose có mạch không phân nhánh gồm các gốc α-glucose nối với nhau qua liên kết α-1,4-glycoside. (Amylopectin có thêm α-1,6-glycoside ở chỗ phân nhánh; cellulose dùng β-1,4-glycoside).',
  },
  {
    id: 'mcq-11',
    chapterId: 'ch2',
    level: 'Thông hiểu',
    prompt: 'Cho các chất: glucose, saccharose, maltose, cellulose. Số chất hòa tan được Cu(OH)₂ ở nhiệt độ thường tạo dung dịch màu xanh lam là',
    options: ['1.', '2.', '3.', '4.'],
    correctIndex: 2,
    explanation:
      'Glucose, saccharose và maltose đều có nhiều nhóm –OH kề nhau nên hòa tan Cu(OH)₂ tạo dung dịch xanh lam (3 chất). Cellulose không phản ứng.',
  },

  // CHƯƠNG 3: Hợp chất chứa nitrogen
  {
    id: 'mcq-12',
    chapterId: 'ch3',
    level: 'Nhận biết',
    prompt: 'Amine nào sau đây là amine bậc II?',
    options: ['CH₃CH₂NH₂.', 'CH₃NHCH₂CH₃.', '(CH₃)₃N.', 'C₆H₅NH₂.'],
    correctIndex: 1,
    explanation: 'CH₃NHCH₂CH₃ (N-methylethanamine) có nguyên tử N liên kết trực tiếp với 2 gốc hydrocarbon nên là amine bậc II.',
  },
  {
    id: 'mcq-13',
    chapterId: 'ch3',
    level: 'Thông hiểu',
    prompt: 'Dãy nào sau đây sắp xếp các chất theo chiều tăng dần lực base trong dung dịch nước?',
    options: [
      'C₆H₅NH₂ < NH₃ < CH₃NH₂ < (CH₃)₂NH.',
      'NH₃ < C₆H₅NH₂ < CH₃NH₂ < (CH₃)₂NH.',
      '(CH₃)₂NH < CH₃NH₂ < NH₃ < C₆H₅NH₂.',
      'C₆H₅NH₂ < CH₃NH₂ < NH₃ < (CH₃)₂NH.',
    ],
    correctIndex: 0,
    explanation: 'Arylamine (C₆H₅NH₂) có tính base yếu hơn NH₃; alkylamine có tính base mạnh hơn NH₃, trong đó amine bậc II thường mạnh hơn bậc I tương ứng.',
  },
  {
    id: 'mcq-14',
    chapterId: 'ch3',
    level: 'Nhận biết',
    prompt: 'Nhỏ vài giọt nước bromine vào ống nghiệm chứa dung dịch aniline, hiện tượng quan sát được là',
    options: [
      'xuất hiện kết tủa màu trắng.',
      'xuất hiện kết tủa màu vàng.',
      'dung dịch chuyển sang màu tím.',
      'có bọt khí không màu thoát ra.',
    ],
    correctIndex: 0,
    explanation: 'Aniline phản ứng với nước Br₂ tạo kết tủa trắng 2,4,6-tribromoaniline.',
  },
  {
    id: 'mcq-15',
    chapterId: 'ch3',
    level: 'Thông hiểu',
    prompt: 'Dung dịch amino acid nào sau đây làm quỳ tím chuyển sang màu xanh?',
    options: ['Glycine.', 'Alanine.', 'Glutamic acid.', 'Lysine.'],
    correctIndex: 3,
    explanation:
      'Lysine có 2 nhóm –NH₂ và 1 nhóm –COOH nên dung dịch có tính base (pH > 7), làm quỳ tím hóa xanh. Glutamic acid làm quỳ hóa đỏ.',
  },
  {
    id: 'mcq-16',
    chapterId: 'ch3',
    level: 'Vận dụng',
    prompt: 'Đặt hỗn hợp gồm glycine (pI = 6,0), glutamic acid (pI = 3,2) và lysine (pI = 9,7) vào điện trường ở pH = 6,0. Nhận xét nào đúng?',
    options: [
      'Glycine đứng yên, glutamic acid di chuyển về cực dương, lysine di chuyển về cực âm.',
      'Glycine đứng yên, glutamic acid di chuyển về cực âm, lysine di chuyển về cực dương.',
      'Cả ba amino acid đều di chuyển về cực dương.',
      'Lysine đứng yên, glycine và glutamic acid di chuyển về cực âm.',
    ],
    correctIndex: 0,
    explanation:
      'Ở pH = 6,0: pH = pI(Gly) nên Gly tồn tại dạng ion lưỡng cực đứng yên; pH > pI(Glu) nên Glu tồn tại dạng anion (–) di chuyển về cực dương (+); pH < pI(Lys) nên Lys tồn tại dạng cation (+) di chuyển về cực âm (–).',
  },
  {
    id: 'mcq-17',
    chapterId: 'ch3',
    level: 'Thông hiểu',
    prompt: 'Chất nào sau đây KHÔNG tham gia phản ứng màu biuret với Cu(OH)₂ trong môi trường kiềm?',
    options: ['Gly–Ala–Val.', 'Ala–Gly.', 'Albumin (lòng trắng trứng).', 'Gly–Gly–Ala–Val.'],
    correctIndex: 1,
    explanation: 'Phản ứng màu biuret chỉ xảy ra từ tripeptide trở lên (có từ 2 liên kết –CO–NH–). Ala–Gly là dipeptide nên không có phản ứng màu biuret.',
  },

  // CHƯƠNG 4: Polymer
  {
    id: 'mcq-18',
    chapterId: 'ch4',
    level: 'Nhận biết',
    prompt: 'Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?',
    options: ['Polyethylene (PE).', 'Poly(vinyl chloride) (PVC).', 'Nylon-6,6.', 'Poly(methyl methacrylate) (PMMA).'],
    correctIndex: 2,
    explanation: 'Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid (giải phóng H₂O).',
  },
  {
    id: 'mcq-19',
    chapterId: 'ch4',
    level: 'Nhận biết',
    prompt: 'Loại tơ nào sau đây thuộc nhóm tơ bán tổng hợp (nhân tạo)?',
    options: ['Tơ tằm.', 'Tơ visco.', 'Tơ nitron (olon).', 'Tơ nylon-6,6.'],
    correctIndex: 1,
    explanation: 'Tơ visco và tơ cellulose acetate được chế biến hóa học từ polymer thiên nhiên (cellulose) nên gọi là tơ bán tổng hợp (tơ nhân tạo).',
  },
  {
    id: 'mcq-20',
    chapterId: 'ch4',
    level: 'Thông hiểu',
    prompt: 'Polymer nào sau đây có cấu trúc mạch không gian?',
    options: ['Amylopectin.', 'Cao su lưu hóa.', 'Poly(vinyl chloride).', 'Cellulose.'],
    correctIndex: 1,
    explanation: 'Cao su lưu hóa có các cầu nối disulfide (–S–S–) nối các mạch cao su lại thành mạng không gian.',
  },
  {
    id: 'mcq-21',
    chapterId: 'ch4',
    level: 'Thông hiểu',
    prompt: 'Để tổng hợp cao su buna-N (có khả năng chống dầu tốt), người ta đồng trùng hợp buta-1,3-diene với monomer nào?',
    options: ['Styrene.', 'Acrylonitrile.', 'Isoprene.', 'Chloroprene.'],
    correctIndex: 1,
    explanation: 'Cao su buna-N được tổng hợp từ buta-1,3-diene và acrylonitrile (CH₂=CH–CN); còn buna-S là với styrene.',
  },

  // BÀI 15: Thế điện cực & Nguồn điện hóa học
  {
    id: 'mcq-22',
    chapterId: 'ch5_b15',
    level: 'Nhận biết',
    prompt: 'Trong pin Galvani Zn–Cu, phát biểu nào sau đây đúng về các điện cực?',
    options: [
      'Thanh Zn là cathode (cực dương), xảy ra quá trình khử.',
      'Thanh Zn là anode (cực âm), xảy ra quá trình oxi hóa.',
      'Thanh Cu là anode (cực dương), khối lượng giảm dần.',
      'Electron di chuyển từ thanh Cu sang thanh Zn qua dây dẫn.',
    ],
    correctIndex: 1,
    explanation:
      'Vì E°(Zn²⁺/Zn) = −0,76 V < E°(Cu²⁺/Cu) = +0,34 V nên Zn đóng vai trò anode (cực âm, xảy ra oxi hóa Zn → Zn²⁺ + 2e); electron đi từ anode Zn sang cathode Cu.',
  },
  {
    id: 'mcq-23',
    chapterId: 'ch5_b15',
    level: 'Thông hiểu',
    prompt: 'Cho các giá trị thế điện cực chuẩn: E°(Mg²⁺/Mg) = −2,37 V; E°(Fe²⁺/Fe) = −0,44 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe³⁺/Fe²⁺) = +0,77 V; E°(Ag⁺/Ag) = +0,80 V. Phản ứng nào sau đây KHÔNG tự xảy ra ở điều kiện chuẩn?',
    options: [
      'Mg + Fe²⁺ → Mg²⁺ + Fe.',
      'Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺.',
      'Fe²⁺ + Ag⁺ → Fe³⁺ + Ag.',
      'Cu + 2H⁺ → Cu²⁺ + H₂.',
    ],
    correctIndex: 3,
    explanation:
      'Do E°(Cu²⁺/Cu) = +0,34 V > E°(2H⁺/H₂) = 0,00 V nên Cu không khử được ion H⁺ trong dung dịch acid loãng để tạo khí H₂.',
  },
  {
    id: 'mcq-24',
    chapterId: 'ch5_b15',
    level: 'Thông hiểu',
    prompt: 'Cho E°(Al³⁺/Al) = −1,66 V và E°(Ag⁺/Ag) = +0,80 V. Suất điện động chuẩn của pin Galvani Al–Ag là',
    options: ['0,86 V.', '2,46 V.', '1,66 V.', '3,26 V.'],
    correctIndex: 1,
    explanation: 'E°_pin = E°_cathode − E°_anode = +0,80 − (−1,66) = 2,46 V.',
  },
];

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 'tf-1',
    chapterId: 'ch1',
    stem: 'Thực hiện thí nghiệm điều chế ethyl acetate trong phòng thí nghiệm từ acetic acid, ethanol và xúc tác H₂SO₄ đặc, đun nóng (cân bằng ester hóa).',
    statements: [
      {
        key: 'a',
        text: 'Phản ứng ester hóa là phản ứng thuận nghịch.',
        isTrue: true,
        explanation: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O là phản ứng thuận nghịch.',
      },
      {
        key: 'b',
        text: 'H₂SO₄ đặc chỉ đóng vai trò làm chất xúc tác, không ảnh hưởng đến sự chuyển dịch cân bằng.',
        isTrue: false,
        explanation: 'H₂SO₄ đặc vừa làm xúc tác vừa hút nước (giảm nồng độ H₂O) giúp cân bằng chuyển dịch theo chiều thuận tạo ester.',
      },
      {
        key: 'c',
        text: 'Sau phản ứng, thêm dung dịch NaCl bão hòa vào hỗn hợp thu được để tăng khả năng tách lớp ester nổi lên trên.',
        isTrue: true,
        explanation: 'Dung dịch NaCl bão hòa làm tăng khối lượng riêng lớp nước và giảm độ tan của ester, giúp ester tách lớp nổi lên trên rõ hơn.',
      },
      {
        key: 'd',
        text: 'Trong phân tử ethyl acetate, nguyên tử oxygen của nhóm –OC₂H₅ xuất phát từ phân tử acetic acid.',
        isTrue: false,
        explanation: 'Theo cơ chế ester hóa, nhóm –OH của acid kết hợp với –H của alcohol tạo nước; nguyên tử O trong –OC₂H₅ có nguồn gốc từ ethanol.',
      },
    ],
  },
  {
    id: 'tf-2',
    chapterId: 'ch2',
    stem: 'Xét tính chất cấu tạo và phản ứng hóa học của hai carbohydrate là glucose và saccharose.',
    statements: [
      {
        key: 'a',
        text: 'Cả glucose và saccharose đều hòa tan Cu(OH)₂ ở nhiệt độ thường tạo dung dịch màu xanh lam.',
        isTrue: true,
        explanation: 'Cả hai phân tử đều có nhiều nhóm –OH kề nhau.',
      },
      {
        key: 'b',
        text: 'Glucose và saccharose đều tham gia phản ứng tráng bạc khi đun nóng với thuốc thử Tollens.',
        isTrue: false,
        explanation: 'Chỉ glucose tráng bạc được; saccharose không còn nhóm –OH hemiacetal nên không mở vòng và không tráng bạc.',
      },
      {
        key: 'c',
        text: 'Thủy phân hoàn toàn saccharose trong môi trường acid chỉ thu được duy nhất một loại monosaccharide là glucose.',
        isTrue: false,
        explanation: 'Thủy phân saccharose thu được hỗn hợp gồm 1 glucose và 1 fructose.',
      },
      {
        key: 'd',
        text: 'Nước bromine có thể dùng để phân biệt glucose với fructose nhưng không dùng phân biệt glucose với maltose.',
        isTrue: true,
        explanation: 'Cả glucose và maltose đều có nhóm –CHO (hoặc mở vòng tạo –CHO) nên đều làm mất màu nước bromine; fructose thì không.',
      },
    ],
  },
  {
    id: 'tf-3',
    chapterId: 'ch3',
    stem: 'Cho peptide mạch hở X có công thức cấu tạo: H₂N–CH₂–CO–NH–CH(CH₃)–CO–NH–CH(CH₃)–COOH.',
    statements: [
      {
        key: 'a',
        text: 'Tên gọi của peptide X là Gly–Ala–Ala.',
        isTrue: true,
        explanation: 'Đầu N là Gly (H₂N–CH₂–CO–), tiếp theo là hai gốc Ala (–NH–CH(CH₃)–CO– và –NH–CH(CH₃)–COOH).',
      },
      {
        key: 'b',
        text: 'Trong phân tử X có chứa 3 liên kết peptide.',
        isTrue: false,
        explanation: 'X là tripeptide (3 gốc α-amino acid) nên chỉ có 3 − 1 = 2 liên kết peptide (–CO–NH–).',
      },
      {
        key: 'c',
        text: 'Dung dịch X cho phản ứng màu biuret với Cu(OH)₂ trong môi trường kiềm tạo hợp chất màu tím.',
        isTrue: true,
        explanation: 'X là tripeptide (có 2 liên kết peptide) nên có phản ứng màu biuret.',
      },
      {
        key: 'd',
        text: 'Thủy phân hoàn toàn 1 mol X trong dung dịch NaOH dư thu được tối đa 2 mol muối của alanine.',
        isTrue: true,
        explanation: '1 mol Gly–Ala–Ala + 3 mol NaOH → 1 mol Gly–Na + 2 mol Ala–Na + 1 mol H₂O.',
      },
    ],
  },
  {
    id: 'tf-4',
    chapterId: 'ch3',
    stem: 'Xét các amine đơn giản gồm methylamine (CH₃NH₂), ethylamine (C₂H₅NH₂) và aniline (C₆H₅NH₂).',
    statements: [
      {
        key: 'a',
        text: 'Cả ba amine trên đều thuộc loại amine bậc I.',
        isTrue: true,
        explanation: 'Nguyên tử N trong cả 3 chất đều chỉ liên kết trực tiếp với 1 gốc hydrocarbon (dạng R–NH₂).',
      },
      {
        key: 'b',
        text: 'Dung dịch aniline trong nước làm đổi màu giấy quỳ tím sang màu xanh.',
        isTrue: false,
        explanation: 'Aniline có tính base rất yếu (yếu hơn NH₃), không làm đổi màu quỳ tím hay phenolphthalein.',
      },
      {
        key: 'c',
        text: 'Ethylamine có thể hòa tan Cu(OH)₂ tạo thành dung dịch phức chất màu xanh lam.',
        isTrue: true,
        explanation: 'Các alkylamine nhỏ như CH₃NH₂, C₂H₅NH₂ tạo phức [Cu(RNH₂)₄](OH)₂ màu xanh lam với Cu(OH)₂.',
      },
      {
        key: 'd',
        text: 'Aniline tác dụng với HNO₂ ở nhiệt độ 0–5°C tạo muối diazonium, còn ethylamine tác dụng với HNO₂ giải phóng khí N₂.',
        isTrue: true,
        explanation: 'Đây là phản ứng đặc trưng phân biệt arylamine bậc I và alkylamine bậc I với HNO₂.',
      },
    ],
  },
  {
    id: 'tf-5',
    chapterId: 'ch4',
    stem: 'Tìm hiểu về phân loại, tổng hợp và tính chất của các vật liệu polymer thông dụng.',
    statements: [
      {
        key: 'a',
        text: 'Tơ nylon-6,6 và tơ tằm đều kém bền trong môi trường kiềm hoặc acid mạnh.',
        isTrue: true,
        explanation: 'Cả hai đều có liên kết amide/peptide (–CO–NH–) nên bị thủy phân trong môi trường acid/kiềm.',
      },
      {
        key: 'b',
        text: 'Thủy tinh hữu cơ (PMMA) được điều chế bằng phản ứng trùng ngưng methyl methacrylate.',
        isTrue: false,
        explanation: 'Methyl methacrylate có liên kết đôi C=C nên tham gia phản ứng TRÙNG HỢP tạo PMMA.',
      },
      {
        key: 'c',
        text: 'Cao su lưu hóa bền hơn và đàn hồi tốt hơn cao su thiên nhiên do có các cầu nối disulfide (–S–S–) tạo mạng không gian.',
        isTrue: true,
        explanation: 'Quá trình lưu hóa tạo liên kết ngang –S–S– giữa các mạch polyisoprene.',
      },
      {
        key: 'd',
        text: 'Tơ visco và tơ nitron đều thuộc nhóm tơ tổng hợp.',
        isTrue: false,
        explanation: 'Tơ visco là tơ bán tổng hợp (nhân tạo) đi từ cellulose; chỉ tơ nitron là tơ tổng hợp.',
      },
    ],
  },
  {
    id: 'tf-6',
    chapterId: 'ch5_b15',
    stem: 'Thiết lập một pin Galvani chuẩn gồm thanh Mg nhúng trong dung dịch Mg(NO₃)₂ 1M và thanh Cu nhúng trong dung dịch Cu(NO₃)₂ 1M nối bằng cầu muối KNO₃ bão hòa. Biết E°(Mg²⁺/Mg) = −2,37 V và E°(Cu²⁺/Cu) = +0,34 V.',
    statements: [
      {
        key: 'a',
        text: 'Thanh Mg đóng vai trò là cực âm (anode) và thanh Cu đóng vai trò là cực dương (cathode).',
        isTrue: true,
        explanation: 'Vì E°(Mg²⁺/Mg) < E°(Cu²⁺/Cu) nên Mg là anode (–) bị oxi hóa, Cu là cathode (+) xảy ra sự khử.',
      },
      {
        key: 'b',
        text: 'Suất điện động chuẩn của pin Mg–Cu là 2,03 V.',
        isTrue: false,
        explanation: 'E°_pin = E°_cathode − E°_anode = +0,34 − (−2,37) = 2,71 V.',
      },
      {
        key: 'c',
        text: 'Trong quá trình pin hoạt động, khối lượng thanh Mg giảm dần còn khối lượng thanh Cu tăng dần.',
        isTrue: true,
        explanation: 'Tại anode: Mg → Mg²⁺ + 2e (tan ra); tại cathode: Cu²⁺ + 2e → Cu (bám thêm vào thanh Cu).',
      },
      {
        key: 'd',
        text: 'Cầu muối KNO₃ cung cấp ion K⁺ di chuyển vào dung dịch Cu(NO₃)₂ và NO₃⁻ di chuyển vào dung dịch Mg(NO₃)₂ để trung hòa điện tích.',
        isTrue: true,
        explanation: 'Dung dịch Mg(NO₃)₂ sinh thêm Mg²⁺ (dư +) nên hút NO₃⁻; dung dịch Cu(NO₃)₂ mất Cu²⁺ (thiếu +) nên hút K⁺.',
      },
    ],
  },
];

export const SHORT_ANSWER_QUESTIONS: ShortAnswerQuestion[] = [
  {
    id: 'sa-1',
    chapterId: 'ch1',
    level: 'Thông hiểu',
    prompt: 'Có bao nhiêu ester có cùng công thức phân tử C₄H₈O₂? (Chỉ tính các đồng phân cấu tạo ester)',
    unit: 'đồng phân',
    correctAnswer: '4',
    acceptedAnswers: ['4'],
    explanation:
      'Gồm 4 đồng phân ester C₄H₈O₂: HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂, CH₃COOC₂H₅, C₂H₅COOCH₃.',
  },
  {
    id: 'sa-2',
    chapterId: 'ch1',
    level: 'Vận dụng',
    prompt: 'Xà phòng hóa hoàn toàn 17,6 gam ethyl acetate (CH₃COOC₂H₅) bằng 300 mL dung dịch NaOH 1M, sau phản ứng cô cạn dung dịch thu được bao nhiêu gam chất rắn khan?',
    unit: 'gam',
    correctAnswer: '20.4',
    acceptedAnswers: ['20.4', '20,4'],
    explanation:
      'n(CH₃COOC₂H₅) = 17,6 / 88 = 0,2 mol; n(NaOH) = 0,3 mol → NaOH dư 0,1 mol. Chất rắn khan gồm 0,2 mol CH₃COONa (M=82) và 0,1 mol NaOH (M=40): m = 0,2×82 + 0,1×40 = 16,4 + 4,0 = 20,4 gam.',
  },
  {
    id: 'sa-3',
    chapterId: 'ch2',
    level: 'Vận dụng',
    prompt: 'Lên men 45 gam glucose với hiệu suất 80%, hấp thụ toàn bộ lượng khí CO₂ sinh ra vào dung dịch Ca(OH)₂ dư. Khối lượng kết tủa CaCO₃ thu được là bao nhiêu gam?',
    unit: 'gam',
    correctAnswer: '40',
    acceptedAnswers: ['40', '40.0', '40,0'],
    explanation:
      'n(glucose) = 45 / 180 = 0,25 mol. Phương trình: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Với H = 80%, n(CO₂) = 0,25 × 2 × 0,8 = 0,4 mol. Ca(OH)₂ dư nên n(CaCO₃) = 0,4 mol → m = 0,4 × 100 = 40 gam.',
  },
  {
    id: 'sa-4',
    chapterId: 'ch2',
    level: 'Vận dụng',
    prompt: 'Thủy phân hoàn toàn 34,2 gam saccharose trong môi trường acid, trung hòa acid rồi cho toàn bộ sản phẩm tác dụng với lượng dư dung dịch [Ag(NH₃)₂]OH đun nóng. Lượng bạc (Ag) thu được tối đa là bao nhiêu gam?',
    unit: 'gam',
    correctAnswer: '43.2',
    acceptedAnswers: ['43.2', '43,2'],
    explanation:
      'n(saccharose) = 34,2 / 342 = 0,1 mol → Thủy phân tạo 0,1 mol glucose và 0,1 mol fructose. Tổng mol monosaccharide tráng bạc = 0,2 mol → n(Ag) = 0,2 × 2 = 0,4 mol → m(Ag) = 0,4 × 108 = 43,2 gam.',
  },
  {
    id: 'sa-5',
    chapterId: 'ch3',
    level: 'Thông hiểu',
    prompt: 'Có bao nhiêu đồng phân cấu tạo amine có công thức phân tử C₃H₉N?',
    unit: 'đồng phân',
    correctAnswer: '4',
    acceptedAnswers: ['4'],
    explanation:
      'Gồm 4 đồng phân: CH₃CH₂CH₂NH₂ (bậc I), CH₃CH(NH₂)CH₃ (bậc I), CH₃CH₂NHCH₃ (bậc II), (CH₃)₃N (bậc III).',
  },
  {
    id: 'sa-6',
    chapterId: 'ch3',
    level: 'Vận dụng',
    prompt: 'Cho 15 gam glycine (H₂NCH₂COOH) tác dụng vừa đủ với dung dịch NaOH. Sau phản ứng thu được bao nhiêu gam muối khan?',
    unit: 'gam',
    correctAnswer: '19.4',
    acceptedAnswers: ['19.4', '19,4'],
    explanation:
      'n(Gly) = 15 / 75 = 0,2 mol. Muối là H₂NCH₂COONa (M = 75 + 22 = 97). Khối lượng muối = 0,2 × 97 = 19,4 gam.',
  },
  {
    id: 'sa-7',
    chapterId: 'ch4',
    level: 'Vận dụng',
    prompt: 'Một đoạn mạch PVC có phân tử khối trung bình là 187500. Hệ số polymer hóa (số mắt xích n) của đoạn mạch PVC đó là bao nhiêu?',
    unit: 'mắt xích',
    correctAnswer: '3000',
    acceptedAnswers: ['3000'],
    explanation:
      'Mắt xích PVC (–CH₂–CHCl–) có C₂H₃Cl → M = 2×12 + 3 + 35,5 = 62,5. Số mắt xích n = 187500 / 62,5 = 3000.',
  },
  {
    id: 'sa-8',
    chapterId: 'ch5_b15',
    level: 'Thông hiểu',
    prompt: 'Cho thế điện cực chuẩn E°(Zn²⁺/Zn) = −0,76 V và E°(Ag⁺/Ag) = +0,80 V. Suất điện động chuẩn của pin Galvani Zn–Ag bằng bao nhiêu V? (Làm tròn đến hàng phần trăm)',
    unit: 'V',
    correctAnswer: '1.56',
    acceptedAnswers: ['1.56', '1,56'],
    explanation:
      'E°(Ag⁺/Ag) > E°(Zn²⁺/Zn) nên Ag là cathode, Zn là anode. E°_pin = E°_cathode − E°_anode = 0,80 − (−0,76) = 1,56 V.',
  },
];
