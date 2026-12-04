export type Lang = 'vi' | 'en';

/** Number locale for each language (139,8K vs 139.8K). */
export const locale = (lang: Lang) => (lang === 'en' ? 'en-US' : 'vi-VN');

/** Site routes in each language. */
export const routes = {
  vi: { home: '/', projects: '/du-an', experience: '/gioi-thieu', contact: '/lien-he', about: '/#gioi-thieu' },
  en: { home: '/en/', projects: '/en/projects', experience: '/en/experience', contact: '/en/contact', about: '/en/#gioi-thieu' },
} as const;

export const projectPath = (lang: Lang, id: string) => `${routes[lang].projects}/${id}`;

/** The same page in the other language. */
export function otherLangPath(pathname: string): { lang: Lang; href: string } {
  const p = pathname.replace(/\/$/, '') || '/';
  if (p === '/en' ) return { lang: 'vi', href: '/' };
  if (p.startsWith('/en/projects')) return { lang: 'vi', href: p.replace('/en/projects', '/du-an') };
  if (p === '/en/experience') return { lang: 'vi', href: '/gioi-thieu' };
  if (p === '/en/contact') return { lang: 'vi', href: '/lien-he' };
  if (p.startsWith('/en')) return { lang: 'vi', href: '/' };
  if (p.startsWith('/du-an')) return { lang: 'en', href: p.replace('/du-an', '/en/projects') };
  if (p === '/gioi-thieu') return { lang: 'en', href: '/en/experience' };
  if (p === '/lien-he') return { lang: 'en', href: '/en/contact' };
  return { lang: 'en', href: '/en/' };
}

export const ui = {
  vi: {
    description: 'Phan Nguyễn Quốc Quyền, Marketing & AI Engineer ở TP. Hồ Chí Minh: quản trị fanpage, quay dựng video, xây website, CRM và công cụ AI.',
    ogLocale: 'vi_VN',
    skip: 'Bỏ qua, đến nội dung',
    navAbout: 'Giới thiệu',
    navProjects: 'Dự án',
    navExperience: 'Kinh nghiệm',
    navContact: 'Liên hệ',
    navLabel: 'Chính',
    menu: 'Menu',
    close: 'Đóng',
    toTop: 'Lên đầu trang',
    homeLabel: 'Trang chủ, Quốc Quyền',
    switchLabel: 'Switch to English',
    // footer
    footCta: 'Sẵn sàng cho cơ hội mới.',
    footContact: 'Liên hệ',
    footPages: 'Trang',
    footHome: 'Trang chủ',
    footNav: 'Chân trang',
    footNote: 'Ảnh chụp sản phẩm thuộc các dự án em tham gia tại SAN',
    // contact
    cTitle: 'Liên hệ với em',
    cLead: 'Anh/chị cần thêm thông tin hoặc muốn hẹn phỏng vấn, cứ để lại lời nhắn. Em sẽ phản hồi sớm nhất.',
    cName: 'Họ và tên',
    cReach: 'Email hoặc số điện thoại',
    cMsg: 'Lời nhắn',
    cPlaceholder: 'Ví dụ: Bên mình đang tuyển vị trí Marketing, muốn hẹn em phỏng vấn',
    cSend: 'Gửi lời nhắn',
    cSending: 'Đang gửi...',
    cMissing: 'Anh/chị điền giúp em đủ họ tên, cách liên hệ và lời nhắn nhé.',
    cOk: 'Đã gửi. Cảm ơn anh/chị, em sẽ phản hồi sớm!',
    cFail: 'Chưa gửi được. Anh/chị thử lại hoặc email trực tiếp cho em:',
    cPhone: 'Điện thoại',
    cWhere: 'Nơi ở',
    cCity: 'TP. Hồ Chí Minh',
    cSocial: 'Mạng xã hội',
    newTab: '(mở tab mới)',
    cSubject: 'Portfolio 2o.id.vn: lời nhắn từ',
  },
  en: {
    description: 'Phan Nguyen Quoc Quyen, Marketing & AI Engineer in Ho Chi Minh City: social media, video production, websites, CRM and AI tools.',
    ogLocale: 'en_US',
    skip: 'Skip to content',
    navAbout: 'About',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navContact: 'Contact',
    navLabel: 'Main',
    menu: 'Menu',
    close: 'Close',
    toTop: 'Back to top',
    homeLabel: 'Home, Quoc Quyen',
    switchLabel: 'Chuyển sang tiếng Việt',
    footCta: 'Open to new opportunities.',
    footContact: 'Contact',
    footPages: 'Pages',
    footHome: 'Home',
    footNav: 'Footer',
    footNote: 'Product screenshots come from projects I worked on at SAN',
    cTitle: 'Get in touch',
    cLead: 'Need more details or want to set up an interview? Leave me a message and I will reply as soon as I can.',
    cName: 'Full name',
    cReach: 'Email or phone number',
    cMsg: 'Message',
    cPlaceholder: 'E.g. We are hiring for a Marketing role and would like to schedule an interview',
    cSend: 'Send message',
    cSending: 'Sending...',
    cMissing: 'Please fill in your name, how to reach you and your message.',
    cOk: 'Sent. Thank you, I will get back to you soon!',
    cFail: 'Could not send. Please try again or email me directly:',
    cPhone: 'Phone',
    cWhere: 'Based in',
    cCity: 'Ho Chi Minh City, Vietnam',
    cSocial: 'Social media',
    newTab: '(opens in a new tab)',
    cSubject: 'Portfolio 2o.id.vn: message from',
  },
} as const;
