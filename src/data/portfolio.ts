const english = {
  name: 'Tran Quang Truong',
  initials: 'TQT',
  location: 'Ho Chi Minh City, Vietnam',
  email: 'truongt491@gmail.com',
  phone: '0344 823 781',
  phoneHref: 'tel:+84344823781',
  resume: '/CV-TranQuangTruong-Developer.pdf',
  socials: {
    github: 'https://github.com/vaihonbi',
    linkedin: 'https://www.linkedin.com/in/tran-quang-truong',
  },
  meta: {
    title: 'Tran Quang Truong | Backend Developer',
    description:
      'Tran Quang Truong, Backend Developer in Ho Chi Minh City with 5 years of experience in Node.js, TypeScript, NestJS, PostgreSQL, and AWS.',
    socialDescription:
      'Backend development with Node.js, TypeScript, NestJS, and AWS. APIs, databases, and integrations from requirements to production.',
  },
  ui: {
    skipContent: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    languageStatus: 'The website is now in English.',
    toggleTheme: 'Toggle color theme',
    light: 'Light',
    dark: 'Dark',
    menu: 'Menu',
    close: 'Close',
    viewWork: 'View my work',
    downloadCV: 'Download CV',
    downloadFullCV: 'Download full CV',
    resumeLanguage: 'Download CV in English',
    role: 'Backend Developer',
    basedIn: 'Based in',
    contribution: 'My contribution',
    projectWebsite: 'Project website',
    opensNewTab: 'opens in a new tab',
    contactTitle: "Let's build your next backend.",
    phone: 'Phone',
    footer: 'Built with care.',
  },
  sections: {
    about: '01 / About me',
    skills: '02 / What I do',
    experience: '03 / Experience',
    projects: '04 / Selected work',
    education: '05 / Education',
    contact: '06 / Contact',
  },
  projectsIntro:
    'Professional projects delivered as part of company teams. Each entry describes my role and backend contributions.',
  aboutTitle: 'From business requirements to production.',
  about:
    'I am a Backend Developer with 5 years of experience specializing in Node.js and AWS cloud services. I design scalable RESTful APIs, optimize database performance, and take ownership from requirements analysis and database design through production release. I adapt quickly to new teams and enjoy working with frontend developers and business teams to turn requirements into reliable systems.',
  hero: {
    eyebrow: 'Backend Developer / Node.js & TypeScript',
    title: 'Behind every reliable product.',
    description:
      'I build the APIs, databases, and integrations that keep products moving. Five years of backend experience across distribution, healthcare, e-commerce, and payroll systems.',
    caption: '5 years of backend development',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Work', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    {
      title: 'Backend & APIs',
      description: 'Node.js, NestJS, Express.js, RESTful APIs, GraphQL, and Strapi CMS.',
    },
    {
      title: 'Data & messaging',
      description: 'PostgreSQL, MongoDB, Redis, RabbitMQ, database design, and query optimization.',
    },
    {
      title: 'Cloud & DevOps',
      description: 'AWS, Docker, Git, GitHub, GitLab, and production releases.',
    },
    {
      title: 'Languages',
      description: 'TypeScript, JavaScript, and SQL for backend services and data workflows.',
    },
    {
      title: 'System integrations',
      description:
        'Keycloak SSO, Salesforce, warehouse synchronization, and third-party payment services.',
    },
    {
      title: 'How I work',
      description:
        'Agile/Scrum, cross-team collaboration, VS Code, and reading technical documentation in English.',
    },
  ],
  experience: [
    {
      role: 'Backend Node.js Developer',
      company: 'Finviet Technology',
      period: 'Apr 2024 - Jul 2026',
      location: 'Ho Chi Minh City',
      description:
        'Developed and maintained a Distribution Management System covering distributors, sales employees, and sales/order operations. Collaborated with frontend developers and other teams to deliver features based on business requirements.',
    },
    {
      role: 'Backend Node.js Developer',
      company: 'Eplus Research',
      period: 'Jan 2023 - Mar 2024',
      location: 'Ho Chi Minh City',
      description:
        'Built and maintained features for functional food and medical device management systems, working with frontend developers to implement and integrate new business requirements.',
    },
    {
      role: 'Backend Node.js Developer',
      company: 'Gigantec Media',
      period: 'Apr 2021 - Sep 2022',
      location: 'Ho Chi Minh City',
      description:
        'Developed Node.js and Strapi CMS services, designed database schemas and APIs, and built an employee management and payroll system in collaboration with frontend teams.',
    },
  ],
  projects: [
    {
      number: '01',
      title: 'Distribution Management System',
      company: 'Finviet Technology',
      period: 'Oct 2024 - May 2026',
      role: 'Backend Developer',
      description:
        'Distributor, sales employee, and order management for a web admin portal and sales mobile application.',
      highlights: [
        'Designed sales management database schemas and backend APIs from requirements through production release.',
        'Worked on independently deployed services communicating asynchronously through RabbitMQ, and integrated Keycloak SSO.',
        'Optimized PostgreSQL queries and built APIs for third-party supplier management integration.',
        'Built sales route management and store check-in/check-out modules with visit history tracking.',
        'Developed exhibition program registration, including image approval by period, reward eligibility checks and reminder notifications.',
        'Added contract creation from merchant registrations and Excel imports for changing sales route distributors.',
      ],
      tags: ['TypeScript', 'NestJS', 'Node.js', 'PostgreSQL', 'Redis', 'RabbitMQ'],
      url: 'https://dms.finviet.com.vn/',
    },
    {
      number: '02',
      title: 'Maintenance System VNVC',
      company: 'Eplus Research',
      period: 'May 2023 - 2024',
      role: 'Backend Developer',
      description:
        'An internal maintenance platform for tracking equipment, maintenance plans, calibration and inspection schedules across vaccination centers. Built as a modular NestJS monolith with a PostgreSQL data layer and Redis-backed services.',
      highlights: [
        'Implemented maintenance and maintenance-detail workflows, including CRUD operations, filtering, sorting, status transitions, plans, execution records, and device recommendations.',
        'Built device lifecycle features for maintenance, calibration, inspection and safety-inspection schedules, plus device history and state management.',
        'Built monthly and yearly maintenance Excel exports and refined calibration reports, including report filters and center-based device filtering.',
        'Extended calibration reminders to identify devices missing monthly plans, notify branch, regional and general managers, and enable or disable the reminder scheduler through an admin API.',
        'Built region and branch management modules with assigned user relationships, accent-insensitive search, pagination, soft deletion and business rule validation.',
        'Implemented password recovery with email templates and maintained notification content, device attachments and file retrieval APIs.',
      ],
      tags: ['TypeScript', 'NestJS', 'TypeORM', 'PostgreSQL', 'Redis', 'Bull', 'ExcelJS', 'Docker'],
      url: 'https://baotri.vnvc.info/',
    },
    {
      number: '03',
      title: 'Ecogreen',
      company: 'Eplus Research',
      period: '2023',
      role: 'Backend Developer',
      description:
        'An online pharmacy and admin platform covering customers, products, drugstores, orders, vouchers, loyalty and content. The backend uses NestJS with Fastify, Sequelize, Redis and asynchronous Bull queues for external system integration.',
      highlights: [
        'Built drugstore and pharmacy operations including validated Excel import, replace and update flows, success/failure result files, region-based exports, and drugstore image upload/search APIs.',
        'Worked on order status and order-log workflows, cancellation and merged-order handling, with asynchronous CRM and SAP synchronization through Bull producers and consumers.',
        'Implemented and maintained voucher rules such as expiry, quantity limits, multi-use behavior and cache expiry, alongside product promotion and bestseller caching.',
        'Extended customer/admin authentication, user and drugstore validation, landing-page APIs and production fixes across the existing backend.',
        'Added authenticated WebSocket connections and customer notifications for order status changes, with a notification module for persisted messages.',
        'Integrated CASL authorization and implemented role cloning for administration.',
        'Built Bull workers for voucher SMS delivery, added retry handling and delivery logs, and extended SMS processing for voucher slot updates.',
        'Maintained scheduled sitemap generation and added Redis caching for promotion, bestseller and recently purchased product lists.',
      ],
      tags: [
        'TypeScript',
        'NestJS',
        'Fastify',
        'Sequelize',
        'PostgreSQL',
        'Redis',
        'Bull',
        'ExcelJS',
        'CRM / SAP',
      ],
      url: 'https://ecogreen.com.vn/',
    },
    {
      number: '04',
      title: 'Sales Network',
      company: 'Gigantec Media',
      period: '2021 - 2022',
      role: 'Backend Developer / DevOps',
      description:
        'Sales staff management and employee payroll through third-party payment services.',
      highlights: [
        'Developed the backend from scratch through release, supporting sales staff management and payroll processing.',
        'Developed salary and bonus payout workflows through NganLuong and integrated the 9Pay payment service.',
        'Built Airtable synchronization for salary, bonus and penalty data, with notifications when salary and bonus records changed.',
        'Integrated DocuSign for sending documents for electronic signatures, including access token and webhook handling.',
      ],
      tags: [
        'TypeScript',
        'Express.js',
        'PostgreSQL',
        'GraphQL',
        'Redis',
        'Airtable',
        '9Pay',
        'NganLuong',
      ],
      url: null,
    },
    {
      number: '05',
      title: 'Traderhub',
      company: 'Gigantec Media',
      period: '2021 - 2022',
      role: 'Backend Developer / DevOps',
      description:
        'A forum where traders share news, publish posts, exchange information, and message each other.',
      highlights: [],
      tags: ['JavaScript', 'Strapi CMS', 'Node.js', 'Redis', 'MongoDB'],
      url: 'https://traderhub.vn/',
    },
    {
      number: '06',
      title: 'Extrim',
      company: 'Gigantec Media',
      period: '2021',
      role: 'Backend Developer / DevOps',
      description:
        'A shoe-care platform for choosing care services, buying accessories, and checking shoe condition.',
      highlights: [
        'Developed Tiki order processing and synchronized orders, products, services and payment details with Airtable.',
        'Built an SMS OTP module with Redis-based code expiration and resend rate limiting.',
        'Extended content modules for articles, categories, hashtags and comments, and added a delivery address module.',
      ],
      tags: ['JavaScript', 'Strapi CMS', 'Node.js', 'Redis', 'MongoDB'],
      url: 'https://extrim.vn/',
    },
  ],
  education: {
    school: 'FPT Polytechnic College',
    subject: 'Information Technology',
    period: '2019 - 2021',
  },
} as const;

const vietnamese = {
  ...english,
  name: 'Trần Quang Trường',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  meta: {
    title: 'Trần Quang Trường | Lập trình viên Backend',
    description:
      'Trần Quang Trường, lập trình viên Backend tại TP. Hồ Chí Minh với 5 năm kinh nghiệm về Node.js, TypeScript, NestJS, PostgreSQL và AWS.',
    socialDescription:
      'Phát triển backend với Node.js, TypeScript, NestJS và AWS. Xây dựng API, cơ sở dữ liệu và tích hợp hệ thống từ yêu cầu đến triển khai thực tế.',
  },
  ui: {
    skipContent: 'Đến nội dung chính',
    navigation: 'Điều hướng chính',
    language: 'Ngôn ngữ',
    languageStatus: 'Trang web đang hiển thị bằng tiếng Việt.',
    toggleTheme: 'Đổi giao diện sáng tối',
    light: 'Sáng',
    dark: 'Tối',
    menu: 'Menu',
    close: 'Đóng',
    viewWork: 'Xem dự án',
    downloadCV: 'Tải CV (EN)',
    downloadFullCV: 'Tải CV đầy đủ (EN)',
    resumeLanguage: 'Tải CV bằng tiếng Anh',
    role: 'Lập trình viên Backend',
    basedIn: 'Làm việc tại',
    contribution: 'Đóng góp của tôi',
    projectWebsite: 'Website dự án',
    opensNewTab: 'mở trong tab mới',
    contactTitle: 'Cùng xây dựng hệ thống backend tiếp theo.',
    phone: 'Điện thoại',
    footer: 'Được xây dựng bằng sự tận tâm.',
  },
  sections: {
    about: '01 / Giới thiệu',
    skills: '02 / Kỹ năng',
    experience: '03 / Kinh nghiệm',
    projects: '04 / Dự án tiêu biểu',
    education: '05 / Học vấn',
    contact: '06 / Liên hệ',
  },
  projectsIntro:
    'Các dự án được thực hiện cùng đội ngũ tại công ty. Mỗi dự án mô tả vai trò và phần backend tôi trực tiếp đóng góp.',
  aboutTitle: 'Từ yêu cầu nghiệp vụ đến triển khai thực tế.',
  about:
    'Tôi là lập trình viên Backend với 5 năm kinh nghiệm, tập trung vào Node.js và các dịch vụ đám mây AWS. Tôi thiết kế RESTful API có khả năng mở rộng, tối ưu hiệu năng cơ sở dữ liệu và phụ trách công việc từ phân tích yêu cầu, thiết kế dữ liệu đến triển khai thực tế. Tôi thích nghi nhanh với đội ngũ mới và phối hợp cùng các nhóm frontend, nghiệp vụ để xây dựng những hệ thống đáng tin cậy.',
  hero: {
    eyebrow: 'Lập trình viên Backend / Node.js & TypeScript',
    title: 'Nền tảng vững chắc cho sản phẩm.',
    description:
      'Tôi xây dựng API, cơ sở dữ liệu và tích hợp hệ thống để sản phẩm vận hành ổn định. 5 năm kinh nghiệm backend trong quản lý phân phối, y tế, thương mại điện tử và tiền lương.',
    caption: '5 năm kinh nghiệm phát triển backend',
  },
  navigation: [
    { label: 'Giới thiệu', href: '#about' },
    { label: 'Kỹ năng', href: '#skills' },
    { label: 'Kinh nghiệm', href: '#experience' },
    { label: 'Dự án', href: '#projects' },
    { label: 'Học vấn', href: '#education' },
    { label: 'Liên hệ', href: '#contact' },
  ],
  skills: [
    {
      title: 'Backend & API',
      description: 'Node.js, NestJS, Express.js, RESTful API, GraphQL và Strapi CMS.',
    },
    {
      title: 'Dữ liệu & hàng đợi',
      description:
        'PostgreSQL, MongoDB, Redis, RabbitMQ, thiết kế cơ sở dữ liệu và tối ưu truy vấn.',
    },
    {
      title: 'Đám mây & DevOps',
      description: 'AWS, Docker, Git, GitHub, GitLab và triển khai hệ thống thực tế.',
    },
    {
      title: 'Ngôn ngữ lập trình',
      description: 'TypeScript, JavaScript và SQL cho dịch vụ backend và xử lý dữ liệu.',
    },
    {
      title: 'Tích hợp hệ thống',
      description:
        'Keycloak SSO, Salesforce, đồng bộ dữ liệu kho và dịch vụ thanh toán bên thứ ba.',
    },
    {
      title: 'Cách tôi làm việc',
      description:
        'Agile/Scrum, phối hợp liên nhóm, VS Code và đọc hiểu tài liệu kỹ thuật bằng tiếng Anh.',
    },
  ],
  experience: [
    {
      ...english.experience[0],
      role: 'Lập trình viên Backend Node.js',
      period: '04/2024 - 07/2026',
      location: 'TP. Hồ Chí Minh',
      description:
        'Phát triển và bảo trì hệ thống quản lý phân phối, bao gồm nhà phân phối, nhân viên kinh doanh và hoạt động bán hàng, đơn hàng. Phối hợp với nhóm frontend và các bộ phận khác để triển khai tính năng theo yêu cầu nghiệp vụ.',
    },
    {
      ...english.experience[1],
      role: 'Lập trình viên Backend Node.js',
      period: '01/2023 - 03/2024',
      location: 'TP. Hồ Chí Minh',
      description:
        'Xây dựng và bảo trì tính năng cho hệ thống quản lý thực phẩm chức năng và thiết bị y tế. Phối hợp cùng nhóm frontend để triển khai và tích hợp các yêu cầu nghiệp vụ mới.',
    },
    {
      ...english.experience[2],
      role: 'Lập trình viên Backend Node.js',
      period: '04/2021 - 09/2022',
      location: 'TP. Hồ Chí Minh',
      description:
        'Phát triển dịch vụ bằng Node.js và Strapi CMS, thiết kế cơ sở dữ liệu và API, đồng thời xây dựng hệ thống quản lý nhân viên và tiền lương cùng nhóm frontend.',
    },
  ],
  projects: [
    {
      ...english.projects[0],
      title: 'Hệ thống quản lý phân phối',
      period: '10/2024 - 05/2026',
      role: 'Lập trình viên Backend',
      description:
        'Quản lý nhà phân phối, nhân viên kinh doanh và đơn hàng cho cổng quản trị web và ứng dụng bán hàng trên điện thoại.',
      highlights: [
        'Thiết kế cơ sở dữ liệu và API quản lý nhân viên kinh doanh, từ phân tích yêu cầu đến triển khai thực tế.',
        'Tham gia kiến trúc dịch vụ triển khai độc lập, giao tiếp bất đồng bộ qua RabbitMQ và tích hợp đăng nhập một lần bằng Keycloak.',
        'Tối ưu truy vấn PostgreSQL và xây dựng API tích hợp hệ thống quản lý nhà cung cấp bên thứ ba.',
        'Xây dựng module quản lý tuyến bán hàng, check-in/check-out tại điểm bán và theo dõi lịch sử viếng thăm.',
        'Phát triển module đăng ký chương trình trưng bày, xử lý duyệt ảnh theo kỳ, điều kiện nhận thưởng và thông báo nhắc việc.',
        'Bổ sung luồng tạo hợp đồng từ đăng ký của điểm bán và chuyển nhà phân phối cho tuyến bán hàng qua import Excel.',
      ],
    },
    {
      ...english.projects[1],
      title: 'Hệ thống bảo trì VNVC',
      period: '05/2023 - 2024',
      role: 'Lập trình viên Backend',
      description:
        'Nền tảng nội bộ quản lý thiết bị, kế hoạch bảo trì, lịch hiệu chuẩn và kiểm tra tại các trung tâm tiêm chủng. Hệ thống được xây dựng theo kiến trúc modular monolith trên NestJS, với PostgreSQL và Redis.',
      highlights: [
        'Triển khai các luồng bảo trì và chi tiết bảo trì: CRUD, filter, sort, chuyển trạng thái, kế hoạch, ghi nhận thực hiện và gợi ý thiết bị.',
        'Phát triển quản lý vòng đời thiết bị cho bảo trì, hiệu chuẩn, kiểm tra và kiểm tra an toàn; đồng thời xử lý lịch sử và trạng thái thiết bị.',
        'Xây dựng chức năng xuất Excel bảo trì theo tháng và năm, điều chỉnh báo cáo hiệu chuẩn, bộ lọc báo cáo và lọc thiết bị theo trung tâm.',
        'Mở rộng nhắc việc hiệu chuẩn để phát hiện thiết bị chưa có kế hoạch tháng, gửi thông báo cho phụ trách chi nhánh, quản lý vùng và quản lý chung; bổ sung API quản trị bật/tắt lịch nhắc việc.',
        'Xây dựng module quản lý vùng và chi nhánh, liên kết người phụ trách; hỗ trợ tìm kiếm không dấu, phân trang, xóa mềm và kiểm tra ràng buộc nghiệp vụ.',
        'Triển khai khôi phục mật khẩu qua email template, đồng thời duy trì nội dung thông báo, tệp đính kèm thiết bị và API truy xuất tệp.',
      ],
    },
    {
      ...english.projects[2],
      role: 'Lập trình viên Backend',
      description:
        'Backend cho nền tảng nhà thuốc trực tuyến và cổng quản trị, bao gồm khách hàng, sản phẩm, nhà thuốc, đơn hàng, voucher, loyalty và nội dung. Hệ thống sử dụng NestJS/Fastify, Sequelize, Redis và Bull queue để tích hợp hệ thống ngoài.',
      highlights: [
        'Xây dựng các luồng nhà thuốc và trình dược viên: import, replace, update Excel có validation, file kết quả thành công/thất bại, export theo khu vực và API upload/tìm kiếm ảnh nhà thuốc.',
        'Phát triển luồng trạng thái và log đơn hàng, hủy đơn, gộp đơn; đồng bộ CRM và SAP bất đồng bộ qua Bull producer/consumer.',
        'Triển khai và bảo trì rule voucher như hạn sử dụng, giới hạn số lượng, dùng nhiều lần và cache expiry; đồng thời cache promotion và sản phẩm bán chạy.',
        'Mở rộng authentication cho customer/admin, validation user và nhà thuốc, landing-page API và xử lý lỗi trên môi trường thực tế.',
        'Bổ sung kết nối WebSocket có xác thực và thông báo thay đổi trạng thái đơn hàng cho khách hàng, cùng module lưu trữ thông báo.',
        'Tích hợp phân quyền CASL và triển khai chức năng sao chép vai trò trong quản trị.',
        'Xây dựng Bull worker gửi SMS voucher, bổ sung xử lý thử lại và log gửi tin, đồng thời mở rộng xử lý SMS khi cập nhật lượt sử dụng voucher.',
        'Duy trì tác vụ định kỳ tạo sitemap và bổ sung Redis cache cho danh sách sản phẩm khuyến mãi, bán chạy và vừa được mua.',
      ],
    },
    {
      ...english.projects[3],
      role: 'Lập trình viên Backend / DevOps',
      description:
        'Quản lý nhân viên kinh doanh và chi trả lương qua dịch vụ thanh toán bên thứ ba.',
      highlights: [
        'Xây dựng backend từ đầu đến khi phát hành, hỗ trợ quản lý nhân viên kinh doanh và xử lý thanh toán lương.',
        'Phát triển luồng chi trả lương thưởng qua Ngân Lượng và tích hợp dịch vụ thanh toán 9Pay.',
        'Xây dựng đồng bộ dữ liệu lương, thưởng và khoản phạt từ Airtable; gửi thông báo khi dữ liệu lương thưởng thay đổi.',
        'Tích hợp DocuSign để gửi tài liệu ký điện tử, xử lý access token và webhook.',
      ],
    },
    {
      ...english.projects[4],
      role: 'Lập trình viên Backend / DevOps',
      description:
        'Diễn đàn dành cho nhà giao dịch để cập nhật tin tức, đăng bài, trao đổi thông tin và nhắn tin.',
    },
    {
      ...english.projects[5],
      role: 'Lập trình viên Backend / DevOps',
      description:
        'Nền tảng chăm sóc giày, lựa chọn dịch vụ, mua phụ kiện và theo dõi tình trạng giày.',
      highlights: [
        'Phát triển luồng xử lý đơn hàng Tiki và đồng bộ đơn hàng, sản phẩm/dịch vụ cùng chi tiết thanh toán sang Airtable.',
        'Xây dựng module gửi OTP qua SMS, lưu mã có thời hạn và giới hạn tần suất gửi lại bằng Redis.',
        'Mở rộng module nội dung với bài viết, danh mục, hashtag và bình luận; bổ sung module địa chỉ giao hàng.',
      ],
    },
  ],
  education: {
    ...english.education,
    school: 'Cao đẳng FPT Polytechnic',
    subject: 'Công nghệ thông tin',
  },
} as const;

export const portfolios = { en: english, vi: vietnamese } as const;
export type Language = keyof typeof portfolios;
