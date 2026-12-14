import { useEffect, useState } from 'react';
import { BatteryCharging, FlaskConical, Pause, Play, RotateCcw, Zap } from 'lucide-react';

type SimType = 'galvanic' | 'electrophoresis' | 'reagents';

interface HalfCell {
  symbol: string;
  ion: string;
  charge: number;
  name: string;
  e0: number;
  solutionColor: string;
  metalColor: string;
}

const HALF_CELLS: HalfCell[] = [
  { symbol: 'Mg', ion: 'Mg²⁺', charge: 2, name: 'Magnesium', e0: -2.37, solutionColor: '#F1F5F9', metalColor: '#CBD5E1' },
  { symbol: 'Al', ion: 'Al³⁺', charge: 3, name: 'Aluminium', e0: -1.66, solutionColor: '#F8FAFC', metalColor: '#E2E8F0' },
  { symbol: 'Zn', ion: 'Zn²⁺', charge: 2, name: 'Zinc', e0: -0.76, solutionColor: '#F1F5F9', metalColor: '#94A3B8' },
  { symbol: 'Fe', ion: 'Fe²⁺', charge: 2, name: 'Iron', e0: -0.44, solutionColor: '#DCFCE7', metalColor: '#64748B' },
  { symbol: 'Ni', ion: 'Ni²⁺', charge: 2, name: 'Nickel', e0: -0.26, solutionColor: '#D1FAE5', metalColor: '#A1A1AA' },
  { symbol: 'Cu', ion: 'Cu²⁺', charge: 2, name: 'Copper', e0: 0.34, solutionColor: '#BAE6FD', metalColor: '#D97706' },
  { symbol: 'Ag', ion: 'Ag⁺', charge: 1, name: 'Silver', e0: 0.80, solutionColor: '#F8FAFC', metalColor: '#E2E8F0' },
];

interface SampleSubstance {
  id: string;
  name: string;
  formula: string;
  chapter: string;
}

const SAMPLES: SampleSubstance[] = [
  { id: 'glucose', name: 'Glucose', formula: 'C₆H₁₂O₆', chapter: 'Chương 2' },
  { id: 'fructose', name: 'Fructose', formula: 'C₆H₁₂O₆', chapter: 'Chương 2' },
  { id: 'saccharose', name: 'Saccharose', formula: 'C₁₂H₂₂O₁₁', chapter: 'Chương 2' },
  { id: 'starch', name: 'Hồ tinh bột', formula: '(C₆H₁₀O₅)ₙ', chapter: 'Chương 2' },
  { id: 'aniline', name: 'Aniline', formula: 'C₆H₅NH₂', chapter: 'Chương 3' },
  { id: 'methylamine', name: 'Methylamine', formula: 'CH₃NH₂', chapter: 'Chương 3' },
  { id: 'tripeptide', name: 'Tripeptide Gly–Ala–Val', formula: 'C₁₀H₁₉N₃O₄', chapter: 'Chương 3' },
];

type ReagentId = 'cuoh2_cold' | 'tollens' | 'br2' | 'iodine' | 'litmus';

const REAGENTS: { id: ReagentId; label: string }[] = [
  { id: 'cuoh2_cold', label: 'Cu(OH)₂ / OH⁻ (t° thường)' },
  { id: 'tollens', label: 'Thuốc thử Tollens, t°' },
  { id: 'br2', label: 'Nước bromine (Br₂)' },
  { id: 'iodine', label: 'Dung dịch iodine (I₂)' },
  { id: 'litmus', label: 'Giấy quỳ tím' },
];

interface ReactionOutcome {
  badge: 'CÓ PHẢN ỨNG' | 'KHÔNG ĐỔI';
  colorHex: string;
  observation: string;
  equation: string;
  explanation: string;
}

function getReactionOutcome(sampleId: string, reagentId: ReagentId): ReactionOutcome {
  if (sampleId === 'glucose') {
    if (reagentId === 'cuoh2_cold') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#0284C7',
        observation: 'Kết tủa Cu(OH)₂ tan tạo dung dịch màu xanh lam đặc trưng.',
        equation: '2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O',
        explanation: 'Glucose có nhiều nhóm –OH kề nhau (tính chất polyalcohol).',
      };
    }
    if (reagentId === 'tollens') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#94A3B8',
        observation: 'Xuất hiện lớp kim loại bạc (Ag) sáng bóng bám trên thành ống nghiệm.',
        equation: 'CH₂OH[CHOH]₄CHO + 2[Ag(NH₃)₂]OH → CH₂OH[CHOH]₄COONH₄ + 2Ag↓ + 3NH₃ + H₂O',
        explanation: 'Nhóm –CHO của glucose bị oxi hóa bởi [Ag(NH₃)₂]⁺.',
      };
    }
    if (reagentId === 'br2') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#FEF3C7',
        observation: 'Nước bromine màu vàng cam bị mất màu hoàn toàn.',
        equation: 'CH₂OH[CHOH]₄CHO + Br₂ + H₂O → CH₂OH[CHOH]₄COOH + 2HBr',
        explanation: 'Phản ứng đặc trưng giúp phân biệt glucose với fructose.',
      };
    }
  }

  if (sampleId === 'fructose') {
    if (reagentId === 'cuoh2_cold') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#0284C7',
        observation: 'Hòa tan Cu(OH)₂ tạo dung dịch màu xanh lam.',
        equation: '2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O',
        explanation: 'Fructose có nhiều nhóm –OH kề nhau.',
      };
    }
    if (reagentId === 'tollens') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#94A3B8',
        observation: 'Xuất hiện kết tủa bạc (Ag) sáng bóng bám thành ống nghiệm.',
        equation: 'Fructose ⇌ Glucose (trong OH⁻) → phản ứng tạo 2Ag↓',
        explanation: 'Trong môi trường kiềm của thuốc thử Tollens, fructose chuyển hóa thành glucose nên vẫn tráng bạc.',
      };
    }
    if (reagentId === 'br2') {
      return {
        badge: 'KHÔNG ĐỔI',
        colorHex: '#F59E0B',
        observation: 'Nước bromine KHÔNG bị mất màu.',
        equation: 'Không xảy ra phản ứng ở điều kiện thường',
        explanation: 'Fructose chứa nhóm ketone (–CO–), không phản ứng với nước Br₂.',
      };
    }
  }

  if (sampleId === 'saccharose') {
    if (reagentId === 'cuoh2_cold') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#0284C7',
        observation: 'Hòa tan Cu(OH)₂ tạo dung dịch phức đồng màu xanh lam.',
        equation: '2C₁₂H₂₂O₁₁ + Cu(OH)₂ → (C₁₂H₂₁O₁₁)₂Cu + 2H₂O',
        explanation: 'Saccharose có nhiều nhóm –OH liền kề.',
      };
    }
    if (reagentId === 'tollens' || reagentId === 'br2') {
      return {
        badge: 'KHÔNG ĐỔI',
        colorHex: '#E2E8F0',
        observation: 'Không có hiện tượng phản ứng xảy ra.',
        equation: 'Không phản ứng',
        explanation: 'Saccharose liên kết qua α-1,2-glycoside, không còn nhóm –OH hemiacetal nên không mở vòng được.',
      };
    }
  }

  if (sampleId === 'starch') {
    if (reagentId === 'iodine') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#312E81',
        observation: 'Dung dịch chuyển ngay sang màu xanh tím đậm.',
        equation: 'Amylose (cấu trúc xoắn) + I₂ → Hợp chất màu xanh tím',
        explanation: 'Các phân tử I₂ bị hấp phụ vào bên trong ống xoắn lò xo của amylose.',
      };
    }
  }

  if (sampleId === 'aniline') {
    if (reagentId === 'br2') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#FFFFFF',
        observation: 'Xuất hiện ngay kết tủa trắng và làm mất màu nước bromine.',
        equation: 'C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr',
        explanation: 'Nhóm –NH₂ hoạt hóa vòng benzene làm dễ dàng thế Br vào các vị trí 2, 4, 6.',
      };
    }
    if (reagentId === 'litmus') {
      return {
        badge: 'KHÔNG ĐỔI',
        colorHex: '#8B5CF6',
        observation: 'Giấy quỳ tím giữ nguyên màu, KHÔNG đổi sang xanh.',
        equation: 'Tính base rất yếu (yếu hơn NH₃)',
        explanation: 'Cặp electron tự do trên N liên hợp vào vòng benzene làm giảm mạnh tính base của aniline.',
      };
    }
  }

  if (sampleId === 'methylamine') {
    if (reagentId === 'litmus') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#2563EB',
        observation: 'Giấy quỳ tím ẩm chuyển sang màu XANH.',
        equation: 'CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻',
        explanation: 'Alkylamine có lực base mạnh hơn NH₃, dung dịch có pH > 7.',
      };
    }
    if (reagentId === 'cuoh2_cold') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#0369A1',
        observation: 'Kết tủa Cu(OH)₂ tan tạo dung dịch phức xanh lam đậm.',
        equation: 'Cu(OH)₂ + 4CH₃NH₂ → [Cu(CH₃NH₂)₄](OH)₂',
        explanation: 'Methylamine có khả năng tạo phức với Cu²⁺ tương tự ammonia.',
      };
    }
  }

  if (sampleId === 'tripeptide') {
    if (reagentId === 'cuoh2_cold') {
      return {
        badge: 'CÓ PHẢN ỨNG',
        colorHex: '#7C3AED',
        observation: 'Xuất hiện dung dịch phức chất màu TÍM đặc trưng (phản ứng màu biuret).',
        equation: 'Tripeptide (≥ 2 liên kết –CO–NH–) + Cu(OH)₂/OH⁻ → Phức màu tím',
        explanation: 'Các peptide từ tripeptide trở lên và protein đều cho phản ứng màu biuret.',
      };
    }
  }

  return {
    badge: 'KHÔNG ĐỔI',
    colorHex: '#E2E8F0',
    observation: 'Không có hiện tượng hóa học đặc trưng ở điều kiện thí nghiệm này.',
    equation: 'Không phản ứng',
    explanation: 'Hãy thử kết hợp thuốc thử đặc trưng khác cho mẫu chất này.',
  };
}

export function SimulationsView() {
  const [activeSim, setActiveSim] = useState<SimType>('galvanic');

  // Sim 1: Galvanic Cell State
  const [leftMetal, setLeftMetal] = useState<string>('Zn');
  const [rightMetal, setRightMetal] = useState<string>('Cu');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [pulsePhase, setPulsePhase] = useState<number>(0);

  useEffect(() => {
    if (!isRunning || activeSim !== 'galvanic') return;
    const timer = setInterval(() => {
      setPulsePhase((p) => (p + 1) % 100);
    }, 60);
    return () => clearInterval(timer);
  }, [isRunning, activeSim]);

  const leftCell = HALF_CELLS.find((c) => c.symbol === leftMetal) ?? HALF_CELLS[2];
  const rightCell = HALF_CELLS.find((c) => c.symbol === rightMetal) ?? HALF_CELLS[5];

  const isSame = leftCell.symbol === rightCell.symbol;
  const anode = leftCell.e0 <= rightCell.e0 ? leftCell : rightCell;
  const cathode = leftCell.e0 <= rightCell.e0 ? rightCell : leftCell;
  const emf = Number((cathode.e0 - anode.e0).toFixed(2));
  const electronFlowsLeftToRight = leftCell.e0 < rightCell.e0;

  // Sim 2: Electrophoresis pH State
  const [ph, setPh] = useState<number>(6.0);

  // Sim 3: Reagent Lab State
  const [selectedSample, setSelectedSample] = useState<string>('glucose');
  const [selectedReagent, setSelectedReagent] = useState<ReagentId>('br2');
  const outcome = getReactionOutcome(selectedSample, selectedReagent);

  return (
    <div className="space-y-8">
      {/* Header + Sim Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Mô phỏng thí nghiệm Hóa học 12
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Thay đổi thông số trực tiếp để quan sát bản chất điện hóa, điện di và phản ứng nhận biết.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveSim('galvanic')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeSim === 'galvanic' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BatteryCharging className="w-4 h-4" />
            Pin Galvani (Bài 15)
          </button>
          <button
            type="button"
            onClick={() => setActiveSim('electrophoresis')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeSim === 'electrophoresis'
                ? 'bg-white text-sky-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-4 h-4" />
            Điện di Amino Acid (Bài 9)
          </button>
          <button
            type="button"
            onClick={() => setActiveSim('reagents')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeSim === 'reagents' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            Nhận biết chất (Ch. 1–3)
          </button>
        </div>
      </div>

      {/* SIMULATION 1: GALVANIC CELL */}
      {activeSim === 'galvanic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Stage (Left 7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Sơ đồ pin điện hóa {anode.symbol} – {cathode.symbol} (Điều kiện chuẩn 25°C, 1 M)
                </h2>
                <p className="text-xs text-slate-500">
                  {isSame
                    ? 'Hai điện cực giống nhau nên không xuất hiện hiệu điện thế.'
                    : `Dòng electron chạy từ cực âm ${anode.symbol} (Anode) sang cực dương ${cathode.symbol} (Cathode).`}
                </p>
              </div>
              <div className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-mono tabular-nums text-sm font-semibold shrink-0">
                E° = {emf.toFixed(2)} V
              </div>
            </div>

            {/* Interactive SVG Apparatus */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-hidden">
              <svg
                viewBox="0 0 640 330"
                className="w-full h-auto max-h-[340px]"
                role="img"
                aria-label="Sơ đồ mô phỏng pin Galvani"
              >
                {/* External wire & Voltmeter */}
                <path
                  d="M 155 120 L 155 45 L 270 45"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                />
                <path
                  d="M 370 45 L 485 45 L 485 120"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                />
                {/* Moving electrons along wire */}
                {!isSame && isRunning && (
                  <>
                    {[0, 33, 66].map((offset) => {
                      const t = ((pulsePhase + offset) % 100) / 100;
                      const x = electronFlowsLeftToRight
                        ? 155 + t * 330
                        : 485 - t * 330;
                      return (
                        <g key={offset} transform={`translate(${x}, 45)`}>
                          <circle r="7" fill="#0284C7" />
                          <text
                            textAnchor="middle"
                            dy="3"
                            fontSize="9"
                            fill="#FFFFFF"
                            fontWeight="bold"
                          >
                            e⁻
                          </text>
                        </g>
                      );
                    })}
                  </>
                )}

                {/* Voltmeter box */}
                <rect
                  x="270"
                  y="22"
                  width="100"
                  height="46"
                  rx="8"
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="2"
                />
                <text
                  x="320"
                  y="42"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#94A3B8"
                  fontFamily="monospace"
                >
                  VÔN KẾ (E°)
                </text>
                <text
                  x="320"
                  y="59"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="bold"
                  fill="#38BDF8"
                  fontFamily="monospace"
                >
                  {emf.toFixed(2)} V
                </text>

                {/* Left Beaker */}
                <rect
                  x="80"
                  y="145"
                  width="160"
                  height="145"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <rect
                  x="83"
                  y="180"
                  width="154"
                  height="107"
                  rx="3"
                  fill={leftCell.solutionColor}
                />
                {/* Left Electrode */}
                <rect
                  x="138"
                  y="115"
                  width="34"
                  height="145"
                  rx="3"
                  fill={leftCell.metalColor}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                <text x="155" y="138" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F172A">
                  {leftCell.symbol}
                </text>
                <text x="160" y="310" textAnchor="middle" fontSize="12" fill="#334155" fontWeight="600">
                  {leftCell.ion} 1M ({!isSame ? (leftCell.symbol === anode.symbol ? 'Anode −' : 'Cathode +') : 'Bằng nhau'})
                </text>

                {/* Right Beaker */}
                <rect
                  x="400"
                  y="145"
                  width="160"
                  height="145"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <rect
                  x="403"
                  y="180"
                  width="154"
                  height="107"
                  rx="3"
                  fill={rightCell.solutionColor}
                />
                {/* Right Electrode */}
                <rect
                  x="468"
                  y="115"
                  width="34"
                  height="145"
                  rx="3"
                  fill={rightCell.metalColor}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                <text x="485" y="138" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F172A">
                  {rightCell.symbol}
                </text>
                <text x="480" y="310" textAnchor="middle" fontSize="12" fill="#334155" fontWeight="600">
                  {rightCell.ion} 1M ({!isSame ? (rightCell.symbol === anode.symbol ? 'Anode −' : 'Cathode +') : 'Bằng nhau'})
                </text>

                {/* Salt Bridge */}
                <path
                  d="M 210 235 L 210 132 Q 210 112 230 112 L 410 112 Q 430 112 430 132 L 430 235"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 210 235 L 210 132 Q 210 112 230 112 L 410 112 Q 430 112 430 132 L 430 235"
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <text x="320" y="116" textAnchor="middle" fontSize="10" fill="#475569" fontWeight="bold">
                  Cầu muối KNO₃
                </text>
                {!isSame && (
                  <text x="320" y="142" textAnchor="middle" fontSize="10" fill="#0369A1">
                    {electronFlowsLeftToRight
                      ? '← NO₃⁻ về trái · K⁺ về phải →'
                      : '← K⁺ về trái · NO₃⁻ về phải →'}
                  </text>
                )}
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isRunning ? 'Tạm dừng dòng e⁻' : 'Chạy dòng e⁻'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLeftMetal('Zn');
                  setRightMetal('Cu');
                  setIsRunning(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Đặt lại pin Zn–Cu
              </button>
            </div>
          </div>

          {/* Control & Concept Deck (Right 5 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Bảng chọn cặp oxi hóa – khử
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-sm">
                <span className="block text-xs font-semibold text-slate-600">Bình bên trái</span>
                <select
                  value={leftMetal}
                  onChange={(e) => setLeftMetal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900"
                >
                  {HALF_CELLS.map((c) => (
                    <option key={c.symbol} value={c.symbol}>
                      {c.ion}/{c.symbol} ({c.e0 >= 0 ? `+${c.e0.toFixed(2)}` : c.e0.toFixed(2)} V)
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 text-sm">
                <span className="block text-xs font-semibold text-slate-600">Bình bên phải</span>
                <select
                  value={rightMetal}
                  onChange={(e) => setRightMetal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900"
                >
                  {HALF_CELLS.map((c) => (
                    <option key={c.symbol} value={c.symbol}>
                      {c.ion}/{c.symbol} ({c.e0 >= 0 ? `+${c.e0.toFixed(2)}` : c.e0.toFixed(2)} V)
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <p className="text-xs font-semibold text-slate-500">Công thức suất điện động chuẩn</p>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  E°_pin = E°({cathode.ion}/{cathode.symbol}) − E°({anode.ion}/{anode.symbol})
                </p>
                <p className="font-mono text-sm text-sky-700 font-bold tabular-nums">
                  = ({cathode.e0 >= 0 ? `+${cathode.e0.toFixed(2)}` : anode.e0 === cathode.e0 ? cathode.e0.toFixed(2) : cathode.e0.toFixed(2)}) − ({anode.e0 >= 0 ? `+${anode.e0.toFixed(2)}` : anode.e0.toFixed(2)}) = {emf.toFixed(2)} V
                </p>
              </div>

              {!isSame && (
                <>
                  <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-lg space-y-1">
                    <p className="text-xs font-semibold text-amber-900">
                      Tại Anode (cực âm −): Thanh {anode.symbol} (khối lượng GIẢM)
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-amber-950">
                      Quá trình oxi hóa: {anode.symbol} → {anode.ion} + {anode.charge}e
                    </p>
                  </div>

                  <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-lg space-y-1">
                    <p className="text-xs font-semibold text-emerald-900">
                      Tại Cathode (cực dương +): Thanh {cathode.symbol} (khối lượng TĂNG)
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-emerald-950">
                      Quá trình khử: {cathode.ion} + {cathode.charge}e → {cathode.symbol}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SIMULATION 2: ELECTROPHORESIS */}
      {activeSim === 'electrophoresis' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Bể điện di phân tách Amino Acid theo pH
                </h2>
                <p className="text-xs text-slate-500">
                  Đặt hỗn hợp 3 amino acid tại vạch xuất phát ở giữa bản điện di rồi bật điện trường.
                </p>
              </div>
              <span className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-mono tabular-nums text-sm font-semibold">
                pH = {ph.toFixed(1)}
              </span>
            </div>

            {/* Electrophoresis Chamber */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="px-2.5 py-1 bg-sky-100 text-sky-900 rounded">
                  CỰC ÂM (−) · Hút Cation (+)
                </span>
                <span className="text-slate-500">Vạch xuất phát (pH = pI)</span>
                <span className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded">
                  CỰC DƯƠNG (+) · Hút Anion (−)
                </span>
              </div>

              {[
                { name: 'Glutamic acid (Glu)', pI: 3.2, forms: ['H₃N⁺–R(COOH)–COOH', 'H₃N⁺–R(COOH)–COO⁻', '⁻OOC–R(NH₂)–COO⁻'] },
                { name: 'Glycine (Gly)', pI: 6.0, forms: ['H₃N⁺–CH₂–COOH', 'H₃N⁺–CH₂–COO⁻', 'H₂N–CH₂–COO⁻'] },
                { name: 'Lysine (Lys)', pI: 9.7, forms: ['H₃N⁺–R(NH₃⁺)–COO⁻', 'H₂N–R(NH₃⁺)–COO⁻', 'H₂N–R(NH₂)–COO⁻'] },
              ].map((aa) => {
                const diff = ph - aa.pI;
                // diff < 0 => positive cation => moves left toward negative electrode (-)
                // diff > 0 => negative anion => moves right toward positive electrode (+)
                const clampedOffset = Math.max(-42, Math.min(42, diff * 7));
                const stateLabel =
                  Math.abs(diff) < 0.25
                    ? 'Đứng yên (Ion lưỡng cực)'
                    : diff < 0
                      ? 'Di chuyển về cực ÂM (−)'
                      : 'Di chuyển về cực DƯƠNG (+)';
                const currentForm =
                  Math.abs(diff) < 0.25 ? aa.forms[1] : diff < 0 ? aa.forms[0] : aa.forms[2];

                return (
                  <div key={aa.name} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900">
                        {aa.name} · <span className="font-mono tabular-nums text-slate-600">pI = {aa.pI}</span>
                      </span>
                      <span className="font-medium text-sky-800">{stateLabel}</span>
                    </div>
                    <div className="relative h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-y-0 left-1/2 w-px bg-slate-300 border-dashed" />
                      <div
                        className="px-3 py-1 rounded bg-sky-700 text-white font-mono text-xs font-semibold transition-transform duration-200"
                        style={{ transform: `translateX(${clampedOffset * 3}px)` }}
                      >
                        {currentForm}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* pH Controls */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Điều chỉnh pH dung dịch đệm
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="ph-slider" className="font-medium text-slate-700">
                  Giá trị pH môi trường
                </label>
                <span className="font-mono tabular-nums font-bold text-sky-700">
                  pH Level: {ph.toFixed(1)}
                </span>
              </div>
              <input
                id="ph-slider"
                type="range"
                min={1}
                max={12}
                step={0.1}
                value={ph}
                onChange={(e) => setPh(Number(e.target.value))}
                className="w-full accent-sky-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                <span>1.0 (Acid mạnh)</span>
                <span>6.0 (Mốc Gly)</span>
                <span>12.0 (Kiềm mạnh)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: 'pH = 3,2 (pI Glu)', val: 3.2 },
                { label: 'pH = 6,0 (pI Gly)', val: 6.0 },
                { label: 'pH = 9,7 (pI Lys)', val: 9.7 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setPh(preset.val)}
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 text-xs sm:text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Quy tắc ghi nhớ nhanh thi HK1:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Khi pH &lt; pI: Môi trường dư H⁺ → Amino acid nhận H⁺ tạo cation (+) → chạy về cực âm (−).</li>
                <li>Khi pH &gt; pI: Môi trường dư OH⁻ → Amino acid nhường H⁺ tạo anion (−) → chạy về cực dương (+).</li>
                <li>Khi pH = pI: Tổng điện tích bằng 0 (ion lưỡng cực) → đứng yên tại vạch xuất phát.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SIMULATION 3: QUALITATIVE REAGENT BENCH */}
      {activeSim === 'reagents' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Chọn mẫu chất và thuốc thử
            </h2>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">1. Chọn mẫu chất hữu cơ</p>
              <div className="grid grid-cols-1 gap-2">
                {SAMPLES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => setSelectedSample(sample.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-left text-sm transition-colors cursor-pointer ${
                      selectedSample === sample.id
                        ? 'bg-sky-50 border-sky-600 text-sky-950 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{sample.name}</span>
                    <span className="font-mono text-xs text-slate-500">
                      {sample.formula} · {sample.chapter}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">2. Nhỏ thuốc thử</p>
              <div className="flex flex-wrap gap-2">
                {REAGENTS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedReagent(r.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedReagent === r.id
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs text-slate-500">Kết quả thí nghiệm ống nghiệm</p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {SAMPLES.find((s) => s.id === selectedSample)?.name} +{' '}
                    {REAGENTS.find((r) => r.id === selectedReagent)?.label}
                  </h3>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded ${
                    outcome.badge === 'CÓ PHẢN ỨNG'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {outcome.badge}
                </span>
              </div>

              {/* Test Tube Visual */}
              <div className="flex flex-col sm:flex-row items-center gap-6 p-5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="w-24 h-40 rounded-b-full border-2 border-slate-400 bg-white relative overflow-hidden shrink-0">
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 transition-colors duration-300"
                    style={{ backgroundColor: outcome.colorHex }}
                  />
                  <div className="absolute inset-x-0 top-10 h-px bg-slate-300" />
                </div>

                <div className="space-y-3 flex-1">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Hiện tượng quan sát</p>
                    <p className="text-base font-semibold text-slate-900 mt-0.5">{outcome.observation}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Phương trình / Quá trình</p>
                    <p className="font-mono text-xs sm:text-sm text-sky-900 bg-white px-3 py-2 rounded border border-slate-200 mt-1">
                      {outcome.equation}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Giải thích</p>
                    <p className="text-sm text-slate-700 mt-0.5">{outcome.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
