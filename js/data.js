/**
 * 世界各國主力戰車典藏資料庫（純原生 ES6 模組）
 * 收錄 10 個代表國家或地區之現役與最新改良型主力戰車技術參數
 */

export const TANKS = [
  {
    id: 'm1a2-sepv3',
    accession: 'MBT-US-01',
    name: 'M1A2 SEPv3 艾布蘭',
    englishName: 'M1A2 SEPv3 Abrams',
    country: '美國',
    region: 'nato',
    regionLabel: '歐美北約',
    serviceYear: 2020,
    weightTons: 66.8,
    horsepower: 1500,
    topSpeedKmh: 67,
    operationalRangeKm: 426,
    crew: 4,
    autoloader: '人工裝填',
    mainGun: '120 mm M256 L/44 滑膛砲',
    engine: 'Honeywell AGT1500 燃氣渦輪機',
    armor: '第三代貧鈾複合裝甲 + IED 底盤防爆組件（可加掛 Trophy APS）',
    dimensions: '車長 9.77 m · 車寬 3.66 m · 車高 2.44 m',
    photo: './src/assets/images/tank_m1a2_abrams_1796787070925.jpg',
    profileType: 'abrams',
    roadwheels: 7,
    summary: '美軍現役重裝甲核心，強化電力供應、第三代紅外線熱像儀與主動防禦系統整合能力。',
    essay:
      'M1A2 SEPv3（又稱 M1A2C）針對現代都市與高強度機械化戰場進行全面升級，新增輔助動力單元（APU）以支援靜默待機下的感測器耗電，並全面配置彈藥資料鏈（ADL），可直接設定 M1147 先進多用途砲彈的引信模式。',
    subsystems: [
      { title: '火控與光電', text: '整合第三代 FLIR 熱像儀與車長獨立熱像觀察儀（CITV），具備全天候獵殲接戰能力。' },
      { title: '防護系統', text: '強化砲塔與車體前裝甲模組，預留以色列 Trophy 主動防禦系統與反遙控爆裂物干擾器安裝介面。' },
      { title: '動力架構', text: '1,500 匹馬力 AGT1500 燃氣渦輪機搭配多燃料相容性，具備極低噪音與瞬間加速優勢。' }
    ]
  },
  {
    id: 'leopard-2a7v',
    accession: 'MBT-DE-02',
    name: 'Leopard 2A7V 豹二',
    englishName: 'Leopard 2A7V',
    country: '德國',
    region: 'nato',
    regionLabel: '歐美北約',
    serviceYear: 2021,
    weightTons: 66.5,
    horsepower: 1500,
    topSpeedKmh: 63,
    operationalRangeKm: 450,
    crew: 4,
    autoloader: '人工裝填',
    mainGun: '120 mm Rh-120 L/55A1 滑膛砲',
    engine: 'MTU MB 873 Ka-501 V12 雙渦輪柴油機',
    armor: '楔形複合模組裝甲 + 車首追加被動裝甲套件',
    dimensions: '車長 10.97 m · 車寬 3.76 m · 車高 3.03 m',
    photo: './src/assets/images/tank_leopard_2a7_1796787070743.jpg',
    profileType: 'leopard',
    roadwheels: 7,
    summary: '歐洲陸戰火力與防護標竿，換裝高膛壓 L/55A1 長砲管與數位化冷卻系統。',
    essay:
      'Leopard 2A7V（Verbessert 改良型）融合德國聯邦國防軍於高強度作戰與海外維和任務的經驗，升級為 L/55A1 強化砲管以發射新一代 DM73 高膛壓穿甲彈，並全面翻新車體懸吊與輔助動力系統。',
    subsystems: [
      { title: '高壓主砲', text: 'L/55A1 滑膛砲提升最大許可膛壓，可有效發揮最新鎢芯穿甲彈的遠距貫穿效能。' },
      { title: '裝甲升級', text: '標誌性的砲塔前端楔形附加裝甲搭配車首強化套件，顯著提升抗動能彈與成形裝藥能力。' },
      { title: '戰場管理', text: '配備 IFIS 整合式指管系統、車外 20 kW 輔助動力單元與駕駛員雙波段夜視儀。' }
    ]
  },
  {
    id: 'k2-black-panther',
    accession: 'MBT-KR-03',
    name: 'K2 黑豹',
    englishName: 'K2 Black Panther',
    country: '韓國',
    region: 'asia',
    regionLabel: '東亞印太',
    serviceYear: 2014,
    weightTons: 55.0,
    horsepower: 1500,
    topSpeedKmh: 70,
    operationalRangeKm: 450,
    crew: 3,
    autoloader: '尾艙自動裝彈機',
    mainGun: '120 mm CN08 L/55 滑膛砲',
    engine: 'MTU MT883 / HD現代 DV27K 12 缸柴油機',
    armor: 'POS 複合裝甲 + 爆炸反應裝甲（ERA）+ 軟殺雷射預警',
    dimensions: '車長 10.80 m · 車寬 3.60 m · 車高 2.40 m',
    photo: './src/assets/images/tank_k2_panther_1796787071363.jpg',
    profileType: 'k2',
    roadwheels: 6,
    summary: '專為朝鮮半島崎嶇山地打造，結合自動裝彈機與可獨立調姿的液氣壓懸吊系統。',
    essay:
      'K2 黑豹主力戰車以 55 噸級車重達成極高推重比（27.3 hp/t），其獨特的臂內液氣壓懸吊系統（ISU）可讓車身「前傾、後仰或側跪」，讓火砲在陡峭山脊仍能取得更大俯仰角，並配備最高 4 公尺深潛渡河能力。',
    subsystems: [
      { title: '液氣壓懸吊', text: '能主動控制車高與俯仰姿態，大幅改善山岳反斜面射擊角度與越野平穩度。' },
      { title: '自動裝填', text: '尾艙式自動裝彈機達成每分鐘 10 發持續射速，將乘員縮減至 3 人並降低車高。' },
      { title: '智慧火控', text: '內建 Millimeter-Wave 毫米波雷達輔助目標追蹤，支援攻擊低空慢速直升機。' }
    ]
  },
  {
    id: 'type-10-hitomaru',
    accession: 'MBT-JP-04',
    name: '10 式戰車',
    englishName: 'Type 10 Hitomaru',
    country: '日本',
    region: 'asia',
    regionLabel: '東亞印太',
    serviceYear: 2012,
    weightTons: 44.0,
    horsepower: 1200,
    topSpeedKmh: 70,
    operationalRangeKm: 440,
    crew: 3,
    autoloader: '尾艙自動裝彈機',
    mainGun: '120 mm JSW L/44 滑膛砲',
    engine: '三菱重工 8VA34WTK V8 柴油機 + HMT 無段變速',
    armor: '奈米結晶鋼 + 模組化陶瓷複合裝甲（可卸載運輸）',
    dimensions: '車長 9.42 m · 車寬 3.24 m · 車高 2.30 m',
    photo: './src/assets/images/tank_type10_hitomaru_1796787069021.jpg',
    profileType: 'type10',
    roadwheels: 5,
    summary: '為配合日本本土橋樑與多山公路而極致輕量化，具備全向高速與 C4I 數位聯網能力。',
    essay:
      '日本陸上自衛隊 10 式戰車採用革命性的無段變速（HMT）與模組化陶瓷裝甲設計，標準作戰構型僅 44 噸，卻能利用高強度奈米結晶鋼維持高水準正面防護，更能透過民間平車快速跨區部署。',
    subsystems: [
      { title: '極致機動力', text: '油壓機械無段變速器使其前進與倒車皆能達到 70 km/h，極適合狹窄地形「打了就跑」戰術。' },
      { title: 'C4I 聯網作戰', text: '全車系整合數位戰術網路，單車偵測到的目標座標能即時分享予整個戰車連隊。' },
      { title: '模組防護', text: '砲塔與車體兩側裝甲可依威脅等級拆裝，兼顧公路運輸重量限制與實戰防護需求。' }
    ]
  },
  {
    id: 'challenger-3',
    accession: 'MBT-UK-05',
    name: 'Challenger 3 挑戰者三型',
    englishName: 'Challenger 3',
    country: '英國',
    region: 'nato',
    regionLabel: '歐美北約',
    serviceYear: 2027,
    weightTons: 66.0,
    horsepower: 1500,
    topSpeedKmh: 60,
    operationalRangeKm: 450,
    crew: 4,
    autoloader: '人工裝填',
    mainGun: '120 mm Rh-120 L/55A1 滑膛砲',
    engine: 'Perkins CV12-9A V12 柴油機（升級版）',
    armor: 'Farnham / Epsom 新世代模組複合裝甲 + Trophy APS',
    dimensions: '車長 11.55 m · 車寬 3.50 m · 車高 2.50 m',
    photo: './src/assets/images/tank_challenger_3_1796787071745.jpg',
    profileType: 'challenger',
    roadwheels: 6,
    summary: '英軍跨越式數位換代構型，全面換裝北約標準滑膛砲與新一代模組化複合裝甲。',
    essay:
      'Challenger 3 是英國陸軍自挑戰者二型以來的徹底現代化工程，重新設計全焊接數位砲塔、放棄傳統 120 毫米線膛砲並導入 L/55A1 滑膛砲，同時採用第三代液氣壓懸吊（Hydrogas）提升高機動射擊穩定度。',
    subsystems: [
      { title: '數位砲塔', text: '全新焊接砲塔結構搭配全數位化電子架構（GVA），大幅簡化未來感測器與武器升級。' },
      { title: '彈藥標準化', text: '轉用滑膛砲後可全面相容北約 120 毫米整裝彈藥，解決過去分裝彈的後勤孤島問題。' },
      { title: '主動防禦', text: '整合雷達預警與 Trophy 硬殺系統，並換裝全新 Farnham 模組化高抗彈裝甲。' }
    ]
  },
  {
    id: 'merkava-mk4m',
    accession: 'MBT-IL-06',
    name: 'Merkava Mk.4M 馳車四型',
    englishName: 'Merkava Mk.4M',
    country: '以色列',
    region: 'other',
    regionLabel: '中東與其他',
    serviceYear: 2009,
    weightTons: 65.0,
    horsepower: 1500,
    topSpeedKmh: 64,
    operationalRangeKm: 500,
    crew: 4,
    autoloader: '半自動旋轉彈鼓輔助',
    mainGun: '120 mm IMI MG253 L/44 滑膛砲',
    engine: 'GD883（MTU MT883 授權型）V12 柴油機',
    armor: '引擎前置緩衝 + 模組化傾斜複合裝甲 + Trophy-HV APS',
    dimensions: '車長 9.04 m · 車寬 3.72 m · 車高 2.66 m',
    photo: './src/assets/images/tank_merkava_mk4_1796787071159.jpg',
    profileType: 'merkava',
    roadwheels: 6,
    summary: '以乘員生存為最高設計指導原則，引擎前置加上全球實戰驗證最多的主動防禦系統。',
    essay:
      'Merkava Mk.4M 延續以色列獨特的「動力前置、砲塔後移」布局，將 1,500 匹馬力柴油引擎置於車首作為額外裝甲屏障，車尾更設有可緊急後送傷兵或載運步兵的雙開尾門，是實戰經驗最豐富的重型戰車之一。',
    subsystems: [
      { title: 'Trophy 硬殺系統', text: '具備 4 面 EL/M-2133 平面相位陣列雷達，可即時偵測並攔截反戰車火箭與飛彈。' },
      { title: '生存構型', text: '動力組件前置吸收正面動能衝擊，車內彈藥全數收納於個別防火防爆筒內。' },
      { title: '多用途火力', text: '能發射 LAHAT 雷射導引砲射飛彈與可程式空爆破片彈，有效壓制城鎮反裝甲小組。' }
    ]
  },
  {
    id: 'leclerc-xlr',
    accession: 'MBT-FR-07',
    name: 'Leclerc XLR 勒克萊爾',
    englishName: 'Leclerc XLR',
    country: '法國',
    region: 'nato',
    regionLabel: '歐美北約',
    serviceYear: 2023,
    weightTons: 57.4,
    horsepower: 1500,
    topSpeedKmh: 72,
    operationalRangeKm: 550,
    crew: 3,
    autoloader: '尾艙自動裝彈機',
    mainGun: '120 mm CN120-26 L/52 滑膛砲',
    engine: 'Wärtsilä V8X-1500 Hyperbar 高增壓柴油機',
    armor: '複合陶瓷裝甲 + 車側反應裝甲與格柵附加套件',
    dimensions: '車長 9.87 m · 車寬 3.71 m · 車高 2.53 m',
    photo: './src/assets/images/tank_leclerc_xlr_1796787665237.jpg',
    profileType: 'leclerc',
    roadwheels: 6,
    summary: '法軍蠍式聯合作戰計畫核心升級型，具備高速行進間射擊與強化的城鎮近戰防護。',
    essay:
      'Leclerc XLR 為法國陸軍現役勒克萊爾戰車的全面數位延壽版本，納入「蠍式」（SCORPION）資訊共享系統與 SICS 戰術終端，使車組能即時與裝甲偵察車與步兵協同作戰，並強化車底防雷與車側格柵防護。',
    subsystems: [
      { title: 'Hyperbar 動力', text: '結合柴油機與輔助燃氣渦輪增壓器，兼顧極低加速遲滯與高速公路巡航能力。' },
      { title: 'L/52 滑膛砲', text: '配合 22 發待發自動裝彈機，即使在時速 50 公里越野行駛中仍保持高命中率。' },
      { title: '城鎮套件', text: '加裝車頂遙控 7.62 mm 機槍塔、側裙複合裝甲與反地雷底盤補強板。' }
    ]
  },
  {
    id: 'ztz-99a',
    accession: 'MBT-CN-08',
    name: 'ZTZ-99A（99A 式）',
    englishName: 'ZTZ-99A',
    country: '中國',
    region: 'asia',
    regionLabel: '東亞印太',
    serviceYear: 2011,
    weightTons: 55.0,
    horsepower: 1500,
    topSpeedKmh: 75,
    operationalRangeKm: 600,
    crew: 3,
    autoloader: '車體底盤轉盤自動裝彈機',
    mainGun: '125 mm ZPT-98 L/50 滑膛砲',
    engine: '150HB-2 V12 渦輪增壓柴油機',
    armor: '複合裝甲 + FY-4/FY-5 重型爆炸反應裝甲 + 主動雷射壓制',
    dimensions: '車長 11.00 m · 車寬 3.50 m · 車高 2.37 m',
    photo: './src/assets/images/tank_ztz_99a_1796787667083.jpg',
    profileType: 'ztz99a',
    roadwheels: 6,
    summary: '配備 125 毫米大口徑滑膛砲與獨特的雷射主動壓制系統，強調高機動裝甲突擊。',
    essay:
      'ZTZ-99A 在前代 99 式基礎上全面重新設計焊接砲塔與綜合傳動系統，採用液力機械雙流傳動與方向盤駕駛介面，砲塔頂部保留標誌性的雷射測距與光電干擾壓制系統（JD-3），可干擾敵方觀瞄與反戰車飛彈導引頭。',
    subsystems: [
      { title: '光電壓制系統', text: '利用雷射壓制儀主動偵測敵方光學瞄具並實施致盲幹擾，屬於罕見的軟殺定向防護設計。' },
      { title: '125 毫米火力', text: '大口徑滑膛砲可發射三期鎢芯穿甲彈與 5 公里射程砲射反戰車飛彈。' },
      { title: '雙流傳動', text: '配備 CH-1000 綜合液力機械變速箱，大幅改善過去高速行駛與原地轉向的平順度。' }
    ]
  },
  {
    id: 'c1-ariete-amv',
    accession: 'MBT-IT-09',
    name: 'C1 Ariete AMV 公羊',
    englishName: 'C1 Ariete AMV',
    country: '義大利',
    region: 'nato',
    regionLabel: '歐美北約',
    serviceYear: 2023,
    weightTons: 54.0,
    horsepower: 1500,
    topSpeedKmh: 65,
    operationalRangeKm: 600,
    crew: 4,
    autoloader: '人工裝填',
    mainGun: '120 mm OTO Melara L/44 滑膛砲',
    engine: 'Iveco V12 MTCA 升級版共軌柴油機',
    armor: '焊接鋼與複合夾層裝甲 + WAR / PSO 模組套件',
    dimensions: '車長 9.67 m · 車寬 3.61 m · 車高 2.50 m',
    photo: './src/assets/images/tank_c1_ariete_1796787666263.jpg',
    profileType: 'ariete',
    roadwheels: 7,
    summary: '義大利最新中期壽命升級版公羊戰車，將動力提升至 1,500 匹馬力並換裝全數位火控。',
    essay:
      'C1 Ariete AMV（Aggiornamento di Mezza Vita）徹底解決初代公羊戰車動力不足的問題，透過擴大 V12 引擎排氣量與加裝電控共軌噴射，使其維持輕盈車重的同時獲得 27.7 hp/t 的優異推重比。',
    subsystems: [
      { title: '動力升級', text: '引擎出力由 1,270 匹提升至 1,500 匹馬力，並同步強化 RENK 授權變速箱與履帶寬度。' },
      { title: 'Lothar SD 觀瞄', text: '導入與 Centauro II 共用的數位化熱像儀與車長周視鏡，大幅提升夜間偵測距離。' },
      { title: '地形適應', text: '針對義大利多山狹窄道路設計，車寬與空重較多數北約重型戰車更便於橋樑通行。' }
    ]
  },
  {
    id: 'm1a2t-taiwan',
    accession: 'MBT-TW-10',
    name: 'M1A2T 銳捷專案型',
    englishName: 'M1A2T Abrams',
    country: '台灣',
    region: 'asia',
    regionLabel: '東亞印太',
    serviceYear: 2024,
    weightTons: 63.0,
    horsepower: 1500,
    topSpeedKmh: 67,
    operationalRangeKm: 425,
    crew: 4,
    autoloader: '人工裝填',
    mainGun: '120 mm M256A1 L/44 滑膛砲',
    engine: 'Honeywell AGT1500 燃氣渦輪機',
    armor: '出口型新一代 FMS 複合裝甲（無貧鈾）+ 數位戰場管理',
    dimensions: '車長 9.77 m · 車寬 3.66 m · 車高 2.44 m',
    photo: './src/assets/images/tank_m1a2t_taiwan_1796787668233.jpg',
    profileType: 'abrams',
    roadwheels: 7,
    summary: '針對台灣本島反登陸與城鎮機動防禦客製，配備整合輔助動力系統與數位指管鏈路。',
    essay:
      'M1A2T 依據 M1A2 SEPv3 技術標準進行外銷構型客製化，移除美軍自用貧鈾裝甲並換裝先進出口型複合裝甲模組，特別加裝砲塔後部獨立冷氣輔助電源（APU）與數位化彈藥資料鏈，大幅強化高溫高濕海島環境下的持久作戰能力。',
    subsystems: [
      { title: '海島適應性', text: '整合內置式 APU 與輔助冷卻單元，引擎關閉時仍可維持射控電腦與空調達數小時。' },
      { title: '精準反裝甲', text: '配備 M256A1 滑膛砲與 KEW-A1/A2 翼穩穿甲彈，具備跨區機動反擊兩棲裝甲部隊的能力。' },
      { title: '指管整合', text: '具備車長遙控武器站（CROWS-LP）與數位通訊終端，提升灘岸與縱深防禦協同效率。' }
    ]
  }
];

/**
 * 依據戰車幾何構型動態產生精緻 SVG 側視技術線圖
 * 用於第 7–10 輛車型呈現以及詳細檔案彈窗中的「線圖剖面」檢視
 */
export function renderTankBlueprintSVG(tank) {
  const wheels = tank.roadwheels || 6;
  const startX = 112;
  const endX = 278;
  const step = (endX - startX) / (wheels - 1);
  let wheelCircles = '';
  for (let i = 0; i < wheels; i++) {
    const cx = (startX + i * step).toFixed(1);
    wheelCircles += `
      <circle cx="${cx}" cy="130" r="11" fill="none" stroke="currentColor" stroke-width="1.5" />
      <circle cx="${cx}" cy="130" r="4" fill="none" stroke="currentColor" stroke-width="1" />
    `;
  }

  // 依構型微調砲塔與車體輪廓
  let turretPath = 'M 135 92 L 165 68 L 245 68 L 270 86 L 265 92 Z';
  let hullPath = 'M 75 112 L 95 94 L 295 94 L 315 108 L 305 124 L 88 124 Z';
  let barrelEnd = '396';

  if (tank.profileType === 'merkava') {
    // 馳車：砲塔後移、車首高大傾斜引擎艙
    turretPath = 'M 105 92 L 135 68 L 222 68 L 248 87 L 238 92 Z';
    hullPath = 'M 72 112 L 90 92 L 315 88 L 326 106 L 308 124 L 84 124 Z';
    barrelEnd = '386';
  } else if (tank.profileType === 'leopard' || tank.profileType === 'k2') {
    // 楔形尖端砲塔與長倍徑砲管
    turretPath = 'M 122 92 L 146 66 L 246 66 L 278 82 L 258 92 Z';
    barrelEnd = '406';
  } else if (tank.profileType === 'type10') {
    // 緊湊現代幾何構型
    turretPath = 'M 136 92 L 158 68 L 240 68 L 266 83 L 252 92 Z';
    hullPath = 'M 86 112 L 106 94 L 290 94 L 308 109 L 296 124 L 96 124 Z';
    barrelEnd = '382';
  } else if (tank.profileType === 'ztz99a') {
    // 低矮車體與契形反應裝甲
    turretPath = 'M 134 94 L 154 70 L 246 70 L 274 84 L 260 94 Z';
    barrelEnd = '404';
  }

  return `
    <svg class="blueprint-svg" viewBox="0 0 430 165" role="img" aria-label="${tank.name} 側視幾何輪廓線圖">
      <!-- 基準尺寸輔助線 -->
      <line x1="60" y1="148" x2="408" y2="148" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.55" />
      <line x1="72" y1="143" x2="72" y2="153" stroke="currentColor" stroke-width="1" opacity="0.7" />
      <line x1="${barrelEnd}" y1="143" x2="${barrelEnd}" y2="153" stroke="currentColor" stroke-width="1" opacity="0.7" />

      <!-- 履帶外廓 -->
      <path d="M 88 120 Q 74 130 88 142 L 302 142 Q 318 130 304 118 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
      <circle cx="92" cy="128" r="8" fill="none" stroke="currentColor" stroke-width="1.3" />
      <circle cx="300" cy="127" r="8" fill="none" stroke="currentColor" stroke-width="1.3" />
      ${wheelCircles}

      <!-- 車體與側裙 -->
      <path d="${hullPath}" fill="rgba(30, 58, 95, 0.08)" stroke="currentColor" stroke-width="1.7" />
      <line x1="100" y1="108" x2="294" y2="108" stroke="currentColor" stroke-width="1" stroke-dasharray="6 3" opacity="0.7" />

      <!-- 砲塔與觀瞄組件 -->
      <path d="${turretPath}" fill="rgba(30, 58, 95, 0.14)" stroke="currentColor" stroke-width="1.8" />
      <rect x="182" y="57" width="16" height="9" fill="none" stroke="currentColor" stroke-width="1.3" />
      <rect x="214" y="59" width="12" height="7" fill="none" stroke="currentColor" stroke-width="1.2" />
      <line x1="145" y1="66" x2="145" y2="30" stroke="currentColor" stroke-width="1" opacity="0.75" />

      <!-- 滑膛主砲與排煙器 -->
      <line x1="258" y1="79" x2="${barrelEnd}" y2="79" stroke="currentColor" stroke-width="4" stroke-linecap="butt" />
      <rect x="310" y="75" width="22" height="8" fill="var(--bg-blueprint, #eceae1)" stroke="currentColor" stroke-width="1.3" />
      <rect x="${Number(barrelEnd) - 8}" y="76" width="8" height="6" fill="none" stroke="currentColor" stroke-width="1.2" />
    </svg>
  `;
}
