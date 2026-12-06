import { createClient } from "@supabase/supabase-js";

const imageUrls = {
  logo: new URL("./images/logo.jpeg", import.meta.url).href,
  skyline: new URL("./images/1.jpeg", import.meta.url).href,
  hero: new URL("./images/2.jpeg", import.meta.url).href,
  cleaner: new URL("./images/3.jpeg", import.meta.url).href,
  baking: new URL("./images/4.jpeg", import.meta.url).href,
  meeting: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.20 PM (1).jpeg", import.meta.url).href,
  classroom: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.21 PM (1).jpeg", import.meta.url).href,
  graphic: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.21 PM (2).jpeg", import.meta.url).href,
  hall: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.21 PM.jpeg", import.meta.url).href,
  tutor: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.23 PM.jpeg", import.meta.url).href,
  sewing: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.23 PM (1).jpeg", import.meta.url).href,
  cake: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.23 PM (2).jpeg", import.meta.url).href,
  room: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.24 PM (1).jpeg", import.meta.url).href,
  dress: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.24 PM (2).jpeg", import.meta.url).href,
  eventRoom: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.24 PM.jpeg", import.meta.url).href,
  design: new URL("./images/WhatsApp Image 2026-11-11 at 4.37.25 PM.jpeg", import.meta.url).href
};

const translations = {
  en: {
    home: "Home", skills: "Skills", spaces: "Spaces", bookings: "My Bookings", bookingsShort: "Bookings",
    messages: "Messages", notifications: "Notifications", communityChat: "Community Chat",
    workChats: "Work Chats", discussions: "Community Discussions", createGroup: "Create Group",
    profile: "Profile", listService: "List Your Service\nor Space", login: "Log In", signup: "Sign Up",
    searchPlaceholder: "Search for skills, services or spaces...", preview: "Preview mode · secure actions disabled",
    connected: "Supabase configured", heroLine1: "One Platform.", heroLine2: "Two Opportunities.",
    heroDescription: "Discover talented people and affordable spaces in Malaysia. Support skills, share opportunities, and grow together.",
    heroTogether: "Together,\nwe create\nopportunities", explore: "Explore Now", browseSkills: "Browse Skills",
    browseSpaces: "Browse Spaces", skillsDescription: "Offer and find services\nfrom our community.",
    spacesDescription: "Rent and book suitable\nspaces for your needs.", baking: "Baking", tailoring: "Tailoring",
    design: "Design", cleaner: "Cleaner", hall: "Hall", room: "Room", trustSafe: "Safe & Trusted\nCommunity",
    trustVerified: "Verified Profiles\n& Reviews", trustSupport: "Support for\nRefugees & Locals",
    trustTogether: "Build a Stronger\nMalaysia Together", popularServices: "Popular Services",
    popularSpaces: "Popular Spaces", viewAll: "View all", findServices: "Find Services", bookPlaces: "Book Places",
    popularNearYou: "Popular Near You", phoneSubtitle: "Skills · Spaces · Opportunities", previewNotice: "Sample listings are shown for preview. Sign-in, messaging and bookings stay disabled until a Supabase project is configured.",
    servicesSubtitle: "Find a trusted local skill, compare details, and request a time that works for you.",
    spacesSubtitle: "Explore bookable rooms and venues with capacity and availability details.",
    all: "All", categoryBaking: "Baking", categoryDesign: "Design", categoryLearning: "Learning",
    categoryHome: "Home services", categoryClothing: "Clothing", categoryHall: "Hall", categoryClassroom: "Classroom", categoryMeeting: "Meeting room", noResults: "No listings match your search.",
    serviceDetails: "Service Details", spaceDetails: "Space Details", provider: "Provider",
    available: "Availability", bookNow: "Book Now", chatSeller: "Chat with Seller", reviews: "Reviews",
    feedback: "Feedback from users", noReviews: "No reviews yet.", reviewSummary: "Ratings are sample preview data; written reviews are not available yet.", liveAvailability: "check by time", availability: "Available Mon – Sun", location: "Kuala Lumpur, Malaysia",
    capacity: "Guest capacity", booked: "Booked", remaining: "Places remaining", perBooking: "per booking",
    perHour: "per hour", perDay: "per day", perPerson: "per person", previewOnly: "Preview only",
    requestBooking: "Request a booking", startDate: "Start date and time", endDate: "End date and time",
    guestCount: "Number of guests", slotCount: "Number of appointment slots", sendRequest: "Send booking request", availabilityChecking: "Checking availability…",
    signInRequired: "Sign in to continue", backendRequired: "Connect Supabase to enable secure accounts, bookings, and live chat.",
    bookingRequest: "Request a booking", upcoming: "Upcoming", completed: "Completed", cancelled: "Cancelled",
    pending: "Pending", confirmed: "Confirmed", accept: "Accept", decline: "Decline", cancelBooking: "Cancel booking",
    details: "View Details", demoBookings: "Sample bookings are shown for preview. Real bookings require Supabase configuration.",
    messagesTitle: "Messages", messagesSubtitle: "Private conversations are visible only to their members.",
    secureChat: "Secure chat requires Supabase configuration and an authenticated account.",
    writeMessage: "Type a message…", send: "Send", newChat: "New chat", createCommunity: "Create community group",
    groupName: "Group name", members: "Invite members", noMembers: "No other members found.",
    profileSubtitle: "Manage your member details and listings.", editProfile: "Save Profile",
    memberSince: "Member since", servicesCount: "Services", spacesCount: "Spaces", followers: "Followers",
    myServices: "My Services", mySpaces: "My Spaces", saved: "Saved", settings: "Settings",
    notificationsTitle: "Notifications", notificationsSubtitle: "Booking requests and updates for your account.",
    markRead: "Mark as read", noNotifications: "You’re all caught up.",
    listingTitle: "List Your Service or Space", listingSubtitle: "Share your skills or space with the community.",
    offerService: "Offer a Service", listSpace: "List a Space", listingName: "Listing name",
    category: "Category", description: "Description", price: "Price (RM)", priceUnit: "Price unit",
    image: "Photo", capacityField: "Capacity per time slot / maximum guests", publishListing: "Publish Listing",
    authWelcome: "Welcome back", authCreate: "Create your Rizq account", authDescription: "Skills, spaces and new opportunities start here.",
    displayName: "Display name", email: "Email address", password: "Password", continue: "Continue",
    switchSignup: "New to Rizq? Create an account", switchLogin: "Already a member? Log in",
    authNotConfigured: "Sign-in is unavailable because Supabase is not configured. No password was sent or saved.",
    bookingNotConfigured: "Booking is disabled until Supabase is configured; no booking was created.",
    chatNotConfigured: "Chat is disabled until Supabase is configured; no message was sent.",
    loadingError: "Unable to load this page. Check the Supabase setup and try again.",
    bookingSuccess: "Booking request sent. The listing owner will respond.",
    listingSuccess: "Your listing has been published.", profileSuccess: "Profile saved.",
    groupSuccess: "Group created. Only invited members can access its messages.",
    messageError: "Message could not be sent.", dateRequired: "Choose a start and end time.",
    capacityStatus: "{booked} of {capacity} guests booked · {remaining} remaining",
    serviceCapacityStatus: "{booked} of {capacity} appointment slots booked · {remaining} remaining",
    signOut: "Sign Out", back: "Back", applyFilters: "Search",
    confirmEmail: "Account created. Check your email to confirm before signing in."
  },
  so: {
    home: "Bogga hore", skills: "Xirfadaha", spaces: "Goobaha", bookings: "Boos-qabsiyadayda", bookingsShort: "Boos-qabsi",
    messages: "Farriimaha", notifications: "Ogeysiisyada", communityChat: "Sheekada Bulshada",
    workChats: "Sheekooyinka Shaqo", discussions: "Doodaha Bulshada", createGroup: "Abuur Koox",
    profile: "Xogta", listService: "Liis garee adeeggaaga\nama goobtaada", login: "Gal", signup: "Is diiwaangeli",
    searchPlaceholder: "Raadi xirfado, adeegyo ama goobo...", preview: "Muuqaal tijaabo · adeegyada ammaan ah ma shaqeeyaan",
    connected: "Supabase waa la habeeyey", heroLine1: "Hal Madal.", heroLine2: "Laba Fursadood.",
    heroDescription: "Ka hel dad xirfad leh iyo goobo qiimo jaban gudaha Malaysia. Taageer xirfadaha, wadaag fursadaha, isla kobcana.",
    heroTogether: "Wadajir,\nwaxaan abuurnaa\nfursado", explore: "Hadda Sahami", browseSkills: "Baadh Xirfadaha",
    browseSpaces: "Baadh Goobaha", skillsDescription: "Bixi oo hel adeegyo\nbulshadeenna.",
    spacesDescription: "Kiro oo qabso goobo\nku habboon baahidaada.", baking: "Dubis", tailoring: "Tolid",
    design: "Naqshad", cleaner: "Nadiifiye", hall: "Hool", room: "Qol", trustSafe: "Bulsho Ammaan ah\noo La Aamini karo",
    trustVerified: "Xog La Xaqiijiyey\n& Faallooyin", trustSupport: "Taageer Qaxootiga\n& Dadka Deegaanka",
    trustTogether: "Malaysia Wadajir\nha u Kobocdo", popularServices: "Adeegyada Caanka ah",
    popularSpaces: "Goobaha Caanka ah", viewAll: "Eeg dhammaan", findServices: "Hel Adeegyo", bookPlaces: "Qabso Goobo",
    popularNearYou: "Kuwa Kugu Dhow", phoneSubtitle: "Xirfado · Goobo · Fursado", previewNotice: "Liisas tusaale ah ayaa muuqda. Gelitaanka, farriimaha iyo boos-qabsigu ma shaqaynayaan ilaa Supabase la habeeyo.",
    servicesSubtitle: "Raadi xirfadle deegaanka ah, isbarbar dhig faahfaahinta, dooro wakhtiga kugu habboon.",
    spacesSubtitle: "Baadh qolal iyo goobo la qabsan karo, kuna eeg tirada dadka iyo helitaanka.",
    all: "Dhammaan", categoryBaking: "Dubis", categoryDesign: "Naqshad", categoryLearning: "Waxbarasho",
    categoryHome: "Adeegyada guriga", categoryClothing: "Dharka", categoryHall: "Hool", categoryClassroom: "Fasalka", categoryMeeting: "Qolka shirarka", noResults: "Liisas ku habboon raadinta lama helin.",
    serviceDetails: "Faahfaahinta Adeegga", spaceDetails: "Faahfaahinta Goobta", provider: "Bixiyaha",
    available: "Helitaanka", bookNow: "Hadda Qabso", chatSeller: "La sheekayso iibiyaha", reviews: "Faallooyin",
    feedback: "Faallooyinka isticmaalayaasha", noReviews: "Weli faallooyin ma jiraan.", reviewSummary: "Qiimayntu waa tusaale; faallooyin qoraal ah weli ma jiraan.", liveAvailability: "hubi wakhtiga", availability: "La heli karo Isniin – Axad", location: "Kuala Lumpur, Malaysia",
    capacity: "Tirada martida", booked: "La qabsaday", remaining: "Boosaska harsan", perBooking: "boos kasta",
    perHour: "saacaddii", perDay: "maalintii", perPerson: "qofkiiba", previewOnly: "Muuqaal tijaabo ah",
    requestBooking: "Codso boos-qabsi", startDate: "Waqtiga bilowga", endDate: "Waqtiga dhammaadka",
    guestCount: "Tirada martida", slotCount: "Tirada ballamaha", sendRequest: "Dir codsiga", availabilityChecking: "Helitaanka waa la hubinayaa…",
    signInRequired: "Gal si aad u sii waddo", backendRequired: "Ku xidh Supabase si akoonno, boos-qabsi iyo sheeko ammaan ah loo hawlgeliyo.",
    upcoming: "Soo socda", completed: "Dhammaystiran", cancelled: "La joojiyey", pending: "Sugaya", confirmed: "La xaqiijiyey",
    accept: "Aqbal", decline: "Diid", cancelBooking: "Jooji boos-qabsiga", details: "Faahfaahin",
    demoBookings: "Boos-qabsiyo tusaale ah ayaa muuqda. Kuwa dhabta ahi waxay u baahan yihiin Supabase.",
    messagesTitle: "Farriimaha", messagesSubtitle: "Sheekooyinka gaarka ah waxaa arki kara xubnahooda oo keliya.",
    secureChat: "Sheekada ammaan ahi waxay u baahan tahay Supabase iyo akoon la xaqiijiyey.",
    writeMessage: "Qor farriin…", send: "Dir", newChat: "Sheeko cusub", createCommunity: "Abuur koox bulsho",
    groupName: "Magaca kooxda", members: "Ku dar xubno", noMembers: "Xubno kale lama helin.",
    profileSubtitle: "Maamul xogtaada iyo liisaska adeegyada.", editProfile: "Kaydi xogta",
    memberSince: "Xubin tan iyo", servicesCount: "Adeegyo", spacesCount: "Goobo", followers: "Raacayaal",
    myServices: "Adeegyadayda", mySpaces: "Goobahayga", saved: "La kaydiyey", settings: "Dejinta",
    notificationsTitle: "Ogeysiisyada", notificationsSubtitle: "Codsiyada boos-qabsiga iyo isbeddellada akoonkaaga.",
    markRead: "U calaamadee la akhriyey", noNotifications: "Wax cusub ma jiraan.",
    listingTitle: "Liis garee Adeeg ama Goob", listingSubtitle: "La wadaag xirfaddaada ama goobtaada bulshada.",
    offerService: "Bixi Adeeg", listSpace: "Liis garee Goob", listingName: "Magaca liiska",
    category: "Qaybta", description: "Sharaxaad", price: "Qiimaha (RM)", priceUnit: "Halbeegga qiimaha",
    image: "Sawir", capacityField: "Awoodda wakhtiga / tirada martida", publishListing: "Daabac Liiska",
    authWelcome: "Soo dhowow", authCreate: "Samee akoonkaaga Rizq", authDescription: "Xirfado, goobo iyo fursado cusub ayaa halkan ka bilaabma.",
    displayName: "Magaca muuqda", email: "Cinwaanka iimaylka", password: "Furaha sirta", continue: "Sii wad",
    switchSignup: "Ku cusub Rizq? Samee akoon", switchLogin: "Xubin ma tahay? Gal",
    authNotConfigured: "Gelitaanku ma shaqaynayo sababtoo ah Supabase lama habayn. Furahaaga sirta ah lama dirin lamana kaydin.",
    bookingNotConfigured: "Boos-qabsigu ma shaqaynayo ilaa Supabase la habeeyo; wax boos ah lama qabsan.",
    chatNotConfigured: "Sheekadu ma shaqaynayso ilaa Supabase la habeeyo; wax farriin ah lama dirin.",
    loadingError: "Boggan lama soo dejin karo. Hubi dejinta Supabase oo mar kale isku day.",
    bookingSuccess: "Codsiga boos-qabsiga waa la diray. Milkiiluhu wuu ka jawaabi doonaa.",
    listingSuccess: "Liiskaaga waa la daabacay.", profileSuccess: "Xogta waa la kaydiyey.",
    groupSuccess: "Kooxda waa la sameeyey. Xubnaha la casuumay oo keliya ayaa arki kara farriimaheeda.",
    messageError: "Farriinta lama diri karin.", dateRequired: "Dooro wakhtiga bilowga iyo dhammaadka.",
    capacityStatus: "{booked} ka mid ah {capacity} marti ayaa qabsatay · {remaining} ayaa bannaan",
    serviceCapacityStatus: "{booked} ka mid ah {capacity} ballan ayaa la qabsaday · {remaining} ayaa bannaan",
    signOut: "Ka bax", back: "Dib u noqo", applyFilters: "Raadi",
    confirmEmail: "Akoonka waa la sameeyey. Hubi iimaylkaaga si aad u xaqiijiso ka hor gelitaanka."
  },
  ms: {
    home: "Laman Utama", skills: "Kemahiran", spaces: "Ruang", bookings: "Tempahan Saya", bookingsShort: "Tempahan",
    messages: "Mesej", notifications: "Pemberitahuan", communityChat: "Sembang Komuniti",
    workChats: "Sembang Kerja", discussions: "Perbincangan Komuniti", createGroup: "Cipta Kumpulan",
    profile: "Profil", listService: "Senaraikan Perkhidmatan\natau Ruang Anda", login: "Log Masuk", signup: "Daftar",
    searchPlaceholder: "Cari kemahiran, perkhidmatan atau ruang...", preview: "Pratonton · tindakan selamat dilumpuhkan",
    connected: "Supabase dikonfigurasi", heroLine1: "Satu Platform.", heroLine2: "Dua Peluang.",
    heroDescription: "Temui bakat dan ruang mampu milik di Malaysia. Sokong kemahiran, kongsi peluang dan maju bersama.",
    heroTogether: "Bersama,\nkita cipta\npeluang", explore: "Terokai Sekarang", browseSkills: "Lihat Kemahiran",
    browseSpaces: "Lihat Ruang", skillsDescription: "Tawarkan dan cari perkhidmatan\ndaripada komuniti kami.",
    spacesDescription: "Sewa dan tempah ruang\nyang sesuai untuk anda.", baking: "Baking", tailoring: "Jahitan",
    design: "Reka Bentuk", cleaner: "Pembersihan", hall: "Dewan", room: "Bilik",
    trustSafe: "Komuniti Selamat\n& Dipercayai", trustVerified: "Profil Disahkan\n& Ulasan",
    trustSupport: "Menyokong Pelarian\n& Penduduk Tempatan", trustTogether: "Bersama Membina\nMalaysia Lebih Kukuh",
    popularServices: "Perkhidmatan Popular", popularSpaces: "Ruang Popular", viewAll: "Lihat semua",
    findServices: "Cari Perkhidmatan", bookPlaces: "Tempah Ruang", popularNearYou: "Popular Berdekatan", phoneSubtitle: "Kemahiran · Ruang · Peluang",
    previewNotice: "Penyenaraian contoh dipaparkan. Log masuk, mesej dan tempahan dinyahaktifkan sehingga Supabase dikonfigurasi.",
    servicesSubtitle: "Cari kemahiran tempatan yang dipercayai, bandingkan butiran dan pilih masa yang sesuai.",
    spacesSubtitle: "Terokai bilik dan tempat dengan kapasiti serta ketersediaan.",
    all: "Semua", categoryBaking: "Baking", categoryDesign: "Reka Bentuk", categoryLearning: "Pembelajaran",
    categoryHome: "Khidmat Rumah", categoryClothing: "Pakaian", categoryHall: "Dewan", categoryClassroom: "Bilik Darjah", categoryMeeting: "Bilik Mesyuarat", noResults: "Tiada penyenaraian yang sepadan.",
    serviceDetails: "Butiran Perkhidmatan", spaceDetails: "Butiran Ruang", provider: "Penyedia",
    available: "Ketersediaan", bookNow: "Tempah Sekarang", chatSeller: "Sembang dengan Penjual", reviews: "Ulasan",
    feedback: "Maklum balas pengguna", noReviews: "Belum ada ulasan.", reviewSummary: "Penilaian ialah data pratonton; ulasan bertulis belum tersedia.", liveAvailability: "semak mengikut masa", availability: "Tersedia Isnin – Ahad", location: "Kuala Lumpur, Malaysia",
    capacity: "Kapasiti tetamu", booked: "Ditempah", remaining: "Tempat tersedia", perBooking: "setiap tempahan",
    perHour: "sejam", perDay: "sehari", perPerson: "seorang", previewOnly: "Pratonton sahaja",
    requestBooking: "Mohon tempahan", startDate: "Masa mula", endDate: "Masa tamat",
    guestCount: "Bilangan tetamu", slotCount: "Bilangan slot janji temu", sendRequest: "Hantar permohonan", availabilityChecking: "Memeriksa ketersediaan…",
    signInRequired: "Log masuk untuk meneruskan", backendRequired: "Sambungkan Supabase untuk akaun, tempahan dan sembang selamat.",
    upcoming: "Akan datang", completed: "Selesai", cancelled: "Dibatalkan", pending: "Menunggu", confirmed: "Disahkan",
    accept: "Terima", decline: "Tolak", cancelBooking: "Batalkan tempahan", details: "Lihat Butiran",
    demoBookings: "Tempahan contoh dipaparkan. Tempahan sebenar memerlukan konfigurasi Supabase.",
    messagesTitle: "Mesej", messagesSubtitle: "Perbualan peribadi hanya dapat dilihat oleh ahlinya.",
    secureChat: "Sembang selamat memerlukan Supabase dan akaun yang disahkan.",
    writeMessage: "Tulis mesej…", send: "Hantar", newChat: "Sembang baharu", createCommunity: "Cipta kumpulan komuniti",
    groupName: "Nama kumpulan", members: "Jemput ahli", noMembers: "Tiada ahli lain ditemui.",
    profileSubtitle: "Urus butiran ahli dan penyenaraian anda.", editProfile: "Simpan Profil",
    memberSince: "Ahli sejak", servicesCount: "Perkhidmatan", spacesCount: "Ruang", followers: "Pengikut",
    myServices: "Perkhidmatan Saya", mySpaces: "Ruang Saya", saved: "Disimpan", settings: "Tetapan",
    notificationsTitle: "Pemberitahuan", notificationsSubtitle: "Permintaan tempahan dan kemas kini akaun anda.",
    markRead: "Tandakan telah dibaca", noNotifications: "Anda sudah mengikuti semua perkembangan.",
    listingTitle: "Senaraikan Perkhidmatan atau Ruang", listingSubtitle: "Kongsi kemahiran atau ruang anda dengan komuniti.",
    offerService: "Tawarkan Perkhidmatan", listSpace: "Senaraikan Ruang", listingName: "Nama penyenaraian",
    category: "Kategori", description: "Penerangan", price: "Harga (RM)", priceUnit: "Unit harga",
    image: "Foto", capacityField: "Kapasiti setiap slot / jumlah tetamu", publishListing: "Terbitkan Penyenaraian",
    authWelcome: "Selamat kembali", authCreate: "Cipta akaun Rizq anda", authDescription: "Kemahiran, ruang dan peluang baharu bermula di sini.",
    displayName: "Nama paparan", email: "Alamat e-mel", password: "Kata laluan", continue: "Teruskan",
    switchSignup: "Baharu di Rizq? Cipta akaun", switchLogin: "Sudah menjadi ahli? Log masuk",
    authNotConfigured: "Log masuk tidak tersedia kerana Supabase belum dikonfigurasi. Kata laluan anda tidak dihantar atau disimpan.",
    bookingNotConfigured: "Tempahan dilumpuhkan sehingga Supabase dikonfigurasi; tiada tempahan dibuat.",
    chatNotConfigured: "Sembang dilumpuhkan sehingga Supabase dikonfigurasi; tiada mesej dihantar.",
    loadingError: "Halaman tidak dapat dimuatkan. Semak tetapan Supabase dan cuba lagi.",
    bookingSuccess: "Permintaan tempahan dihantar. Pemilik penyenaraian akan membalas.",
    listingSuccess: "Penyenaraian anda telah diterbitkan.", profileSuccess: "Profil disimpan.",
    groupSuccess: "Kumpulan dicipta. Hanya ahli jemputan boleh mengakses mesej.",
    messageError: "Mesej tidak dapat dihantar.", dateRequired: "Pilih masa mula dan tamat.",
    capacityStatus: "{booked} daripada {capacity} tetamu ditempah · {remaining} tempat tinggal",
    serviceCapacityStatus: "{booked} daripada {capacity} slot ditempah · {remaining} slot tinggal",
    signOut: "Log Keluar", back: "Kembali", applyFilters: "Cari",
    confirmEmail: "Akaun dibuat. Semak e-mel anda untuk pengesahan sebelum log masuk."
  },
  ar: {
    home: "الرئيسية", skills: "المهارات", spaces: "المساحات", bookings: "حجوزاتي", bookingsShort: "الحجوزات",
    messages: "الرسائل", notifications: "الإشعارات", communityChat: "دردشة المجتمع",
    workChats: "محادثات العمل", discussions: "نقاشات المجتمع", createGroup: "إنشاء مجموعة",
    profile: "الملف الشخصي", listService: "أضف خدمتك\nأو مساحتك", login: "تسجيل الدخول", signup: "إنشاء حساب",
    searchPlaceholder: "ابحث عن مهارات أو خدمات أو مساحات...", preview: "معاينة · الإجراءات الآمنة متوقفة",
    connected: "تم إعداد Supabase", heroLine1: "منصة واحدة.", heroLine2: "فرصتان.",
    heroDescription: "اكتشف المواهب والمساحات المناسبة في ماليزيا. ادعم المهارات وشارك الفرص وانمُ معًا.",
    heroTogether: "معًا،\nنصنع\nالفرص", explore: "استكشف الآن", browseSkills: "تصفح المهارات",
    browseSpaces: "تصفح المساحات", skillsDescription: "قدّم الخدمات واعثر عليها\nمن مجتمعنا.",
    spacesDescription: "استأجر واحجز المساحات\nالمناسبة لاحتياجاتك.", baking: "الخبز", tailoring: "الخياطة",
    design: "التصميم", cleaner: "التنظيف", hall: "قاعة", room: "غرفة",
    trustSafe: "مجتمع آمن\nوجدير بالثقة", trustVerified: "ملفات موثقة\nوتقييمات",
    trustSupport: "ندعم اللاجئين\nوالسكان المحليين", trustTogether: "معًا نبني\nماليزيا أقوى",
    popularServices: "الخدمات الشائعة", popularSpaces: "المساحات الشائعة", viewAll: "عرض الكل",
    findServices: "ابحث عن خدمات", bookPlaces: "احجز مساحات", popularNearYou: "شائع بالقرب منك", phoneSubtitle: "مهارات · مساحات · فرص",
    previewNotice: "تُعرض قوائم تجريبية. يظل تسجيل الدخول والرسائل والحجوزات متوقفة حتى إعداد Supabase.",
    servicesSubtitle: "اعثر على مهارات محلية موثوقة، وقارن التفاصيل واختر الوقت المناسب لك.",
    spacesSubtitle: "استكشف الغرف والأماكن القابلة للحجز مع تفاصيل السعة والتوفر.",
    all: "الكل", categoryBaking: "الخبز", categoryDesign: "التصميم", categoryLearning: "التعليم",
    categoryHome: "خدمات منزلية", categoryClothing: "الملابس", categoryHall: "قاعة", categoryClassroom: "قاعة دراسية", categoryMeeting: "غرفة اجتماعات", noResults: "لا توجد قوائم مطابقة لبحثك.",
    serviceDetails: "تفاصيل الخدمة", spaceDetails: "تفاصيل المساحة", provider: "مقدم الخدمة",
    available: "التوفر", bookNow: "احجز الآن", chatSeller: "تحدث مع مقدم الخدمة", reviews: "التقييمات",
    feedback: "آراء المستخدمين", noReviews: "لا توجد تقييمات بعد.", reviewSummary: "التقييمات بيانات تجريبية؛ لا تتوفر مراجعات مكتوبة بعد.", liveAvailability: "تحقق حسب الوقت", availability: "متاح من الاثنين إلى الأحد", location: "كوالالمبور، ماليزيا",
    capacity: "سعة الضيوف", booked: "تم الحجز", remaining: "الأماكن المتبقية", perBooking: "للحجز",
    perHour: "للساعة", perDay: "لليوم", perPerson: "للشخص", previewOnly: "معاينة فقط",
    requestBooking: "طلب حجز", startDate: "وقت البدء", endDate: "وقت الانتهاء",
    guestCount: "عدد الضيوف", slotCount: "عدد المواعيد", sendRequest: "إرسال طلب الحجز", availabilityChecking: "جارٍ التحقق من التوفر…",
    signInRequired: "سجل الدخول للمتابعة", backendRequired: "اربط Supabase لتفعيل الحسابات والحجوزات والدردشة الآمنة.",
    upcoming: "القادمة", completed: "المكتملة", cancelled: "الملغاة", pending: "قيد الانتظار", confirmed: "مؤكد",
    accept: "قبول", decline: "رفض", cancelBooking: "إلغاء الحجز", details: "عرض التفاصيل",
    demoBookings: "تُعرض حجوزات تجريبية. تتطلب الحجوزات الحقيقية إعداد Supabase.",
    messagesTitle: "الرسائل", messagesSubtitle: "لا يمكن رؤية المحادثات الخاصة إلا لأعضائها.",
    secureChat: "تتطلب الدردشة الآمنة إعداد Supabase وحسابًا موثقًا.",
    writeMessage: "اكتب رسالة…", send: "إرسال", newChat: "محادثة جديدة", createCommunity: "إنشاء مجموعة مجتمعية",
    groupName: "اسم المجموعة", members: "دعوة الأعضاء", noMembers: "لم يتم العثور على أعضاء آخرين.",
    profileSubtitle: "أدر بيانات عضويتك وقوائمك.", editProfile: "حفظ الملف",
    memberSince: "عضو منذ", servicesCount: "الخدمات", spacesCount: "المساحات", followers: "المتابعون",
    myServices: "خدماتي", mySpaces: "مساحاتي", saved: "المحفوظات", settings: "الإعدادات",
    notificationsTitle: "الإشعارات", notificationsSubtitle: "طلبات الحجز والتحديثات الخاصة بحسابك.",
    markRead: "تحديد كمقروء", noNotifications: "لا توجد إشعارات جديدة.",
    listingTitle: "أضف خدمتك أو مساحتك", listingSubtitle: "شارك مهاراتك أو مساحتك مع المجتمع.",
    offerService: "اعرض خدمة", listSpace: "أضف مساحة", listingName: "اسم القائمة",
    category: "الفئة", description: "الوصف", price: "السعر (RM)", priceUnit: "وحدة السعر",
    image: "الصورة", capacityField: "السعة لكل موعد / عدد الضيوف", publishListing: "نشر القائمة",
    authWelcome: "مرحبًا بعودتك", authCreate: "أنشئ حساب رزق", authDescription: "تبدأ المهارات والمساحات والفرص الجديدة هنا.",
    displayName: "الاسم الظاهر", email: "البريد الإلكتروني", password: "كلمة المرور", continue: "متابعة",
    switchSignup: "جديد في رزق؟ أنشئ حسابًا", switchLogin: "لديك حساب؟ سجل الدخول",
    authNotConfigured: "تسجيل الدخول غير متاح لأن Supabase غير مُعد. لم يتم إرسال كلمة مرورك أو حفظها.",
    bookingNotConfigured: "الحجز متوقف حتى إعداد Supabase؛ لم يتم إنشاء أي حجز.",
    chatNotConfigured: "الدردشة متوقفة حتى إعداد Supabase؛ لم يتم إرسال أي رسالة.",
    loadingError: "تعذر تحميل الصفحة. تحقق من إعداد Supabase وحاول مجددًا.",
    bookingSuccess: "تم إرسال طلب الحجز. سيرد مالك القائمة.",
    listingSuccess: "تم نشر قائمتك.", profileSuccess: "تم حفظ الملف الشخصي.",
    groupSuccess: "تم إنشاء المجموعة. يمكن للأعضاء المدعوين فقط الوصول إلى الرسائل.",
    messageError: "تعذر إرسال الرسالة.", dateRequired: "اختر وقت البدء والانتهاء.",
    capacityStatus: "تم حجز {booked} من {capacity} ضيفًا · المتبقي {remaining}",
    serviceCapacityStatus: "تم حجز {booked} من {capacity} موعدًا · المتبقي {remaining}",
    signOut: "تسجيل الخروج", back: "رجوع", applyFilters: "بحث",
    confirmEmail: "تم إنشاء الحساب. تحقق من بريدك الإلكتروني للتأكيد قبل تسجيل الدخول."
  }
};

const serviceSamples = [
  { id: "cake-baking", kind: "service", title: "Cake Baking", category: "Baking", price: 80, price_unit: "per order", image_key: "cake", rating: 4.8, review_count: 124, provider_name: "Aisha Rahman", location: "Kuala Lumpur", capacity: 1, description: "Handmade cakes for birthdays, celebrations and special family gatherings.", availability: "Mon – Sun" },
  { id: "english-tutoring", kind: "service", title: "English Tutoring", category: "Learning", price: 50, price_unit: "per hour", image_key: "tutor", rating: 4.9, review_count: 86, provider_name: "Fatima Ali", location: "Kuala Lumpur", capacity: 1, description: "Friendly one-to-one English lessons for learners of all levels.", availability: "Weekdays" },
  { id: "tailoring", kind: "service", title: "Tailoring", category: "Clothing", price: 70, price_unit: "per item", image_key: "dress", rating: 4.7, review_count: 52, provider_name: "Nur Huda", location: "Kuala Lumpur", capacity: 1, description: "Alterations and made-to-measure clothing with careful finishing.", availability: "Mon – Sat" },
  { id: "graphic-design", kind: "service", title: "Graphic Design", category: "Design", price: 100, price_unit: "per project", image_key: "graphic", rating: 4.9, review_count: 61, provider_name: "Idil Mohamed", location: "Kuala Lumpur", capacity: 1, description: "Branding, digital artwork and design support for small businesses.", availability: "Mon – Fri" },
  { id: "home-cleaning", kind: "service", title: "Home Cleaning", category: "Home services", price: 60, price_unit: "per hour", image_key: "cleaner", rating: 4.8, review_count: 38, provider_name: "Maryam Yusuf", location: "Kuala Lumpur", capacity: 1, description: "Reliable home cleaning with flexible appointment times.", availability: "Mon – Sat" },
  { id: "sewing-lessons", kind: "service", title: "Sewing Lessons", category: "Learning", price: 45, price_unit: "per hour", image_key: "sewing", rating: 4.9, review_count: 29, provider_name: "Nur Huda", location: "Kuala Lumpur", capacity: 2, description: "Learn basic sewing, repairs and how to use a sewing machine.", availability: "Weekends" },
  { id: "custom-baking", kind: "service", title: "Custom Baking", category: "Baking", price: 55, price_unit: "per order", image_key: "baking", rating: 4.8, review_count: 43, provider_name: "Aisha Rahman", location: "Kuala Lumpur", capacity: 1, description: "Freshly baked treats made to order for your next event.", availability: "Mon – Sun" },
  { id: "design-consult", kind: "service", title: "Design Consultation", category: "Design", price: 80, price_unit: "per hour", image_key: "design", rating: 4.7, review_count: 24, provider_name: "Idil Mohamed", location: "Kuala Lumpur", capacity: 1, description: "Practical advice on digital design, layouts and creative tools.", availability: "Mon – Fri" }
];

const spaceSamples = [
  { id: "event-hall", kind: "space", title: "Event Hall", category: "Hall", price: 200, price_unit: "per day", image_key: "hall", rating: 4.7, review_count: 89, provider_name: "KL Malaysia", location: "Kuala Lumpur", capacity: 100, sample_booked: 24, description: "A bright event hall for workshops, celebrations and community gatherings.", availability: "Mon – Sun" },
  { id: "classroom", kind: "space", title: "Classroom", category: "Classroom", price: 50, price_unit: "per hour", image_key: "classroom", rating: 4.8, review_count: 42, provider_name: "Rizq Spaces", location: "Kuala Lumpur", capacity: 40, sample_booked: 12, description: "A comfortable, equipped room for classes and small group training.", availability: "Mon – Sat" },
  { id: "meeting-room", kind: "space", title: "Meeting Room", category: "Meeting", price: 50, price_unit: "per hour", image_key: "meeting", rating: 4.8, review_count: 37, provider_name: "Rizq Spaces", location: "Kuala Lumpur", capacity: 8, sample_booked: 3, description: "A quiet, bright meeting room for teams and community projects.", availability: "Mon – Fri" },
  { id: "training-room", kind: "space", title: "Training Room", category: "Classroom", price: 70, price_unit: "per hour", image_key: "room", rating: 4.6, review_count: 19, provider_name: "KL Malaysia", location: "Kuala Lumpur", capacity: 24, sample_booked: 9, description: "Flexible seating and space for training sessions and workshops.", availability: "Mon – Sun" },
  { id: "community-hall", kind: "space", title: "Community Hall", category: "Hall", price: 150, price_unit: "per day", image_key: "eventRoom", rating: 4.9, review_count: 56, provider_name: "Rizq Spaces", location: "Kuala Lumpur", capacity: 80, sample_booked: 31, description: "A spacious hall suitable for community events and family occasions.", availability: "Mon – Sun" },
  { id: "creative-workspace", kind: "space", title: "Creative Workspace", category: "Meeting", price: 40, price_unit: "per hour", image_key: "design", rating: 4.7, review_count: 21, provider_name: "KL Malaysia", location: "Kuala Lumpur", capacity: 12, sample_booked: 5, description: "A calm workspace for makers, designers and small project groups.", availability: "Mon – Fri" }
];

const demoConversations = [
  { id: "demo-aisha", title: "Aisha Rahman", subtitle: "Hi, is the cake still available?", type: "work", messages: [{ author: "Aisha Rahman", body: "Hi! Is the cake still available for this weekend?" }, { author: "You", body: "Yes, please send a booking request with your date." }] },
  { id: "demo-spaces", title: "Rizq Space", subtitle: "Booking confirmed", type: "work", messages: [{ author: "Rizq Space", body: "Your room request has been received." }] },
  { id: "demo-community", title: "Community", subtitle: "Welcome to Rizq!", type: "community", messages: [{ author: "Community", body: "Welcome to the Rizq community. Share your skills and support one another." }] }
];

const config = import.meta.env;
const supabaseUrl = config.VITE_SUPABASE_URL?.trim() || "";
const supabaseAnonKey = config.VITE_SUPABASE_ANON_KEY?.trim() || "";
const isConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const supabase = isConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
const state = {
  language: "en",
  user: null,
  profile: null,
  services: serviceSamples,
  spaces: spaceSamples,
  listingsError: "",
  currentFilter: "All",
  catalogSearch: "",
  catalogKind: null,
  bookingTab: "upcoming",
  selectedConversation: null,
  conversations: demoConversations,
  conversationsError: "",
  profiles: [],
  channel: null,
  bookingListing: null,
  chatFilter: "all"
};
const pageView = document.querySelector("#page-view");
const toast = document.querySelector(".toast");
const bookingDialog = document.querySelector("#booking-dialog");
let toastTimer;

const languageCodes = { en: "EN", so: "SO", ms: "MS", ar: "AR" };
const languageNames = { en: "English", so: "Somali", ms: "Malay", ar: "Arabic" };

function t(key, vars = {}) {
  const dictionary = translations[state.language] || translations.en;
  let text = dictionary[key] || translations.en[key] || key;
  Object.entries(vars).forEach(([name, value]) => { text = text.replace(`{${name}}`, String(value)); });
  return text;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3200);
}

function applyLanguage(language) {
  state.language = translations[language] ? language : "en";
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
  document.querySelector("#language-code").textContent = languageCodes[state.language];
  document.querySelector(".language-menu > summary").setAttribute("aria-label", `Select language: ${languageNames[state.language]}`);
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === state.language));
  });
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  updateBackendStatus();
}

function updateBackendStatus() {
  const status = document.querySelector("#backend-status");
  status.textContent = isConfigured ? t("connected") : t("preview");
  status.classList.toggle("backend-ready", isConfigured);
}

function setLogoAssets() {
  document.querySelectorAll("[data-image]").forEach((image) => {
    const url = imageUrls[image.dataset.image];
    if (url) image.src = url;
  });
}

function imageTag(imageKey, alt, className = "") {
  const url = imageUrls[imageKey];
  if (!url) return `<div class="missing-image ${escapeHtml(className)}" role="img" aria-label="${escapeHtml(alt)}">${escapeHtml(alt)}</div>`;
  return `<img class="${escapeHtml(className)}" src="${url}" alt="${escapeHtml(alt)}" loading="lazy">`;
}

function money(amount, unit) {
  return `RM ${Number(amount).toLocaleString("en-MY")} <span>${escapeHtml(unit || t("perBooking"))}</span>`;
}

function currentListings(kind) {
  return kind === "service" ? state.services : state.spaces;
}

function findListing(id) {
  return [...state.services, ...state.spaces].find((listing) => String(listing.id) === String(id));
}

function listingCard(listing, catalog = false) {
  const route = `${listing.kind === "space" ? "space" : "service"}/${encodeURIComponent(listing.id)}`;
  const capacityLine = listing.kind === "space"
    ? isConfigured
      ? `<div class="capacity-line"><span>${t("capacity")}: ${Number(listing.capacity)} ${t("guestCount").toLowerCase()} · ${t("liveAvailability")}</span></div>`
      : `<div class="capacity-line"><span>${t("booked")} ${listing.sample_booked ?? 0}/${listing.capacity} · ${t("remaining")} ${Math.max(Number(listing.capacity) - Number(listing.sample_booked || 0), 0)}</span></div>`
    : `<div class="listing-meta"><span>${escapeHtml(listing.availability || t("available"))}</span><span>${Number(listing.capacity || 1)} ${t("slotCount").toLowerCase()}</span></div>`;
  const searchText = `${listing.title} ${listing.category} ${listing.description} ${listing.location || ""}`.toLowerCase();
  const query = state.catalogSearch.trim().toLowerCase();
  const matchesCatalog = !catalog || ((!query || searchText.includes(query)) && (state.currentFilter === "All" || listing.category === state.currentFilter));
  return `<article class="listing-card ${catalog ? "catalog-card" : ""}" ${matchesCatalog ? "" : "hidden"} data-search="${escapeHtml(searchText)}" data-category="${escapeHtml(listing.category)}">
    <a class="listing-image" href="#${route}" data-route="${route}">${imageTag(listing.image_key, listing.title)}
      ${!isConfigured ? `<span class="image-preview-label">${t("previewOnly")}</span>` : ""}
    </a>
    <div class="listing-details">
      <a href="#${route}" data-route="${route}" class="listing-title-link"><h3>${escapeHtml(listing.title)}</h3></a>
      <p class="listing-price">${money(listing.price, unitKey(listing.price_unit))}</p>
      <div class="listing-meta">${ratingMarkup(listing)}<span>${escapeHtml(listing.location || t("location"))}</span></div>
      ${catalog ? capacityLine : ""}
    </div>
  </article>`;
}

function ratingMarkup(listing) {
  const reviewCount = Number(listing.review_count || 0);
  return reviewCount > 0
    ? `<span class="rating"><svg><use href="#i-star"/></svg>${Number(listing.rating || 0).toFixed(1)} (${reviewCount})</span>`
    : `<span class="rating">${t("noReviews")}</span>`;
}

function unitKey(unit) {
  const map = { "per hour": "perHour", "per day": "perDay", "per person": "perPerson", "per booking": "perBooking", "per order": "perBooking", "per item": "perBooking", "per project": "perBooking" };
  return t(map[unit] || "perBooking");
}

function categoryLabel(category) {
  const keys = {
    Baking: "categoryBaking", Design: "categoryDesign", Learning: "categoryLearning",
    "Home services": "categoryHome", Clothing: "categoryClothing", Hall: "categoryHall",
    Classroom: "categoryClassroom", Meeting: "categoryMeeting"
  };
  return t(keys[category] || category);
}

function pageHeading(title, subtitle = "") {
  return `<header class="page-heading"><div><h1>${escapeHtml(title)}</h1>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div></header>`;
}

function previewBanner(message = t("previewNotice")) {
  return isConfigured ? "" : `<p class="preview-banner">${escapeHtml(message)}</p>`;
}

function signInPrompt() {
  return `<div class="panel">${t("signInRequired")} <a class="button button-primary" href="#auth/login" data-route="auth/login">${t("login")}</a></div>`;
}

function dashboardPage() {
  const featuredServices = state.services.slice(0, 4);
  const featuredSpaces = state.spaces.slice(0, 3);
  const tileServices = [serviceSamples[0], serviceSamples[2], serviceSamples[3], serviceSamples[4]];
  const tileSpaces = [spaceSamples[0], spaceSamples[1]];
  return `<div class="dashboard-page">
    <section class="dashboard-hero">
      ${imageTag("hero", "A local baker decorating a cake", "dashboard-hero-photo")}
      <div class="hero-copy">
        <div class="hero-brand">Rizq</div>
        <h1>${t("heroLine1")}<br>${t("heroLine2")}</h1>
        <p>${t("heroDescription")}</p>
        <a class="button button-primary explore-button" href="#skills" data-route="skills">${t("explore")} <svg><use href="#i-arrow"/></svg></a>
      </div>
      <p class="hero-note">${t("heroTogether")}</p>
    </section>
    <div class="dashboard-content">
      ${state.listingsError ? `<p class="form-error">${escapeHtml(state.listingsError)}</p>` : previewBanner()}
      <section class="category-grid" aria-label="Explore categories">
        <article class="category-card skills-category">
          <div class="category-info"><span class="category-icon purple-icon"><svg><use href="#i-briefcase"/></svg></span>
            <h2>${t("skills")}</h2><p>${t("skillsDescription")}</p>
            <a class="pill-link" href="#skills" data-route="skills">${t("browseSkills")} <svg><use href="#i-arrow"/></svg></a>
          </div>
          <div class="category-tiles">${tileServices.map((listing) => `<a class="category-tile" href="#service/${listing.id}" data-route="service/${listing.id}">${imageTag(listing.image_key, listing.title)}<span>${escapeHtml(categoryLabel(listing.category))}</span></a>`).join("")}</div>
        </article>
        <article class="category-card spaces-category">
          <div class="category-info"><span class="category-icon brown-icon"><svg><use href="#i-home"/></svg></span>
            <h2>${t("spaces")}</h2><p>${t("spacesDescription")}</p>
            <a class="pill-link" href="#spaces" data-route="spaces">${t("browseSpaces")} <svg><use href="#i-arrow"/></svg></a>
          </div>
          <div class="category-tiles">${tileSpaces.map((listing) => `<a class="category-tile" href="#space/${listing.id}" data-route="space/${listing.id}">${imageTag(listing.image_key, listing.title)}<span>${escapeHtml(categoryLabel(listing.category))}</span></a>`).join("")}</div>
        </article>
      </section>
      <section class="trust-strip" aria-label="Community values">
        <div class="trust-item"><svg><use href="#i-shield"/></svg><span>${t("trustSafe")}</span></div>
        <div class="trust-item"><svg><use href="#i-users"/></svg><span>${t("trustVerified")}</span></div>
        <div class="trust-item"><svg><use href="#i-handshake"/></svg><span>${t("trustSupport")}</span></div>
        <div class="trust-item"><svg><use href="#i-heart"/></svg><span>${t("trustTogether")}</span></div>
      </section>
      <div class="popular-grid">
        <section><div class="section-heading"><h2>${t("popularServices")}</h2><a href="#skills" data-route="skills">${t("viewAll")} <svg><use href="#i-arrow"/></svg></a></div>
          <div class="listing-grid">${featuredServices.length ? featuredServices.map((listing) => listingCard(listing)).join("") : `<div class="empty-state">${t("noResults")}</div>`}</div>
        </section>
        <section class="spaces-listings"><div class="section-heading"><h2>${t("popularSpaces")}</h2><a href="#spaces" data-route="spaces">${t("viewAll")} <svg><use href="#i-arrow"/></svg></a></div>
          <div class="listing-grid">${featuredSpaces.length ? featuredSpaces.map((listing) => listingCard(listing)).join("") : `<div class="empty-state">${t("noResults")}</div>`}</div>
        </section>
      </div>
    </div>
    <aside class="phone-mockup" aria-label="Rizq mobile app preview">
      <div class="phone-screen">
        <div class="phone-status"><span>9:41</span><span>●●● ▰</span></div>
        <div class="phone-brand">${imageTag("logo", "Rizq logo")}<span>Skills • Work • Opportunity</span></div>
        <h2>${t("heroLine1")}<br>${t("heroLine2")}</h2>
        <p class="phone-subtitle">${t("phoneSubtitle") || "Skills · Spaces · Opportunities"}</p>
        <div class="phone-search"><svg><use href="#i-search"/></svg><span>${t("searchPlaceholder")}</span></div>
        <div class="phone-categories"><a href="#skills" data-route="skills"><span class="phone-category-icon"><svg><use href="#i-briefcase"/></svg></span><b>${t("skills")}</b><small>${t("findServices")}</small></a>
          <a href="#spaces" data-route="spaces"><span class="phone-category-icon space-phone-icon"><svg><use href="#i-home"/></svg></span><b>${t("spaces")}</b><small>${t("bookPlaces")}</small></a></div>
        <div class="phone-popular"><b>${t("popularNearYou")}</b><a href="#skills" data-route="skills">${t("viewAll")} →</a></div>
        ${featuredServices[0] ? `<a class="phone-recommendation" href="#service/${featuredServices[0].id}" data-route="service/${featuredServices[0].id}">${imageTag(featuredServices[0].image_key, featuredServices[0].title)}<span><b>${escapeHtml(featuredServices[0].title)}</b><small>RM ${featuredServices[0].price}</small></span></a>` : ""}
        <div class="phone-tabs"><a href="#home" data-route="home">⌂<small>${t("home")}</small></a><a href="#skills" data-route="skills">♧<small>${t("skills")}</small></a><a href="#spaces" data-route="spaces">⌂<small>${t("spaces")}</small></a><a href="#messages" data-route="messages">☻<small>${t("messages")}</small></a><a href="#profile" data-route="profile">♙<small>${t("profile")}</small></a></div>
      </div>
    </aside>
  </div>`;
}

function renderCatalog(kind) {
  const isSpace = kind === "space";
  const listings = currentListings(kind);
  const categories = [...new Set(listings.map((item) => item.category))];
  const selected = state.currentFilter;
  const query = state.catalogSearch.trim().toLowerCase();
  const visible = listings.filter((listing) => {
    const matchesText = !query || `${listing.title} ${listing.category} ${listing.description} ${listing.location}`.toLowerCase().includes(query);
    return matchesText && (selected === "All" || listing.category === selected);
  });
  const chips = ["All", ...categories].map((category) => `<button class="filter-chip ${selected === category ? "active" : ""}" type="button" data-filter="${escapeHtml(category)}">${category === "All" ? t("all") : escapeHtml(categoryLabel(category))}</button>`).join("");
  return `<div class="catalog-page">
    ${pageHeading(isSpace ? t("spaces") : t("skills"), isSpace ? t("spacesSubtitle") : t("servicesSubtitle"))}
    ${state.listingsError ? `<p class="form-error">${escapeHtml(state.listingsError)}</p>` : ""}
    ${previewBanner()}
    <div class="catalog-toolbar"><div class="filter-chips">${chips}</div><input class="search-inline catalog-search" type="search" value="${escapeHtml(state.catalogSearch)}" placeholder="${escapeHtml(t("searchPlaceholder"))}" aria-label="${escapeHtml(t("applyFilters"))}"></div>
    <div class="catalog-grid">${listings.map((listing) => listingCard(listing, true)).join("")}<div class="empty-state" data-catalog-empty ${visible.length ? "hidden" : ""}>${t("noResults")}</div></div>
  </div>`;
}

function renderDetail(listing) {
  if (!listing) return `${state.listingsError ? `<p class="form-error">${escapeHtml(state.listingsError)}</p>` : `<div class="empty-state">${t("noResults")}</div>`}<a class="button button-outline" href="#home" data-route="home">${t("back")}</a>`;
  const isSpace = listing.kind === "space";
  const capacity = Number(listing.capacity || 1);
  const booked = isConfigured ? null : Number(listing.sample_booked || 0);
  const remaining = booked === null ? null : Math.max(capacity - booked, 0);
  const capacityPercent = booked === null || capacity <= 0 ? 0 : Math.min(100, Math.round(booked / capacity * 100));
  return `<a class="back-link" href="#${isSpace ? "spaces" : "skills"}" data-route="${isSpace ? "spaces" : "skills"}"><svg><use href="#i-arrow"/></svg>${t("back")}</a>
    ${previewBanner()}
    <div class="detail-layout">
      <div>${imageTag(listing.image_key, listing.title, "detail-photo")}
        <section class="panel reviews-panel"><h2>${t("feedback")}</h2>
          <div class="review-row">${ratingMarkup(listing)}
            <p>${escapeHtml(listing.review_text || t(Number(listing.review_count || 0) > 0 ? "reviewSummary" : "noReviews"))}</p>
          </div>
        </section>
      </div>
      <section class="detail-panel">
        <span class="preview-tag">${escapeHtml(categoryLabel(listing.category))} · ${isSpace ? t("spaces") : t("skills")}</span>
        <h1>${escapeHtml(listing.title)}</h1>
        ${ratingMarkup(listing)}
        <p class="price">${money(listing.price, unitKey(listing.price_unit))}</p>
        <p class="detail-description">${escapeHtml(listing.description)}</p>
        <div class="detail-facts"><div class="detail-fact"><svg><use href="#i-user"/></svg>${t("provider")}: ${escapeHtml(listing.provider_name || t("profile"))}</div>
          <div class="detail-fact"><svg><use href="#i-pin"/></svg>${escapeHtml(listing.location || t("location"))}</div>
          <div class="detail-fact"><svg><use href="#i-clock"/></svg>${escapeHtml(listing.availability || t("availability"))}</div>
        </div>
        ${isSpace ? `<div class="detail-capacity">
          <strong>${t("capacity")}: ${capacity}</strong>
          ${booked === null ? `<div class="capacity-line">${t("liveAvailability")}</div>` : `<div class="capacity-line"><span>${t("booked")} ${booked} / ${capacity}</span><span>${t("remaining")} ${remaining}</span><span class="preview-tag">${t("previewOnly")}</span></div><div class="capacity-meter"><span style="width:${capacityPercent}%"></span></div>`}
        </div>` : `<div class="detail-capacity"><strong>${t("available")}</strong><div class="capacity-line">${t("availability")}: ${escapeHtml(listing.availability || t("availability"))}</div><div class="capacity-line">${t("slotCount")}: ${capacity}${!isConfigured ? ` · ${t("previewOnly")}` : ""}</div></div>`}
        <div class="owner-row"><span class="avatar">${escapeHtml((listing.provider_name || "R").split(" ").map((part) => part[0]).slice(0, 2).join(""))}</span><p><strong>${escapeHtml(listing.provider_name || "Rizq member")}</strong><small>${t("provider")} · ${escapeHtml(listing.location || t("location"))}</small></p></div>
        <button class="button button-primary book-button" type="button" data-action="book" data-id="${escapeHtml(listing.id)}" ${!isConfigured ? "disabled" : ""}>${t("bookNow")}</button>
        <button class="button button-outline book-button contact-button" type="button" data-action="contact" data-id="${escapeHtml(listing.id)}" ${!isConfigured ? "disabled" : ""}>${t("chatSeller")}</button>
      </section>
    </div>`;
}

function renderAuth(mode = "login") {
  const signup = mode === "signup";
  return `<div class="auth-page">
    <section class="auth-art">${imageTag("logo", "Rizq logo", "auth-logo")}
      <h2>${t("heroLine1")} ${t("heroLine2")}</h2><p>${t("heroDescription")}</p></section>
    <section class="auth-form-panel"><span class="preview-tag">${isConfigured ? t("connected") : t("preview")}</span>
      <h1>${signup ? t("authCreate") : t("authWelcome")}</h1><p>${t("authDescription")}</p>
      ${!isConfigured ? `<div class="form-error">${t("authNotConfigured")}<br>${t("backendRequired")}</div>` : ""}
      <form class="form-stack" data-form="auth" data-mode="${signup ? "signup" : "login"}">
        ${signup ? `<label>${t("displayName")}<input name="display_name" type="text" minlength="2" maxlength="80" required></label>` : ""}
        <label>${t("email")}<input name="email" type="email" autocomplete="email" required></label>
        <label>${t("password")}<input name="password" type="password" minlength="8" autocomplete="${signup ? "new-password" : "current-password"}" required></label>
        <div class="form-feedback" aria-live="polite"></div>
        <button class="button button-primary" type="submit" ${!isConfigured ? "disabled" : ""}>${signup ? t("signup") : t("login")}</button>
      </form>
      <p class="auth-switch">${signup ? t("switchLogin") : t("switchSignup")} <a href="#auth/${signup ? "login" : "signup"}" data-route="auth/${signup ? "login" : "signup"}">${signup ? t("login") : t("signup")}</a></p>
    </section>
  </div>`;
}

function renderMessages(route) {
  if (!isConfigured) {
    const rows = state.conversations.filter((conversation) => route.query.type === "work" ? conversation.type === "work" : route.query.type === "community" ? conversation.type === "community" : true);
    const active = rows.find((conversation) => conversation.id === state.selectedConversation) || rows[0] || state.conversations[0];
    return `<div class="message-page">${pageHeading(t("messagesTitle"), t("messagesSubtitle"))}
      ${previewBanner(t("secureChat"))}
      <div class="message-layout">
        <aside class="conversation-list"><div class="conversation-list-header"><h1>${t("messagesTitle")}</h1><button class="button button-outline button-small" type="button" data-action="start-chat" disabled>${t("newChat")}</button></div>
          ${rows.map((conversation) => `<button class="conversation-entry ${active?.id === conversation.id ? "active" : ""}" type="button" data-action="preview-chat" data-id="${conversation.id}"><span class="avatar">${escapeHtml(conversation.title.split(" ").map((part) => part[0]).join("").slice(0, 2))}</span><span><b>${escapeHtml(conversation.title)}</b><small>${escapeHtml(conversation.subtitle)}</small></span></button>`).join("")}
        </aside>
        <section class="conversation-panel"><header class="conversation-header"><span class="avatar">${escapeHtml(active?.title.split(" ").map((part) => part[0]).join("").slice(0, 2) || "R")}</span><div><strong>${escapeHtml(active?.title || t("messagesTitle"))}</strong><small>${t("previewOnly")}</small></div></header>
          <div class="message-thread">${(active?.messages || []).map((message) => `<div class="message-bubble ${message.author === "You" ? "mine" : ""}"><small>${escapeHtml(message.author)}</small>${escapeHtml(message.body)}</div>`).join("")}</div>
          <form class="message-composer" data-form="preview-message"><input placeholder="${escapeHtml(t("writeMessage"))}" disabled><button class="button button-primary" type="submit" disabled aria-label="${escapeHtml(t("send"))}"><svg><use href="#i-send"/></svg></button></form>
        </section>
      </div>
    </div>`;
  }
  if (!state.user) return `${pageHeading(t("messagesTitle"), t("messagesSubtitle"))}${signInPrompt()}`;
  const rows = state.conversations.filter((conversation) => route.query.type === "work" ? conversation.conversation_type === "work" : route.query.type === "community" ? conversation.conversation_type === "community" : true);
  const active = rows.find((conversation) => conversation.id === state.selectedConversation) || rows[0];
  return `<div class="message-page">${pageHeading(t("messagesTitle"), t("messagesSubtitle"))}
    ${state.conversationsError ? `<p class="form-error">${escapeHtml(state.conversationsError)}</p>` : ""}
    <div class="message-layout">
      <aside class="conversation-list"><div class="conversation-list-header"><h1>${t("messagesTitle")}</h1><button class="button button-outline button-small" type="button" data-action="toggle-group">${t("createGroup")}</button></div>
        ${route.query.create ? groupForm() : ""}
        ${rows.map((conversation) => `<button class="conversation-entry ${active?.id === conversation.id ? "active" : ""}" type="button" data-action="open-chat" data-id="${escapeHtml(conversation.id)}"><span class="avatar">${escapeHtml(conversation.title.slice(0, 2).toUpperCase() || "R")}</span><span><b>${escapeHtml(conversation.title || t("messagesTitle"))}</b><small>${escapeHtml(conversation.conversation_type)}</small></span></button>`).join("")}
        ${rows.length ? "" : `<div class="empty-state">${t("noResults")}</div>`}
      </aside>
      <section class="conversation-panel">${active ? `<header class="conversation-header"><span class="avatar">${escapeHtml(active.title.slice(0, 2).toUpperCase() || "R")}</span><div><strong>${escapeHtml(active.title)}</strong><small>${t("connected")}</small></div></header><div class="message-thread" id="message-thread"></div><form class="message-composer" data-form="message" data-id="${escapeHtml(active.id)}"><input name="body" placeholder="${escapeHtml(t("writeMessage"))}" maxlength="4000" required><button class="button button-primary" type="submit" aria-label="${escapeHtml(t("send"))}"><svg><use href="#i-send"/></svg></button></form>` : `<div class="empty-state">${t("messagesSubtitle")}</div>`}</section>
    </div>
  </div>`;
}

function groupForm() {
  const otherProfiles = state.profiles.filter((profile) => profile.id !== state.user?.id);
  return `<form class="group-form" data-form="group"><label>${t("groupName")}<input name="title" minlength="2" maxlength="80" required></label>
    <span>${t("members")}</span><div class="member-picker">${otherProfiles.map((profile) => `<label class="member-option"><input type="checkbox" name="members" value="${escapeHtml(profile.id)}">${escapeHtml(profile.display_name)}</label>`).join("") || `<small>${t("noMembers")}</small>`}</div>
    <button class="button button-primary" type="submit">${t("createGroup")}</button><div class="form-feedback" aria-live="polite"></div>
  </form>`;
}

function demoBookings() {
  const now = new Date();
  const dates = [5, 9, 14].map((days) => {
    const date = new Date(now);
    date.setDate(now.getDate() + days);
    return date.toLocaleString("en-MY", { dateStyle: "medium", timeStyle: "short" });
  });
  return [
    { listing: serviceSamples[0], status: "confirmed", date: dates[0], guests: 1, owner: "Aisha Rahman" },
    { listing: spaceSamples[0], status: "confirmed", date: dates[1], guests: 12, owner: "KL Malaysia" },
    { listing: spaceSamples[2], status: "pending", date: dates[2], guests: 4, owner: "Rizq Spaces" }
  ];
}

function renderBookingCard(booking) {
  const listing = booking.listing || {};
  const status = booking.status || "pending";
  const isOwner = booking.owner_id === state.user?.id;
  return `<article class="booking-card">
    ${imageTag(listing.image_key, listing.title || t("bookings"))}
    <div><h3>${escapeHtml(listing.title || t("bookings"))}</h3>
      <p>${escapeHtml(new Date(booking.starts_at || booking.date).toLocaleString())}</p>
      <p>${Number(booking.guest_count || booking.guests || 1)} ${t(listing.kind === "service" ? "slotCount" : "guestCount").toLowerCase()} · ${isOwner ? "Renter" : escapeHtml(booking.owner || t("provider"))}</p>
      <span class="status-pill ${escapeHtml(status)}">${escapeHtml(t(status))}</span>
    </div>
    <div class="booking-card-actions">
      ${booking.id && status === "pending" && isOwner ? `<button class="button button-primary button-small" data-action="respond-booking" data-id="${escapeHtml(booking.id)}" data-accept="true">${t("accept")}</button><button class="button button-outline button-small" data-action="respond-booking" data-id="${escapeHtml(booking.id)}" data-accept="false">${t("decline")}</button>` : ""}
      ${booking.id && ["pending", "confirmed"].includes(status) ? `<button class="button button-outline button-small" data-action="cancel-booking" data-id="${escapeHtml(booking.id)}">${t("cancelBooking")}</button>` : ""}
      <a class="button button-outline button-small" href="#${listing.kind === "space" ? "space" : "service"}/${encodeURIComponent(listing.id || "")}" data-route="${listing.kind === "space" ? "space" : "service"}/${encodeURIComponent(listing.id || "")}">${t("details")}</a>
    </div>
  </article>`;
}

async function loadLiveBookings() {
  const { data, error } = await supabase.from("bookings")
    .select("id,listing_id,renter_id,owner_id,starts_at,ends_at,guest_count,status,created_at")
    .or(`renter_id.eq.${state.user.id},owner_id.eq.${state.user.id}`)
    .order("starts_at", { ascending: true });
  if (error) return { error };
  const listingIds = [...new Set((data || []).map((booking) => booking.listing_id))];
  if (!listingIds.length) return { data: [] };
  const listings = await supabase.from("listings").select("id,title,kind,image_key,capacity").in("id", listingIds);
  if (listings.error) return { error: listings.error };
  const byId = new Map(listings.data.map((listing) => [listing.id, listing]));
  return { data: (data || []).map((booking) => ({ ...booking, listing: byId.get(booking.listing_id) })) };
}

async function renderBookings() {
  if (!isConfigured) {
    const demo = demoBookings().filter((booking) => state.bookingTab === "upcoming"
      ? ["confirmed", "pending"].includes(booking.status)
      : booking.status === state.bookingTab);
    return `${pageHeading(t("bookings"), t("demoBookings"))}${previewBanner(t("demoBookings"))}
      <div class="booking-tabs">${["upcoming", "completed", "cancelled"].map((tab) => `<button class="booking-tab ${state.bookingTab === tab ? "active" : ""}" data-action="booking-tab" data-tab="${tab}">${t(tab)}</button>`).join("")}</div>
      <div class="booking-list">${demo.length ? demo.map(renderBookingCard).join("") : `<div class="empty-state">${t("noResults")}</div>`}</div>`;
  }
  if (!state.user) return `${pageHeading(t("bookings"))}${signInPrompt()}`;
  const result = await loadLiveBookings();
  if (result.error) return `${pageHeading(t("bookings"))}<div class="form-error">${escapeHtml(result.error.message)}</div>`;
  const filtered = result.data.filter((booking) => state.bookingTab === "upcoming"
    ? ["confirmed", "pending"].includes(booking.status) && new Date(booking.ends_at) >= new Date()
    : booking.status === state.bookingTab);
  return `${pageHeading(t("bookings"), t("notificationsSubtitle"))}
    <div class="booking-tabs">${["upcoming", "completed", "cancelled"].map((tab) => `<button class="booking-tab ${state.bookingTab === tab ? "active" : ""}" data-action="booking-tab" data-tab="${tab}">${t(tab)}</button>`).join("")}</div>
    <div class="booking-list">${filtered.length ? filtered.map(renderBookingCard).join("") : `<div class="empty-state">${t("noResults")}</div>`}</div>`;
}

function renderNotifications() {
  if (!isConfigured) {
    const sample = [
      ["Aisha Rahman commented on your service", "2 min ago"],
      ["Your booking for Event Hall is confirmed", "1 hour ago"],
      ["New message from Fatima Ali", "2 hours ago"],
      ["Rizq community event this weekend!", "1 day ago"]
    ];
    return `${pageHeading(t("notificationsTitle"), t("notificationsSubtitle"))}${previewBanner()}
      <div class="notification-list">${sample.map(([title, time]) => `<article class="notification-card unread-notification"><svg><use href="#i-bell"/></svg><div><h3>${escapeHtml(title)}</h3><p>${t("previewOnly")}</p><time>${escapeHtml(time)}</time></div></article>`).join("")}</div>`;
  }
  if (!state.user) return `${pageHeading(t("notificationsTitle"), t("notificationsSubtitle"))}${signInPrompt()}`;
  return `<div class="notifications-view">${pageHeading(t("notificationsTitle"), t("notificationsSubtitle"))}<div class="notification-list" id="notification-list"><div class="loading-state">${t("notificationsTitle")}…</div></div></div>`;
}

async function loadNotifications() {
  const list = document.querySelector("#notification-list");
  const { data, error } = await supabase.from("notifications").select("id,title,body,href,read_at,created_at").order("created_at", { ascending: false }).limit(50);
  if (error) {
    list.innerHTML = `<div class="form-error">${escapeHtml(error.message)}</div>`;
    return;
  }
  list.innerHTML = data.length ? data.map((notification) => `<article class="notification-card ${notification.read_at ? "" : "unread-notification"}" data-notification="${escapeHtml(notification.id)}"><svg><use href="#i-bell"/></svg><div><h3>${escapeHtml(notification.title)}</h3><p>${escapeHtml(notification.body)}</p><time>${escapeHtml(new Date(notification.created_at).toLocaleString())}</time>${notification.read_at ? "" : `<button class="button button-outline button-small" data-action="mark-read" data-id="${escapeHtml(notification.id)}">${t("markRead")}</button>`}</div></article>`).join("") : `<div class="empty-state">${t("noNotifications")}</div>`;
}

async function renderProfile() {
  if (!isConfigured) {
    return `${pageHeading(t("profile"), t("profileSubtitle"))}${previewBanner(t("backendRequired"))}
      <div class="profile-page">
        <section class="profile-card"><span class="avatar">R</span><h2>Rizq member</h2><p>${t("previewOnly")}</p>
          <div class="stats-grid"><div class="stat-card"><strong>8</strong><span>${t("servicesCount")}</span></div><div class="stat-card"><strong>6</strong><span>${t("spacesCount")}</span></div><div class="stat-card"><strong>0</strong><span>${t("bookingsShort")}</span></div></div>
          <a class="button button-primary" href="#auth/login" data-route="auth/login">${t("login")}</a>
        </section>
        <nav class="profile-menu" aria-label="${escapeHtml(t("profile"))}">
          <a href="#bookings" data-route="bookings"><svg><use href="#i-calendar"/></svg><span>${t("bookings")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
          <a href="#skills" data-route="skills"><svg><use href="#i-briefcase"/></svg><span>${t("myServices")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
          <a href="#spaces" data-route="spaces"><svg><use href="#i-building"/></svg><span>${t("mySpaces")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
          <a href="#messages?type=community" data-route="messages?type=community"><svg><use href="#i-chat"/></svg><span>${t("communityChat")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
          <a href="#notifications" data-route="notifications"><svg><use href="#i-bell"/></svg><span>${t("notifications")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
          <a href="#list" data-route="list"><svg><use href="#i-plus"/></svg><span>${t("listService")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        </nav>
      </div>`;
  }
  if (!state.user) return `${pageHeading(t("profile"), t("profileSubtitle"))}${signInPrompt()}`;
  const profileResult = await supabase.from("profiles").select("id,display_name,avatar_url,created_at").eq("id", state.user.id).single();
  if (profileResult.error) return `${pageHeading(t("profile"))}<div class="form-error">${escapeHtml(profileResult.error.message)}</div>`;
  state.profile = profileResult.data;
  const listingCount = await supabase.from("listings").select("id", { count: "exact", head: true }).eq("owner_id", state.user.id).eq("kind", "service");
  if (listingCount.error) return `${pageHeading(t("profile"))}<div class="form-error">${escapeHtml(listingCount.error.message)}</div>`;
  const spaceCount = await supabase.from("listings").select("id", { count: "exact", head: true }).eq("owner_id", state.user.id).eq("kind", "space");
  if (spaceCount.error) return `${pageHeading(t("profile"))}<div class="form-error">${escapeHtml(spaceCount.error.message)}</div>`;
  const bookingCount = await supabase.from("bookings").select("id", { count: "exact", head: true }).or(`renter_id.eq.${state.user.id},owner_id.eq.${state.user.id}`);
  if (bookingCount.error) return `${pageHeading(t("profile"))}<div class="form-error">${escapeHtml(bookingCount.error.message)}</div>`;
  return `${pageHeading(t("profile"), t("profileSubtitle"))}
    <div class="profile-page">
      <section class="profile-card"><span class="avatar">${escapeHtml(state.profile.display_name.slice(0, 2).toUpperCase())}</span><h2>${escapeHtml(state.profile.display_name)}</h2>
        <p>${t("memberSince")} ${escapeHtml(new Date(state.profile.created_at).toLocaleDateString())}</p>
        <div class="stats-grid"><div class="stat-card"><strong>${listingCount.count || 0}</strong><span>${t("servicesCount")}</span></div><div class="stat-card"><strong>${spaceCount.count || 0}</strong><span>${t("spacesCount")}</span></div><div class="stat-card"><strong>${bookingCount.count || 0}</strong><span>${t("bookingsShort")}</span></div></div>
      </section>
      <nav class="profile-menu" aria-label="${escapeHtml(t("profile"))}">
        <a href="#bookings" data-route="bookings"><svg><use href="#i-calendar"/></svg><span>${t("bookings")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        <a href="#skills" data-route="skills"><svg><use href="#i-briefcase"/></svg><span>${t("myServices")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        <a href="#spaces" data-route="spaces"><svg><use href="#i-building"/></svg><span>${t("mySpaces")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        <a href="#messages?type=community" data-route="messages?type=community"><svg><use href="#i-chat"/></svg><span>${t("communityChat")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        <a href="#notifications" data-route="notifications"><svg><use href="#i-bell"/></svg><span>${t("notifications")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        <a href="#list" data-route="list"><svg><use href="#i-plus"/></svg><span>${t("listService")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></a>
        <button type="button" data-action="sign-out"><svg><use href="#i-arrow"/></svg><span>${t("signOut")}</span><svg class="menu-chevron"><use href="#i-arrow"/></svg></button>
      </nav>
      <form class="panel form-stack profile-edit" data-form="profile"><label>${t("displayName")}<input name="display_name" value="${escapeHtml(state.profile.display_name)}" minlength="2" maxlength="80" required></label><div class="form-feedback"></div><button class="button button-primary" type="submit">${t("editProfile")}</button></form>
    </div>`;
}

function renderListingForm() {
  const disabled = !isConfigured || !state.user;
  return `${pageHeading(t("listingTitle"), t("listingSubtitle"))}${!isConfigured ? previewBanner(t("backendRequired")) : !state.user ? signInPrompt() : ""}
    <section class="panel">
      <div class="filter-chips listing-type-tabs"><button type="button" class="filter-chip active" data-listing-kind="service">${t("offerService")}</button><button type="button" class="filter-chip" data-listing-kind="space">${t("listSpace")}</button></div>
      <form class="form-stack listing-form" data-form="listing">
        <input type="hidden" name="kind" value="service">
        <label>${t("listingName")}<input name="title" minlength="2" maxlength="100" required></label>
        <label>${t("category")}<select name="category"><option value="Baking">${t("categoryBaking")}</option><option value="Learning">${t("categoryLearning")}</option><option value="Design">${t("categoryDesign")}</option><option value="Home services">${t("categoryHome")}</option><option value="Clothing">${t("categoryClothing")}</option><option value="Hall">${t("categoryHall")}</option><option value="Classroom">${t("categoryClassroom")}</option><option value="Meeting">${t("categoryMeeting")}</option></select></label>
        <label>${t("description")}<textarea name="description" minlength="10" maxlength="2000" required></textarea></label>
        <label>${t("price")}<input name="price" type="number" min="0" step="0.01" required></label>
        <label>${t("priceUnit")}<select name="price_unit"><option value="per hour">${t("perHour")}</option><option value="per day">${t("perDay")}</option><option value="per booking">${t("perBooking")}</option></select></label>
        <label>${t("image")}<select name="image_key"><option value="cake">${t("categoryBaking")}</option><option value="tutor">${t("categoryLearning")}</option><option value="dress">${t("categoryClothing")}</option><option value="graphic">${t("categoryDesign")}</option><option value="cleaner">${t("cleaner")}</option><option value="hall">${t("categoryHall")}</option><option value="classroom">${t("categoryClassroom")}</option><option value="meeting">${t("categoryMeeting")}</option></select></label>
        <label>${t("capacityField")}<input name="capacity" type="number" min="1" value="1" required></label>
        <div class="form-feedback"></div>
        <button class="button button-primary" type="submit" ${disabled ? "disabled" : ""}>${t("publishListing")}</button>
      </form>
    </section>`;
}

async function renderRoute() {
  if (state.channel && supabase) {
    await supabase.removeChannel(state.channel);
    state.channel = null;
  }
  const route = parseRoute();
  document.querySelectorAll("[data-guest-only]").forEach((element) => { element.hidden = Boolean(state.user); });
  document.querySelectorAll("[data-member-only]").forEach((element) => { element.hidden = !state.user; });
  document.querySelector(".main-content").classList.toggle("dashboard-active", route.path === "home");
  if (route.path === "skills" || route.path === "spaces") {
    const nextKind = route.path === "spaces" ? "space" : "service";
    if (state.catalogKind !== nextKind) state.currentFilter = "All";
    state.catalogKind = nextKind;
  }
  document.querySelectorAll(".primary-nav [data-route], .mobile-nav [data-route]").forEach((link) => {
    const routeName = link.dataset.route.split("?")[0];
    link.classList.toggle("active", routeName === route.path || (route.path.startsWith("service/") && routeName === "skills") || (route.path.startsWith("space/") && routeName === "spaces"));
  });
  let content;
  if (route.path === "home") content = dashboardPage();
  else if (route.path === "skills") content = renderCatalog("service");
  else if (route.path === "spaces") content = renderCatalog("space");
  else if (route.path.startsWith("service/")) content = renderDetail(findListing(decodeURIComponent(route.path.slice(8))));
  else if (route.path.startsWith("space/")) content = renderDetail(findListing(decodeURIComponent(route.path.slice(6))));
  else if (route.path === "messages") {
    if (isConfigured && state.user) await loadConversations(route.query.type);
    content = renderMessages(route);
    if (route.query.create === "1" && isConfigured && state.user) await loadProfilesForGroup();
    content = renderMessages(parseRoute());
  }
  else if (route.path.startsWith("chat/")) content = await renderChat(decodeURIComponent(route.path.slice(5)));
  else if (route.path === "bookings") content = await renderBookings();
  else if (route.path === "notifications") {
    content = renderNotifications();
  }
  else if (route.path === "profile") content = await renderProfile();
  else if (route.path === "list") content = renderListingForm();
  else if (route.path.startsWith("auth")) content = renderAuth(route.path.split("/")[1] || "login");
  else content = dashboardPage();

  pageView.innerHTML = content;
  applyPageTranslations();
  if (route.path === "notifications" && isConfigured && state.user) await loadNotifications();
  if (route.path.startsWith("chat/") && isConfigured && state.user) await loadChatMessages(decodeURIComponent(route.path.slice(5)));
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, "") || "home";
  const [path, queryText = ""] = raw.split("?");
  return { path: path || "home", query: Object.fromEntries(new URLSearchParams(queryText)) };
}

function applyPageTranslations() {
  pageView.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  pageView.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
}

function navigate(route) {
  const next = `#${route}`;
  if (location.hash === next) renderRoute();
  else location.hash = next;
}

function normalizeListing(row, ownerName) {
  return {
    ...row,
    provider_name: ownerName || "Rizq member",
    rating: Number(row.rating || 0),
    review_count: Number(row.review_count || 0)
  };
}

async function loadListings() {
  if (!isConfigured) {
    state.services = serviceSamples;
    state.spaces = spaceSamples;
    state.listingsError = "";
    return;
  }
  const { data, error } = await supabase.from("listings").select("*").eq("published", true).order("created_at", { ascending: false });
  if (error) {
    state.listingsError = error.message;
    state.services = [];
    state.spaces = [];
    return;
  }
  const ownerIds = [...new Set((data || []).map((row) => row.owner_id))];
  const profilesQuery = ownerIds.length
    ? await supabase.from(state.user ? "profiles" : "public_listing_owners").select("id,display_name").in("id", ownerIds)
    : { data: [], error: null };
  if (profilesQuery.error) {
    state.listingsError = profilesQuery.error.message;
    state.services = [];
    state.spaces = [];
    return;
  }
  const names = new Map((profilesQuery.data || []).map((profile) => [profile.id, profile.display_name]));
  const listings = (data || []).map((row) => normalizeListing(row, names.get(row.owner_id)));
  state.services = listings.filter((listing) => listing.kind === "service");
  state.spaces = listings.filter((listing) => listing.kind === "space");
  state.listingsError = "";
}

async function loadConversations(type) {
  let query = supabase.from("conversations").select("id,title,is_group,conversation_type,created_at").order("created_at", { ascending: false });
  if (type === "work" || type === "community") query = query.eq("conversation_type", type);
  const { data, error } = await query;
  if (error) {
    state.conversationsError = error.message;
    state.conversations = [];
    return;
  }
  state.conversationsError = "";
  state.conversations = data || [];
  if (!state.selectedConversation || !state.conversations.some((item) => item.id === state.selectedConversation)) {
    state.selectedConversation = state.conversations[0]?.id || null;
  }
}

async function loadProfilesForGroup() {
  const { data, error } = await supabase.from("profiles").select("id,display_name").neq("id", state.user.id).order("display_name").limit(100);
  if (error) {
    state.profiles = [];
    showToast(error.message);
    return;
  }
  state.profiles = data || [];
}

async function renderChat(id) {
  if (!isConfigured) {
    const conversation = demoConversations.find((item) => item.id === id) || demoConversations[0];
    return `${pageHeading(conversation.title, t("messagesSubtitle"))}${previewBanner(t("secureChat"))}
      <a class="back-link" href="#messages" data-route="messages"><svg><use href="#i-arrow"/></svg>${t("back")}</a>
      <div class="message-layout chat-only"><section class="conversation-panel"><header class="conversation-header"><span class="avatar">${escapeHtml(conversation.title.slice(0, 2).toUpperCase())}</span><div><strong>${escapeHtml(conversation.title)}</strong><small>${t("previewOnly")}</small></div></header>
        <div class="message-thread">${conversation.messages.map((message) => `<div class="message-bubble ${message.author === "You" ? "mine" : ""}"><small>${escapeHtml(message.author)}</small>${escapeHtml(message.body)}</div>`).join("")}</div>
        <form class="message-composer"><input placeholder="${escapeHtml(t("writeMessage"))}" disabled><button class="button button-primary" disabled aria-label="${t("send")}"><svg><use href="#i-send"/></svg></button></form>
      </section></div>`;
  }
  if (!state.user) return `${pageHeading(t("messagesTitle"), t("messagesSubtitle"))}${signInPrompt()}`;
  if (!state.conversations.some((conversation) => conversation.id === id)) {
    const { data, error } = await supabase.from("conversations").select("id,title,is_group,conversation_type,created_at").eq("id", id).maybeSingle();
    if (error) return `${pageHeading(t("messagesTitle"))}<div class="form-error">${escapeHtml(error.message)}</div>`;
    if (!data) return `${pageHeading(t("messagesTitle"))}<div class="empty-state">${t("noResults")}</div>`;
    state.conversations = [data, ...state.conversations];
  }
  const conversation = state.conversations.find((item) => item.id === id);
  return `<a class="back-link" href="#messages" data-route="messages"><svg><use href="#i-arrow"/></svg>${t("back")}</a>
    <div class="message-layout chat-only"><section class="conversation-panel"><header class="conversation-header"><span class="avatar">${escapeHtml(conversation.title.slice(0, 2).toUpperCase() || "R")}</span><div><strong>${escapeHtml(conversation.title || t("messagesTitle"))}</strong><small>${t("connected")}</small></div></header>
      <div class="message-thread" id="message-thread"></div><form class="message-composer" data-form="message" data-id="${escapeHtml(id)}"><input name="body" placeholder="${escapeHtml(t("writeMessage"))}" maxlength="4000" required><button class="button button-primary" type="submit" aria-label="${t("send")}"><svg><use href="#i-send"/></svg></button></form>
    </section></div>`;
}

async function loadChatMessages(conversationId) {
  const thread = document.querySelector("#message-thread");
  if (!thread) return;
  const { data, error } = await supabase.from("messages").select("id,sender_id,body,created_at").eq("conversation_id", conversationId).order("created_at", { ascending: true }).limit(200);
  if (error) {
    thread.innerHTML = `<div class="form-error">${escapeHtml(error.message)}</div>`;
    return;
  }
  thread.innerHTML = (data || []).map((message) => `<div class="message-bubble ${message.sender_id === state.user.id ? "mine" : ""}"><small>${message.sender_id === state.user.id ? t("profile") : "Rizq member"}</small>${escapeHtml(message.body)}</div>`).join("") || `<div class="empty-state">${t("messagesSubtitle")}</div>`;
  thread.scrollTop = thread.scrollHeight;
  state.channel = supabase.channel(`conversation-${conversationId}`)
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${conversationId}` }, (payload) => {
      if (payload.new.sender_id !== state.user.id) {
        const bubble = document.createElement("div");
        bubble.className = "message-bubble";
        const name = document.createElement("small");
        name.textContent = "Rizq member";
        bubble.append(name, document.createTextNode(payload.new.body));
        thread.append(bubble);
        thread.scrollTop = thread.scrollHeight;
      }
    })
    .subscribe((status, error) => {
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") showToast(error?.message || t("secureChat"));
    });
}

async function startConversation(ownerId, listingTitle) {
  if (!isConfigured) return showToast(t("chatNotConfigured"));
  if (!state.user) return navigate("auth/login");
  const { data, error } = await supabase.rpc("create_conversation", {
    p_title: listingTitle,
    p_member_ids: [ownerId],
    p_is_group: false,
    p_conversation_type: "work"
  });
  if (error) return showToast(error.message);
  navigate(`chat/${data}`);
}

function beginBooking(listing) {
  if (!isConfigured) return showToast(t("bookingNotConfigured"));
  if (!state.user) return navigate("auth/login");
  state.bookingListing = listing;
  bookingDialog.querySelector(".booking-listing-name").textContent = listing.title;
  bookingDialog.querySelector(".booking-capacity").textContent = `${t("capacity")}: ${listing.capacity}`;
  bookingDialog.querySelector("#booking-count-label").textContent = t(listing.kind === "service" ? "slotCount" : "guestCount");
  const start = bookingDialog.querySelector('[name="starts_at"]');
  const end = bookingDialog.querySelector('[name="ends_at"]');
  const now = new Date(Date.now() + 60 * 60 * 1000);
  const later = new Date(now.getTime() + 60 * 60 * 1000);
  start.min = toLocalDateTime(now);
  start.value = toLocalDateTime(now);
  end.min = toLocalDateTime(later);
  end.value = toLocalDateTime(later);
  const guests = bookingDialog.querySelector('[name="guest_count"]');
  guests.max = String(listing.capacity);
  guests.value = "1";
  bookingDialog.querySelector(".booking-availability").textContent = "";
  bookingDialog.showModal();
  updateAvailability();
}

function toLocalDateTime(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

async function updateAvailability() {
  if (!state.bookingListing || !isConfigured) return;
  const startText = bookingDialog.querySelector('[name="starts_at"]').value;
  const endInput = bookingDialog.querySelector('[name="ends_at"]');
  let endText = endInput.value;
  const status = bookingDialog.querySelector(".booking-availability");
  if (startText) {
    endInput.min = startText;
    if (!endText || new Date(endText) <= new Date(startText)) {
      endText = toLocalDateTime(new Date(new Date(startText).getTime() + 60 * 60 * 1000));
      endInput.value = endText;
    }
  }
  if (!startText || !endText || new Date(endText) <= new Date(startText)) {
    status.textContent = t("dateRequired");
    return;
  }
  status.textContent = t("availabilityChecking");
  const { data, error } = await supabase.rpc("get_booking_availability", {
    p_listing_id: state.bookingListing.id,
    p_starts_at: new Date(startText).toISOString(),
    p_ends_at: new Date(endText).toISOString()
  });
  if (error) {
    status.textContent = error.message;
    return;
  }
  const slot = Array.isArray(data) ? data[0] : data;
  if (!slot) {
    status.textContent = t("loadingError");
    return;
  }
  status.textContent = t(state.bookingListing.kind === "space" ? "capacityStatus" : "serviceCapacityStatus", slot);
  bookingDialog.querySelector('[name="guest_count"]').max = String(slot.remaining);
}

async function handleSubmit(event) {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const formData = new FormData(form);
  const feedback = form.querySelector(".form-feedback");

  if (form.dataset.form === "auth") {
    if (!supabase) {
      feedback.className = "form-feedback form-error";
      feedback.textContent = t("authNotConfigured");
      return;
    }
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const signup = form.dataset.mode === "signup";
    const result = signup
      ? await supabase.auth.signUp({ email, password, options: { data: { display_name: String(formData.get("display_name") || "").trim() } } })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) {
      feedback.className = "form-feedback form-error";
      feedback.textContent = result.error.message;
      return;
    }
    if (signup && !result.data.session) {
      feedback.className = "form-feedback form-success";
      feedback.textContent = t("confirmEmail");
      return;
    }
    state.user = result.data.user;
    await loadListings();
    showToast(t("authWelcome"));
    navigate("home");
    return;
  }

  if (form.dataset.form === "listing") {
    if (!supabase || !state.user) return showToast(t("backendRequired"));
    const row = {
      owner_id: state.user.id,
      kind: String(formData.get("kind")),
      title: String(formData.get("title")).trim(),
      category: String(formData.get("category")),
      description: String(formData.get("description")).trim(),
      price: Number(formData.get("price")),
      price_unit: String(formData.get("price_unit")),
      image_key: String(formData.get("image_key")),
      capacity: Number(formData.get("capacity")),
      location: "Kuala Lumpur, Malaysia",
      published: true
    };
    const { error } = await supabase.from("listings").insert(row);
    if (error) {
      feedback.className = "form-feedback form-error";
      feedback.textContent = error.message;
      return;
    }
    await loadListings();
    showToast(t("listingSuccess"));
    navigate(row.kind === "space" ? "spaces" : "skills");
    return;
  }

  if (form.dataset.form === "group") {
    if (!supabase || !state.user) return showToast(t("backendRequired"));
    const title = String(formData.get("title") || "").trim();
    const members = formData.getAll("members").map(String);
    const { data, error } = await supabase.rpc("create_conversation", {
      p_title: title,
      p_member_ids: members,
      p_is_group: true,
      p_conversation_type: "community"
    });
    if (error) {
      feedback.className = "form-feedback form-error";
      feedback.textContent = error.message;
      return;
    }
    showToast(t("groupSuccess"));
    navigate(`chat/${data}`);
    return;
  }

  if (form.dataset.form === "message") {
    if (!supabase || !state.user) return showToast(t("chatNotConfigured"));
    const body = String(formData.get("body") || "").trim();
    if (!body) return;
    const { error } = await supabase.from("messages").insert({
      conversation_id: form.dataset.id,
      sender_id: state.user.id,
      body
    });
    if (error) {
      showToast(error.message);
      return;
    }
    form.reset();
    await loadChatMessages(form.dataset.id);
    return;
  }

  if (form.dataset.form === "profile") {
    if (!supabase || !state.user) return showToast(t("backendRequired"));
    const displayName = String(formData.get("display_name") || "").trim();
    const { error } = await supabase.from("profiles").update({ display_name: displayName }).eq("id", state.user.id);
    if (error) {
      feedback.className = "form-feedback form-error";
      feedback.textContent = error.message;
      return;
    }
    state.profile = { ...state.profile, display_name: displayName };
    showToast(t("profileSuccess"));
    await renderRoute();
    return;
  }

  if (form.dataset.form === "preview-message") showToast(t("chatNotConfigured"));
}

async function handleBookingSubmit(event) {
  event.preventDefault();
  if (!supabase || !state.user || !state.bookingListing) return showToast(t("bookingNotConfigured"));
  const form = event.currentTarget;
  const startText = form.querySelector('[name="starts_at"]').value;
  const endText = form.querySelector('[name="ends_at"]').value;
  const count = Number(form.querySelector('[name="guest_count"]').value);
  if (!startText || !endText || new Date(endText) <= new Date(startText)) {
    bookingDialog.querySelector(".booking-availability").textContent = t("dateRequired");
    return;
  }
  const { data, error } = await supabase.rpc("request_booking", {
    p_listing_id: state.bookingListing.id,
    p_starts_at: new Date(startText).toISOString(),
    p_ends_at: new Date(endText).toISOString(),
    p_guest_count: count
  });
  if (error) {
    bookingDialog.querySelector(".booking-availability").textContent = error.message;
    return;
  }
  bookingDialog.close();
  showToast(t("bookingSuccess"));
  navigate("bookings");
  return data;
}

async function handleAction(event) {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const action = actionElement.dataset.action;
  if (action === "book") {
    const listing = findListing(actionElement.dataset.id);
    if (listing) beginBooking(listing);
  } else if (action === "contact") {
    const listing = findListing(actionElement.dataset.id);
    if (!isConfigured) return showToast(t("chatNotConfigured"));
    if (!state.user) return navigate("auth/login");
    if (listing) await startConversation(listing.owner_id, listing.title);
  } else if (action === "booking-tab") {
    state.bookingTab = actionElement.dataset.tab;
    await renderRoute();
  } else if (action === "cancel-booking") {
    const { error } = await supabase.rpc("cancel_booking", { p_booking_id: actionElement.dataset.id });
    if (error) return showToast(error.message);
    showToast(t("cancelled"));
    await renderRoute();
  } else if (action === "respond-booking") {
    const { error } = await supabase.rpc("respond_to_booking", {
      p_booking_id: actionElement.dataset.id,
      p_accept: actionElement.dataset.accept === "true"
    });
    if (error) return showToast(error.message);
    await renderRoute();
  } else if (action === "mark-read") {
    const { error } = await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("id", actionElement.dataset.id);
    if (error) return showToast(error.message);
    await loadNotifications();
  } else if (action === "open-chat") {
    state.selectedConversation = actionElement.dataset.id;
    navigate(`chat/${encodeURIComponent(state.selectedConversation)}`);
  } else if (action === "preview-chat") {
    state.selectedConversation = actionElement.dataset.id;
    await renderRoute();
  } else if (action === "toggle-group") {
    navigate("messages?create=1");
  } else if (action === "sign-out") {
    if (!supabase) return showToast(t("backendRequired"));
    const { error } = await supabase.auth.signOut();
    if (error) return showToast(error.message);
    state.user = null;
    state.profile = null;
    await loadListings();
    navigate("home");
  }
}

function updateCatalogSearch(value) {
  state.catalogSearch = value;
  [document.querySelector(".catalog-search"), document.querySelector("#site-search")].forEach((input) => {
    if (input && input.value !== value) input.value = value;
  });
  const route = parseRoute();
  if (route.path !== "skills" && route.path !== "spaces") return;
  const query = value.trim().toLowerCase();
  let visibleCount = 0;
  pageView.querySelectorAll(".catalog-card").forEach((card) => {
    const matchesText = !query || card.dataset.search.includes(query);
    const matchesCategory = state.currentFilter === "All" || card.dataset.category === state.currentFilter;
    card.hidden = !(matchesText && matchesCategory);
    if (!card.hidden) visibleCount += 1;
  });
  const empty = pageView.querySelector("[data-catalog-empty]");
  if (empty) empty.hidden = visibleCount > 0;
}

document.addEventListener("click", async (event) => {
  const languageButton = event.target.closest("[data-language]");
  if (languageButton) {
    applyLanguage(languageButton.dataset.language);
    document.querySelector(".language-menu").open = false;
    await renderRoute();
    return;
  }
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    state.currentFilter = filter.dataset.filter;
    const route = parseRoute();
    pageView.innerHTML = renderCatalog(route.path === "spaces" ? "space" : "service");
    applyPageTranslations();
    return;
  }
  const kindButton = event.target.closest("[data-listing-kind]");
  if (kindButton) {
    document.querySelectorAll("[data-listing-kind]").forEach((button) => button.classList.toggle("active", button === kindButton));
    const kind = kindButton.dataset.listingKind;
    document.querySelector('.listing-form input[name="kind"]').value = kind;
    document.querySelector('.listing-form input[name="capacity"]').value = kind === "space" ? "20" : "1";
    return;
  }
  const routeLink = event.target.closest("[data-route]");
  if (routeLink) {
    event.preventDefault();
    if (routeLink.dataset.route === "profile" && !state.user && isConfigured) return navigate("auth/login");
    navigate(routeLink.dataset.route);
    return;
  }
  await handleAction(event);
});

document.addEventListener("submit", async (event) => {
  await handleSubmit(event);
});

document.querySelector(".search-bar").addEventListener("submit", (event) => {
  event.preventDefault();
  state.currentFilter = "All";
  const query = state.catalogSearch.trim().toLowerCase();
  const matchingSpace = query && state.spaces.some((listing) => `${listing.title} ${listing.category} ${listing.description} ${listing.location}`.toLowerCase().includes(query));
  navigate(matchingSpace ? "spaces" : "skills");
});
document.querySelector("#site-search").addEventListener("input", (event) => updateCatalogSearch(event.target.value));
pageView.addEventListener("input", (event) => {
  if (event.target.matches(".catalog-search")) updateCatalogSearch(event.target.value);
});
document.querySelector(".location-select").addEventListener("click", () => showToast("Location: Malaysia"));
document.querySelector(".community-title").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  document.querySelector(".community-links").hidden = expanded;
  button.querySelector("span:last-child").textContent = expanded ? "⌄" : "⌃";
});
document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === "en")));
bookingDialog.querySelector(".booking-form").addEventListener("change", updateAvailability);
bookingDialog.querySelector(".booking-form").addEventListener("submit", handleBookingSubmit);

async function initialize() {
  setLogoAssets();
  applyLanguage("en");
  if (supabase) {
    const sessionResult = await supabase.auth.getSession();
    if (sessionResult.error) showToast(sessionResult.error.message);
    state.user = sessionResult.data.session?.user || null;
    supabase.auth.onAuthStateChange((_event, session) => {
      state.user = session?.user || null;
      setTimeout(() => { loadListings().then(renderRoute); }, 0);
    });
  }
  await loadListings();
  if (!location.hash) location.hash = "#home";
  await renderRoute();
}

window.addEventListener("hashchange", () => { renderRoute(); });
initialize();
