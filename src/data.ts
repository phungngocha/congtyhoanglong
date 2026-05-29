import { StrategicPillar, MetricCard, FactoryDetails, CareerJob } from './types';

export const METRICS: MetricCard[] = [
  {
    titleVi: "100% Chất lượng & An toàn",
    titleEn: "100% Quality & Safety",
    value: "100%",
    descriptionVi: "Cam kết tuyệt đối về tiêu chuẩn kỹ thuật và an toàn lao động trong mọi công đoạn sản xuất.",
    descriptionEn: "Absolute commitment to technical standards and occupational safety in all production steps.",
    icon: "ShieldAlert"
  },
  {
    titleVi: "Vị thế chiến lược",
    titleEn: "Strategic Location",
    value: "Hưng Yên",
    descriptionVi: "Tọa lạc tại tâm điểm Đồng bằng Sông Hồng, tối ưu hóa chi phí logistics và thời gian vận chuyển.",
    descriptionEn: "Located at the heart of the Red River Delta, optimizing logistics costs and delivery times.",
    icon: "Compass"
  },
  {
    titleVi: "Nhân lực chất lượng cao",
    titleEn: "High-Quality Human Resources",
    value: "20+ Năm",
    descriptionVi: "Đội ngũ kỹ sư và chuyên gia dày dặn kinh nghiệm, được đào tạo theo tiêu chuẩn quốc tế.",
    descriptionEn: "A team of highly experienced engineers and experts trained to international standards.",
    icon: "Users"
  }
];

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    id: "vision",
    titleVi: "Tầm nhìn",
    titleEn: "Vision",
    descriptionVi: "Trở thành biểu tượng của sự tin cậy trong ngành sản xuất công nghiệp, kiến tạo những giá trị bền vững cho cộng đồng và đối tác quốc tế.",
    descriptionEn: "To become a symbol of trust in the industrial manufacturing sector, creating sustainable values for the community and international partners.",
    icon: "Eye"
  },
  {
    id: "mission",
    titleVi: "Sứ mệnh",
    titleEn: "Mission",
    descriptionVi: "Chúng tôi mang theo 3 giá trị sứ mệnh cốt yếu đến mọi dự án công trình:",
    descriptionEn: "We carry 3 key mission values into every infrastructure project:",
    icon: "Rocket",
    bulletsVi: [
      "Đối tác: Đồng hành cùng thịnh vượng.",
      "Khách hàng: Giải pháp tối ưu nhất.",
      "Xã hội: Phát triển bền vững."
    ],
    bulletsEn: [
      "Partners: Accompanying prosperity.",
      "Customers: The most optimal solutions.",
      "Society: Sustainable development."
    ]
  },
  {
    id: "values",
    titleVi: "Giá trị cốt lõi",
    titleEn: "Core Values",
    descriptionVi: "Nền tảng giúp Hoàng Long xây dựng lòng tin tuyệt đối và vị thế vững bền trong lòng khách hàng.",
    descriptionEn: "The foundation that helps Hoang Long build absolute trust and a lasting position with clients.",
    icon: "Star",
    bulletsVi: [
      "Chất lượng: Nền tảng của mọi sản phẩm và dịch vụ.",
      "Uy tín: Kim chỉ nam trong mọi quan hệ hợp tác.",
      "Bền vững: Gắn liền lợi ích kinh tế với bảo vệ môi trường."
    ],
    bulletsEn: [
      "Quality: The foundation of all products and services.",
      "Prestige: The guiding star in all cooperative relations.",
      "Sustainability: Connecting economic interest with environmental protection."
    ]
  }
];

export const FACTORIES: FactoryDetails[] = [
  {
    id: "factory-01",
    nameVi: "Nhà máy 2 tầng - 2,880m2",
    nameEn: "2-Story Factory Complex - 2,880m2",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG56xkZLplAFir6_dU5HF_YG9eE7IjJmBIvKgNetBRQQf8ULUbwZSWzgPUeEyzQmbFN-17an7gM9lPBqSNubzNSFTQKQFSMaSNgGbDWn0D1ecZEovu3DNjh3cw7rFLON2GtCUzuXVzyl5N6MnHmqMamY4MvsUekefGhX9IXLUoECL4_T5VgpijhdURuNNLJr7ZO5BJc-yQlHik9bYIc1YRBD_KOZDoMRFszWK3QxZoecZsFGdUv2O0cn_7mpZJBf_V6dnNpYwIanI",
    tag: "FACTORY COMPLEX 01",
    specsVi: "Thiết kế đa năng, tối ưu hóa dây chuyền lắp ráp và quản lý kho bãi hiện đại.",
    specsEn: "Versatile design, optimizing assembly lines and modern warehouse management.",
    descriptionVi: "Hệ thống sàn chịu lực vượt trội, trang bị phòng sạch tiêu chuẩn quốc tế phục vụ các thiết bị điện tử.",
    descriptionEn: "Superior load-bearing floor system, equipped with international standard cleanrooms for electronic assembly."
  },
  {
    id: "factory-02",
    nameVi: "Nhà máy 3 tầng - 2,880m2",
    nameEn: "3-Story Factory Complex - 2,880m2",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1E6VS3WyKmUfEKJZ3v_Ask4SO1XJ-cscQtuYwNW9kytMeTRUB0NThR-9R5wslKUnVlmjDA6IScMTvA5_04I2_c762jWgVqNEtG4nGCH8Qt_sWmL37T2tQYUGzlwQAxZ2lHWxAuHWH7NwGTjIYpINzK_D8WBgYSHWo-2xRNMxBBeGXW_KejqARrpfKjfx8MejEZ9pug3QZYl2lWZPBo12az5xy7YVbocBBeryMyw4gZcDuXr75g9ebpmB3HXkSQ_doZxghq8l5XlY",
    tag: "FACTORY COMPLEX 02",
    specsVi: "Tổ hợp sản xuất tích hợp văn phòng điều hành, đạt chuẩn quốc tế về hiệu suất.",
    specsEn: "Integrated production complex with executive offices meting international efficiency benchmarks.",
    descriptionVi: "Thi công bằng vật liệu cách âm cách nhiệt tốt, trang bị hệ thống quản lý năng lượng thông minh.",
    descriptionEn: "Built with premium acoustic & thermal insulation, equipped with a smart energy management system."
  }
];

export const CAREER_JOBS: CareerJob[] = [
  {
    id: "job-01",
    titleVi: "Nhân viên Vận hành Máy",
    titleEn: "Machine Operators",
    tagVi: "Toàn thời gian",
    tagEn: "Full-Time",
    tagStyle: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    descriptionVi: "Yêu cầu kinh nghiệm vận hành dây chuyền tự động hóa và thiết bị cơ khí chính xác CNC.",
    descriptionEn: "Requires expertise in automated production lines and high-precision CNC operations.",
    icon: "Cpu"
  },
  {
    id: "job-02",
    titleVi: "Quản lý Kho / Logistics",
    titleEn: "Warehouse & Logistics Manager",
    tagVi: "Tuyển gấp",
    tagEn: "Urgent",
    tagStyle: "bg-amber-100 text-amber-850 dark:bg-amber-900/40 dark:text-amber-350",
    descriptionVi: "Quản lý dòng chảy chuỗi cung ứng, xuất nhập hàng tồn kho và hệ thống lưu trữ tự động.",
    descriptionEn: "Managing supply chain flows, inventory auditing, and automated storage systems.",
    icon: "Boxes"
  },
  {
    id: "job-03",
    titleVi: "Chuyên viên Kế toán & Nhân sự",
    titleEn: "Accounting & HR Specialist",
    tagVi: "Văn phòng HQ",
    tagEn: "HQ Office",
    tagStyle: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    descriptionVi: "Quản trị doanh nghiệp, lập kế hoạch tài chính, phát triển bền vững nguồn nhân lực tài năng.",
    descriptionEn: "Corporate governance, financial planning, and strategic human resource development.",
    icon: "Briefcase"
  }
];
