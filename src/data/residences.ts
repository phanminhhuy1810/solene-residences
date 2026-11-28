export interface ResidenceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  area: string;
  bedrooms: string;
  ceiling: string;
  orientation: string;
  handover: string;
  priceGuide: string;
  description: string;
  highlights: string[];
  materials: { name: string; swatch: string; origin: string }[];
  image: string;
  floorplanType: 'penthouse' | 'duplex' | 'garden' | 'suite' | 'atelier';
}

export interface ShowcaseSpace {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: string;
  image: string;
  linkedResidenceId: string;
}

export interface LivingPrivilege {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs: string[];
}

export interface CreationStage {
  id: string;
  num: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  callouts?: { label: string; detail: string; x: string; y: string }[];
}

export interface MenuItem {
  id: string;
  label: string;
  targetId: string;
  caption: string;
  image: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'collection',
    label: 'Bộ sưu tập',
    targetId: 'collection',
    caption: '01 / CROWN RIVER PENTHOUSE',
    image: './images/col-penthouse.jpg',
  },
  {
    id: 'philosophy',
    label: 'Triết lý',
    targetId: 'editorial',
    caption: '02 / KIẾN TRÚC ĐÁ TRAVERTINE',
    image: './images/editorial-exterior.jpg',
  },
  {
    id: 'showcase',
    label: 'Không gian',
    targetId: 'showcase',
    caption: '03 / PHÒNG KHÁCH THÔNG TẦNG 6.2M',
    image: './images/hero-living.jpg',
  },
  {
    id: 'privileges',
    label: 'Đặc quyền',
    targetId: 'privileges',
    caption: '04 / HỒ BƠI NGỌC BÍCH VEN SÔNG',
    image: './images/amenity-pool.jpg',
  },
  {
    id: 'process',
    label: 'Hành trình',
    targetId: 'process',
    caption: '05 / BẾP ĐẢO ĐÁ TRAVERTINE',
    image: './images/showcase-kitchen.jpg',
  },
  {
    id: 'contact',
    label: 'Liên hệ',
    targetId: 'consultation',
    caption: '06 / MASTER SUITE BÌNH MINH',
    image: './images/showcase-master.jpg',
  },
];

export const COLLECTION_RESIDENCES: ResidenceItem[] = [
  {
    id: 'crown-penthouse',
    code: '01',
    title: '(01) Crown River Penthouse',
    shortTitle: 'Crown Penthouse',
    subtitle: 'Tầng 05 • Sân vườn trên không 360°',
    area: '465 m²',
    bedrooms: '4 Phòng ngủ + Phòng trà',
    ceiling: '6.2 m (Thông tầng)',
    orientation: 'Đông Nam — Trực diện sông',
    handover: 'Bespoke Travertine & Gỗ óc chó Ý',
    priceGuide: 'Theo thư mời riêng',
    description:
      'Ngự trị trên tầng cao nhất của khối kiến trúc giật cấp, nơi hiên đá Travertine uốn cong ôm trọn tán đại thụ sứ trắng và dòng sông êm ả lúc hoàng hôn.',
    highlights: [
      'Thang máy riêng mở cửa trực tiếp vào sảnh đón đá nguyên khối',
      'Vườn treo 110 m² với hồ nước nông phản chiếu ánh chiều',
      'Hệ lam đồng xước chắn nắng tự động theo quỹ đạo mặt trời',
      'Bếp đảo đôi kết hợp quầy rượu vang 400 chai kiểm soát nhiệt độ',
    ],
    materials: [
      { name: 'Roman Travertine Mài Mờ', swatch: '#D9CDB8', origin: 'Tivoli, Ý' },
      { name: 'Đồng Xước Patina', swatch: '#9A7B4F', origin: 'Thụy Sĩ' },
      { name: 'Đá Cẩm Thạch Ngọc Bích', swatch: '#1E463B', origin: 'Guatemala' },
      { name: 'Vải Lanh Dệt Thủ Công', swatch: '#EFEAE0', origin: 'Bỉ' },
    ],
    image: './images/col-penthouse.jpg',
    floorplanType: 'penthouse',
  },
  {
    id: 'grand-duplex',
    code: '02',
    title: '(02) Grand Double-Height Duplex',
    shortTitle: 'Riverfront Duplex',
    subtitle: 'Tầng 03–04 • Thông tầng 6.2m',
    area: '340 m²',
    bedrooms: '3 Phòng ngủ + Gallery',
    ceiling: '6.2 m (Phòng khách)',
    orientation: 'Đông — Đón nắng bình minh',
    handover: 'Hoàn thiện cao cấp Bespoke',
    priceGuide: 'Từ 68 tỷ VNĐ',
    description:
      'Khoảng thông tầng 6.2m kết nối cầu thang đá điêu khắc uốn lượn cùng vách kính không khung cao kịch trần, biến dòng sông ngoài kia thành bức tranh sống động.',
    highlights: [
      'Cầu thang xoắn bê tông bọc đá Travertine chế tác liền khối',
      'Rèm lanh hai lớp cao 6m vận hành êm ái không tiếng động',
      'Phòng ăn gallery riêng tư với vách bình phong đồng dệt thủ công',
      'Phòng Master hướng sông kèm phòng thay đồ walk-in gỗ óc chó',
    ],
    materials: [
      { name: 'Travertine Vàng Ấm', swatch: '#DFD2BC', origin: 'Ý' },
      { name: 'Gỗ Óc Chó Mỹ Sấy Khô', swatch: '#5A3E2B', origin: 'Bắc Mỹ' },
      { name: 'Đá Verde Alpi', swatch: '#17372E', origin: 'Val d’Aosta' },
      { name: 'Bouclé Kem Tự Nhiên', swatch: '#F2ECE1', origin: 'Pháp' },
    ],
    image: './images/col-duplex.jpg',
    floorplanType: 'duplex',
  },
  {
    id: 'garden-villa',
    code: '03',
    title: '(03) Sanctuary Garden Villa',
    shortTitle: 'Garden Sky Villa',
    subtitle: 'Tầng 01 • Vườn riêng & Kênh nước ngọc bích',
    area: '385 m²',
    bedrooms: '3 Phòng ngủ + Sân vườn 140 m²',
    ceiling: '4.2 m',
    orientation: 'Nam — Công viên ven sông',
    handover: 'Kèm hồ cảnh quan & vườn nhiệt đới',
    priceGuide: 'Từ 74 tỷ VNĐ',
    description:
      'Ẩn mình sau những phiến đá bước dạo nổi trên mặt nước ngọc bích, nơi ranh giới giữa phòng khách và khu vườn nhiệt đới ven sông hoàn toàn tan biến.',
    highlights: [
      'Kênh nước phản chiếu ngọc bích bao quanh hiên nhà riêng tư',
      'Hệ cửa kính xếp trượt mở rộng 100% khẩu độ ra sân vườn',
      'Lối đi riêng kết nối trực tiếp đường dạo bộ ven sông 180m',
      'Khu vực trà đạo & thư giãn ngoài trời dưới tán cây bản địa',
    ],
    materials: [
      { name: 'Đá Bazan Chẻ Tay', swatch: '#4B4E4A', origin: 'Việt Nam' },
      { name: 'Gạch Mosaic Ngọc Bích', swatch: '#194A3D', origin: 'Nhật Bản' },
      { name: 'Đồng Thau Xước', swatch: '#A68356', origin: 'Đức' },
      { name: 'Gỗ Teak Tự Nhiên', swatch: '#7A5B3E', origin: 'Miến Điện' },
    ],
    image: './images/col-garden-villa.jpg',
    floorplanType: 'garden',
  },
  {
    id: 'horizon-suite',
    code: '04',
    title: '(04) Horizon River Suite',
    shortTitle: 'Horizon 3BR Suite',
    subtitle: 'Tầng 02 • Ban công cong Panorama 270°',
    area: '268 m²',
    bedrooms: '3 Phòng ngủ',
    ceiling: '3.8 m',
    orientation: 'Đông Nam — Góc sông 270°',
    handover: 'Đầy đủ nội thất thiết kế Ý',
    priceGuide: 'Từ 52 tỷ VNĐ',
    description:
      'Tối ưu hóa từng góc nhìn 270 độ về phía khúc quanh sông êm đềm, kết hợp bồn tắm đá nguyên khối đặt cạnh hệ lam đồng đón nắng chiều dịu nhẹ.',
    highlights: [
      'Ban công cong Travertine dài 18m ôm trọn mặt đứng phòng khách và Master',
      'Phòng tắm Master kiểu Aman với bồn tắm tạc từ đá nguyên khối',
      'Bếp mở liên thông quầy đảo đá liền lạc cùng phòng ăn 8 chỗ',
      'Hệ thống lọc không khí và kiểm soát độ ẩm chuẩn bảo tàng',
    ],
    materials: [
      { name: 'Travertine Silver', swatch: '#CEC5B5', origin: 'Tivoli, Ý' },
      { name: 'Kính Low-E Siêu Trong', swatch: '#C9D5D1', origin: 'Bỉ' },
      { name: 'Đồng Hun Nâu', swatch: '#866946', origin: 'Ý' },
      { name: 'Linen Kháng Khuẩn', swatch: '#ECE6DA', origin: 'Ý' },
    ],
    image: './images/col-spa-suite.jpg',
    floorplanType: 'suite',
  },
  {
    id: 'atelier-residence',
    code: '05',
    title: '(05) Atelier Travertine Residence',
    shortTitle: 'Atelier 2BR',
    subtitle: 'Tầng 02–03 • Không gian tĩnh tại & Nghệ thuật',
    area: '195 m²',
    bedrooms: '2 Phòng ngủ + Phòng làm việc',
    ceiling: '3.8 m',
    orientation: 'Tây Nam — Vườn nội khu tĩnh lặng',
    handover: 'Hoàn thiện tinh xảo tiêu chuẩn Gallery',
    priceGuide: 'Từ 38 tỷ VNĐ',
    description:
      'Dành riêng cho những tâm hồn yêu sự tĩnh lặng và sưu tầm nghệ thuật: nơi mỗi đường cong tường đá và khe sáng đều được tính toán như một phòng triển lãm tư nhân.',
    highlights: [
      'Tường cong không góc cạnh tạo dòng chảy ánh sáng dịu mắt suốt cả ngày',
      'Phòng đọc sách & làm việc cách âm tuyệt đối chuẩn studio',
      'Hệ tủ âm tường bọc da thuộc và gỗ óc chó chế tác thủ công',
      'Công nghệ chiếu sáng Tunable White mô phỏng ánh sáng tự nhiên',
    ],
    materials: [
      { name: 'Vữa Khoáng Marmorino', swatch: '#E7DFD1', origin: 'Venice, Ý' },
      { name: 'Travertine Navona', swatch: '#D6C8B2', origin: 'Ý' },
      { name: 'Da Aniline Cognac', swatch: '#8D5B3C', origin: 'Ý' },
      { name: 'Đồng Đánh Bóng Mờ', swatch: '#B39368', origin: 'Thụy Sĩ' },
    ],
    image: './images/hero-living.jpg',
    floorplanType: 'atelier',
  },
];

export const SHOWCASE_SPACES: ShowcaseSpace[] = [
  {
    id: 'facade',
    title: 'Kiến Trúc Ven Sông Độc Bản',
    category: '01 / TỔNG THỂ KIẾN TRÚC',
    description:
      'Khối kiến trúc 5 tầng giật cấp mềm mại từ đá Travertine uốn lượn, nép mình bên 180m mặt tiền sông xanh mát.',
    specs: '5 Tầng Giật Cấp • 28 Dinh Thự • Mật Độ Xây Dựng 24%',
    image: './images/editorial-exterior.jpg',
    linkedResidenceId: 'crown-penthouse',
  },
  {
    id: 'living',
    title: 'Phòng Khách Thông Tầng 6.2m',
    category: '02 / KHÔNG GIAN TIẾP ĐÓN',
    description:
      'Ánh nắng chiều xuyên qua tán cây đổ bóng xuống sàn đá Travertine và sofa kem êm ái bên cầu thang điêu khắc.',
    specs: 'Trần Cao 6.2m • Vách Kính Không Khung • View Sông Trực Diện',
    image: './images/hero-living.jpg',
    linkedResidenceId: 'grand-duplex',
  },
  {
    id: 'master',
    title: 'Master Suite Bình Minh',
    category: '03 / PHÒNG NGỦ CHÍNH',
    description:
      'Thức dậy cùng tiếng lá xào xạc và mặt sông lấp lánh sau hệ lam đồng xước, trong hơi ấm của gỗ óc chó và vải lanh.',
    specs: 'Diện Tích 72 m² • Hiên Riêng Ven Sông • Lam Đồng Chắn Nắng',
    image: './images/showcase-master.jpg',
    linkedResidenceId: 'horizon-suite',
  },
  {
    id: 'kitchen',
    title: 'Bếp Đảo Đá Travertine',
    category: '04 / NGHỆ THUẬT ẨM THỰC',
    description:
      'Đảo bếp tạc từ đá Travertine kết hợp mặt đá cẩm thạch ngọc bích, mở thẳng ra hiên ăn tối ngoài trời lúc hoàng hôn.',
    specs: 'Đá Nguyên Khối Ý • Thiết Bị Gaggenau 400 Series • Hiên Sông',
    image: './images/showcase-kitchen.jpg',
    linkedResidenceId: 'grand-duplex',
  },
  {
    id: 'pool',
    title: 'Hồ Bơi Ngọc Bích Ven Sông',
    category: '05 / ĐẶC QUYỀN WELLNESS',
    description:
      'Mặt hồ vô cực lát đá ngọc bích nối liền đường chân trời mặt sông, bao bọc bởi bình phong đồng dệt thủ công tinh xảo.',
    specs: 'Dài 45m • Nước Khoáng Điện Phân Muối • Pavilion Riêng Tư',
    image: './images/amenity-pool.jpg',
    linkedResidenceId: 'garden-villa',
  },
];

export const LIVING_PRIVILEGES: LivingPrivilege[] = [
  {
    id: 'craftsmanship',
    num: '01',
    title: 'Nghệ Thuật Đá & Ánh Sáng',
    subtitle: 'Vật liệu tự nhiên trường tồn cùng thời gian',
    description:
      'Mỗi bức tường cong tại Solène được ốp bằng đá Roman Travertine tuyển chọn từ mỏ đá Tivoli, kết hợp cùng hệ lam đồng xước thẳng đứng để dệt nên vũ điệu của nắng và bóng râm qua từng giờ trong ngày.',
    image: './images/detail-travertine.jpg',
    specs: [
      'Đá Travertine nguyên phiến nhập khẩu từ Ý',
      'Hệ lam đồng xước Anodized chống ăn mòn khí hậu nhiệt đới',
      'Thiết kế không góc cạnh tối ưu dòng chảy khí & ánh sáng',
      'Kính hộp Low-E 3 lớp cách âm 42dB tuyệt đối',
    ],
  },
  {
    id: 'wellness',
    num: '02',
    title: 'Hồ Bơi Ngọc Bích & Wellness',
    subtitle: 'Ốc đảo phục hồi thân — tâm — trí chuẩn Aman',
    description:
      'Không gian hồ bơi khoáng muối vô cực ôm sát bờ sông, ẩn mình sau những tấm bình phong đồng đan thủ công, mang lại sự riêng tư tuyệt đối cho 28 chủ nhân tinh hoa.',
    image: './images/amenity-pool.jpg',
    specs: [
      'Hồ bơi vô cực nước khoáng 45m hướng thẳng mặt sông',
      'Bồn ngâm nóng thảo mộc & phòng xông hơi đá muối Himalaya',
      'Sảnh Pavilion thiền và yoga ngoài trời dưới tán đại thụ',
      'Lối dạo bộ ven sông riêng tư dài 180m chỉ dành cho cư dân',
    ],
  },
  {
    id: 'clubhouse',
    num: '03',
    title: 'Câu Lạc Bộ Cư Dân Riêng Tư',
    subtitle: 'Thư viện rượu vang & phòng tiếp khách thượng lưu',
    description:
      'Nơi đón tiếp đối tác và bạn bè trong bầu không khí trầm ấm của gỗ óc chó, nhung xanh ngọc bích và ánh đèn đồng dịu nhẹ bên mặt sông tĩnh lặng lúc hoàng hôn.',
    image: './images/amenity-club.jpg',
    specs: [
      'Hầm rượu vang tư nhân & phòng thử rượu 12 chỗ ngồi',
      'Thư viện kiến trúc & nghệ thuật tuyển chọn hơn 1.200 đầu sách',
      'Phòng họp VIP cách âm chuẩn quốc tế phục vụ làm việc từ xa',
      'Bếp trưởng riêng phục vụ tiệc tối Bespoke theo yêu cầu',
    ],
  },
  {
    id: 'concierge',
    num: '04',
    title: 'Đặc Quyền Quản Gia 24/7',
    subtitle: 'Sự chăm sóc thầm lặng đến từng chi tiết nhỏ nhất',
    description:
      'Từ việc chuẩn bị nhiệt độ phòng trước khi bạn trở về, chăm sóc khu vườn trên không, đến đặt bến du thuyền riêng — mọi nhu cầu đều được thực hiện chỉ bằng một chạm.',
    image: './images/showcase-master.jpg',
    specs: [
      'Đội ngũ quản gia riêng đào tạo theo chuẩn khách sạn 6 sao',
      'Bến du thuyền tư nhân kết nối trung tâm thành phố trong 10 phút',
      'An ninh 4 lớp nhận diện sinh trắc học & thang máy riêng từng căn',
      'Dịch vụ bảo trì đá tự nhiên và đồ gỗ định kỳ hàng quý',
    ],
  },
];

export const CREATION_STAGES: CreationStage[] = [
  {
    id: 'concept',
    num: '01',
    phase: 'GIAI ĐOẠN 01 / KHỞI NIỆM',
    title: 'Khởi niệm không gian',
    subtitle: 'Định hình khung kết cấu & trục hướng sông',
    description:
      'Mọi dinh thự bắt đầu từ việc đo đạc chính xác quỹ đạo mặt trời, hướng gió sông và tỷ lệ vàng của khoảng thông tầng để tối đa hóa sự giao hòa với thiên nhiên.',
  },
  {
    id: 'floorplan',
    num: '02',
    phase: 'GIAI ĐOẠN 02 / MẶT BẰNG',
    title: 'Kiến tạo mặt bằng',
    subtitle: 'Bố trí công năng liền mạch & lối giao thông tĩnh',
    description:
      'Phân tách rành mạch không gian tiếp khách mở và khu vực nghỉ ngơi riêng tư; đảo bếp trung tâm được đặt tại điểm giao thoa ánh sáng đẹp nhất.',
  },
  {
    id: 'lighting',
    num: '03',
    phase: 'GIAI ĐOẠN 03 / HÌNH KHỐI 3D',
    title: 'Định hình ánh sáng',
    subtitle: 'Nghiên cứu hình khối đơn sắc & khe sáng kiến trúc',
    description:
      'Mô hình hóa 3D toàn bộ đường cong trần, vách tủ âm tường và độ rọi tự nhiên xuyên qua hệ lam trước khi đưa bất kỳ vật liệu nào vào thi công.',
  },
  {
    id: 'materials',
    num: '04',
    phase: 'GIAI ĐOẠN 04 / VẬT LIỆU',
    title: 'Tuyển chọn vật liệu',
    subtitle: 'Hòa phối đá Travertine, gỗ óc chó & đồng xước',
    description:
      'Mỗi phiến đá Ý, thanh gỗ óc chó xẻ rãnh và tấm đồng xước đều được kiểm duyệt trực tiếp dưới ánh sáng tự nhiên tại công trình để đạt độ đồng nhất hoàn mỹ.',
    callouts: [
      { label: 'Đá Roman Travertine', detail: 'Tivoli, Ý — Mài mờ chống thấm', x: '34%', y: '62%' },
      { label: 'Gỗ Óc Chó Fluted', detail: 'Chế tác rãnh dọc thủ công', x: '72%', y: '34%' },
      { label: 'Ánh Sáng 2700K', detail: 'Hắt trần gián tiếp không chói', x: '52%', y: '20%' },
    ],
  },
  {
    id: 'handover',
    num: '05',
    phase: 'GIAI ĐOẠN 05 / HOÀN THIỆN',
    title: 'Bàn giao tuyệt tác',
    subtitle: 'Không gian sống trọn vẹn cảm xúc & di sản',
    description:
      'Khoảnh khắc ánh nắng hoàng hôn tràn vào căn bếp đảo đá Travertine, hoàn thiện một tuyệt tác sống độc bản sẵn sàng chào đón chủ nhân.',
  },
];

export const LEGACY_PILLARS = [
  {
    id: 'craft',
    title: 'Kiến trúc di sản thế kỷ',
    description:
      'Kết cấu bê tông dự ứng lực vượt nhịp lớn kết hợp đá tự nhiên nguyên phiến và đồng xước, đảm bảo vẻ đẹp ngày càng trầm mặc và sang trọng theo năm tháng.',
  },
  {
    id: 'privacy',
    title: 'Riêng tư tuyệt đối — 28 chủ nhân',
    description:
      'Mỗi tầng chỉ bố trí 4 đến 6 dinh thự với sảnh thang máy riêng biệt, tách hoàn toàn giao thông phục vụ và lối đi dành cho quản gia.',
  },
  {
    id: 'sanctuary',
    title: 'Vận hành chuẩn nghỉ dưỡng 6 sao',
    description:
      'Hệ sinh thái tiện ích Wellness, bến du thuyền và dịch vụ concierge cá nhân hóa 24/7 giúp mỗi ngày trở về nhà là một kỳ nghỉ dưỡng đích thực.',
  },
];
