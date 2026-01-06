// Brand Information
export const brand = {
  name: "Klinik Senyum Sehat",
  tagline: "Senyum Sehat, Hidup Bahagia",
  phone: "021-5555-GIGI",
  whatsapp: "0812-GIGI-SOS",
  whatsappNumber: "6281244447767",
  email: "smile@kliniksehatgigi.id",
  address: "Jl. Sudirman No. 123, Jakarta Selatan 12190",
  hours: "Setiap hari 09:00 - 21:00",
  googleMapsUrl: "https://maps.google.com",
};

// Trust Indicators
export const trustIndicators = [
  {
    icon: "shield",
    text: "Terakreditasi Kemenkes",
  },
  {
    icon: "users",
    text: "15 Dokter Spesialis",
  },
  {
    icon: "star",
    text: "4.9/5 dari 2,847 Pasien",
  },
  {
    icon: "clock",
    text: "Buka 7 Hari",
  },
];

// Service Options for Booking Form
export const serviceOptions = [
  "Konsultasi Umum",
  "Scaling & Pembersihan",
  "Tambal Gigi",
  "Veneer & Estetika",
  "Kawat Gigi/Invisalign",
  "Cabut Gigi",
  "Implan",
  "Lainnya",
];

// Pain Points / Empathy Section
export const painPoints = [
  {
    icon: "anxiety",
    problem: "Takut ke Dokter Gigi?",
    solution:
      "Dental anxiety adalah hal yang nyata dan kami tidak pernah menganggapnya remeh. Tim kami terlatih khusus untuk menangani pasien dengan kecemasan. Tersedia opsi sedasi ringan untuk prosedur tertentu. Kami juga menyediakan headphone untuk dengarkan musik favorit Anda selama treatment, dan ruangan dengan aromatherapy lavender yang menenangkan.",
    stat: "94% pasien dengan dental anxiety bilang pengalaman di sini lebih nyaman dari yang dibayangkan",
  },
  {
    icon: "time",
    problem: "Sibuk dan Tidak Punya Waktu?",
    solution:
      "Kami buka 7 hari seminggu dari pagi hingga malam. Booking online 24/7 langsung dari website tanpa perlu telepon atau antri. Waktu tunggu rata-rata di klinik kami hanya 10 menit karena kami menghargai waktu Anda. Tersedia juga slot express untuk kasus darurat.",
    stat: "Slot tersedia Senin-Minggu, termasuk jam malam hingga 21:00",
  },
  {
    icon: "money",
    problem: "Khawatir Biaya Membengkak?",
    solution:
      "Transparansi adalah prinsip utama kami. Sebelum tindakan apapun dimulai, Anda akan mendapat penjelasan detail tentang prosedur dan estimasi biaya yang akurat. Tidak ada surprise bill, tidak ada hidden cost. Kami menerima 25+ asuransi kesehatan dan tersedia cicilan 0% hingga 12 bulan.",
    stat: "Terima BPJS, semua asuransi swasta major, dan cicilan 0%",
  },
];

// Services Data
export const serviceCategories = [
  {
    id: "umum",
    name: "Perawatan Umum",
    services: [
      {
        name: "Scaling & Pembersihan Karang Gigi",
        description:
          "Bersihkan karang gigi dan plak membandel dengan ultrasonic scaler generasi terbaru. Prosedur nyaman 30-45 menit yang membuat gigi Anda terasa seperti baru dan nafas lebih segar.",
        duration: "30-45 menit",
        price: "Rp 250.000 - Rp 400.000",
        recommendation: "Setiap 6 bulan sekali",
      },
      {
        name: "Tambal Gigi Estetik",
        description:
          "Perbaiki gigi berlubang dengan bahan composite resin yang warnanya 100% menyerupai gigi asli. Hasilnya sangat natural, tidak ada yang tahu Anda punya tambalan.",
        duration: "30-60 menit per gigi",
        price: "Rp 300.000 - Rp 800.000 per gigi",
        technology: "Light-cured composite resin untuk ketahanan maksimal",
      },
      {
        name: "Perawatan Saluran Akar (Root Canal)",
        description:
          "Selamatkan gigi yang terinfeksi parah tanpa harus dicabut. Dengan teknologi rotary files generasi terbaru, prosedur jadi lebih cepat, lebih nyaman, dan tingkat keberhasilan lebih tinggi.",
        duration: "2-3 kali kunjungan",
        price: "Rp 1.500.000 - Rp 3.000.000",
      },
    ],
  },
  {
    id: "estetika",
    name: "Estetika",
    services: [
      {
        name: "Veneer Gigi",
        description:
          "Transformasi instan untuk senyum impian Anda. Veneer porcelain ultra-tipis yang dipasang di permukaan gigi untuk menutupi gigi kuning, patah, atau tidak rata. Hasil sangat natural dan tahan lama.",
        duration: "2 kali kunjungan (1 minggu)",
        price: "Rp 3.500.000 - Rp 7.000.000 per gigi",
        warranty: "5 tahun dengan perawatan yang tepat",
      },
      {
        name: "Bleaching/Whitening",
        description:
          "Gigi putih cemerlang hingga 8 shade lebih cerah dalam satu sesi saja. Menggunakan Zoom WhiteSpeed dengan LED accelerator untuk hasil maksimal dan aman untuk email gigi.",
        duration: "60-90 menit (1 kali kunjungan)",
        price: "Rp 2.500.000 - Rp 4.000.000",
        technology: "Zoom WhiteSpeed LED accelerator",
      },
      {
        name: "Gum Contouring",
        description:
          "Perbaiki gummy smile atau garis gusi yang tidak rata dengan pembentukan gusi menggunakan dental laser. Presisi tinggi, minimal bleeding, penyembuhan super cepat.",
        duration: "30-60 menit",
        price: "Rp 2.000.000 - Rp 5.000.000",
      },
    ],
  },
  {
    id: "ortodonti",
    name: "Ortodonti",
    services: [
      {
        name: "Behel Konvensional",
        description:
          "Solusi proven yang sudah terbukti selama puluhan tahun untuk merapikan gigi. Pilihan bracket metal yang kuat atau ceramic bracket yang lebih estetik dan tidak terlalu terlihat.",
        duration: "18-24 bulan tergantung kasus",
        price: "Rp 8.000.000 - Rp 15.000.000",
        note: "Sudah termasuk kontrol bulanan",
      },
      {
        name: "Invisalign Clear Aligner",
        description:
          "Rapikan gigi tanpa kawat yang terlihat! Aligner transparan yang hampir tidak visible. Bisa dilepas saat makan dan sikat gigi, jadi lebih higienis dan nyaman.",
        duration: "12-18 bulan untuk kebanyakan kasus",
        price: "Rp 25.000.000 - Rp 50.000.000",
        certification: "Certified Invisalign Diamond Provider",
      },
    ],
  },
  {
    id: "bedah",
    name: "Bedah",
    services: [
      {
        name: "Cabut Gigi Bungsu",
        description:
          "Prosedur pencabutan gigi wisdom yang impacted atau tumbuh miring. Dengan opsi sedasi, Anda tidak akan merasakan apa-apa dan prosedur selesai tanpa trauma.",
        duration: "30-60 menit per gigi",
        price: "Rp 1.500.000 - Rp 4.000.000",
        note: "Tergantung kompleksitas",
      },
      {
        name: "Implan Gigi",
        description:
          "Solusi permanen dan terbaik untuk mengganti gigi yang hilang. Implan titanium grade medis yang menyatu sempurna dengan tulang rahang untuk hasil seumur hidup.",
        duration: "3-6 bulan proses lengkap",
        price: "Rp 15.000.000 - Rp 30.000.000",
        warranty: "Seumur hidup untuk implan fixture",
      },
    ],
  },
  {
    id: "anak",
    name: "Anak",
    services: [
      {
        name: "Pemeriksaan Gigi Anak",
        description:
          "Pemeriksaan rutin dengan pendekatan ramah anak. Dokter kami terlatih khusus untuk menangani anak-anak dengan sabar dan menyenangkan.",
        duration: "20-30 menit",
        price: "Rp 150.000 - Rp 250.000",
      },
      {
        name: "Fluoride Treatment",
        description:
          "Perlindungan ekstra untuk gigi anak dari karies dengan aplikasi fluoride yang aman dan nyaman.",
        duration: "15-20 menit",
        price: "Rp 200.000 - Rp 350.000",
        recommendation: "Setiap 6 bulan",
      },
      {
        name: "Sealant Gigi",
        description:
          "Lapisan pelindung pada permukaan gigi geraham anak untuk mencegah gigi berlubang. Prosedur cepat dan tidak sakit.",
        duration: "15-30 menit per gigi",
        price: "Rp 250.000 - Rp 400.000 per gigi",
      },
    ],
  },
];

// Technology Data
export const technologies = [
  {
    name: "iTero Element 5D Scanner",
    description:
      "Cetak gigi digital tanpa bahan cetak tradisional yang sering bikin mual. Hasil 10x lebih akurat, prosedur 5x lebih cepat, dan Anda bisa langsung lihat simulasi 3D hasil treatment di layar.",
    benefit: "Tidak ada lagi bahan cetak yang tidak nyaman di mulut",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop",
  },
  {
    name: "Digital Panoramic X-Ray",
    description:
      "Radiasi 90% lebih rendah dibanding x-ray konvensional. Hasil muncul instan dalam hitungan detik di layar, bukan menit menunggu film dikembangkan.",
    benefit: "Lebih aman, hasil lebih cepat, gambar lebih detail",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=400&fit=crop",
  },
  {
    name: "Waterlase Dental Laser",
    description:
      "Prosedur soft tissue tanpa pisau bedah konvensional. Minimal bleeding, faster healing, dan seringkali bahkan tanpa perlu anestesi sama sekali.",
    benefit: "Lebih nyaman, penyembuhan lebih cepat",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
  },
  {
    name: "CEREC CAD/CAM System",
    description:
      "Crown, veneer, dan inlay dibuat langsung di tempat dalam satu kunjungan. Tidak perlu lagi pakai mahkota sementara yang tidak nyaman selama berminggu-minggu.",
    benefit: "Selesai dalam 1 hari, bukan 2 minggu bolak-balik",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
  },
  {
    name: "Class B Autoclave Sterilization",
    description:
      "Standar sterilisasi setara rumah sakit untuk semua instrumen. Setiap alat dikemas individual dalam pouch steril dan hanya dibuka di depan mata Anda.",
    benefit: "Jaminan kebersihan dan keamanan 100%",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&h=400&fit=crop",
  },
];

// Doctors Data
export const doctors = [
  {
    name: "drg. Amanda Putri Wijaya, Sp.KG",
    specialization: "Konservasi Gigi (Restorative Dentistry)",
    education: "Universitas Indonesia, Spezialisierung di Universität Freiburg (Jerman)",
    experience: "15 tahun",
    focus: "Perawatan saluran akar kompleks, restorasi estetik full mouth",
    languages: "Indonesia, English, Deutsch",
    quote: "Saya percaya tidak ada gigi yang tidak bisa diselamatkan jika ditangani dengan benar",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
  },
  {
    name: "drg. Rizky Pratama Putra, Sp.Ort",
    specialization: "Ortodonti",
    education: "Universitas Gadjah Mada, Fellowship di Tokyo Medical University (Jepang)",
    experience: "12 tahun",
    focus: "Invisalign, ortodonti dewasa, kasus kompleks dengan masalah skeletal",
    certification: "Invisalign Diamond Provider (top 1% provider di Indonesia)",
    quote: "Merapikan gigi bukan hanya soal estetika, tapi juga fungsi dan kesehatan jangka panjang",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
  },
  {
    name: "drg. Siti Nurhaliza Rahman, Sp.Pros",
    specialization: "Prostodonti (Gigi Tiruan dan Implan)",
    education: "Universitas Padjadjaran, Master dari King's College London",
    experience: "10 tahun",
    focus: "Implan gigi, full mouth rehabilitation, smile makeover dengan veneer",
    membership: "ITI Member (International Team for Implantology)",
    quote: "Setiap pasien berhak mendapatkan senyum yang mereka impikan",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
  },
  {
    name: "drg. Budi Santoso, Sp.BM",
    specialization: "Bedah Mulut",
    education: "Universitas Airlangga, Fellowship di Seoul National University (Korea)",
    experience: "14 tahun",
    focus: "Pencabutan gigi bungsu kompleks, bedah implan, bedah rahang",
    quote: "Keahlian dan teknologi modern membuat prosedur bedah menjadi lebih nyaman",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
  },
];

// Before After Cases
export const beforeAfterCases = [
  {
    treatment: "Smile Makeover",
    details: "8 Veneer gigi atas untuk full smile makeover",
    duration: "2 minggu (3 kunjungan)",
    testimonial:
      "Selama 35 tahun saya tidak pernah pede senyum lebar di foto. Sekarang saya tidak bisa berhenti tersenyum dan selfie!",
    doctor: "drg. Siti Nurhaliza, Sp.Pros",
    beforeImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop",
  },
  {
    treatment: "Teeth Whitening",
    details: "Zoom Whitening",
    duration: "1 sesi (90 menit)",
    testimonial:
      "6 shade lebih putih! Tidak sakit sama sekali, padahal saya kira akan ngilu banget.",
    doctor: "drg. Amanda Putri, Sp.KG",
    beforeImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop",
  },
  {
    treatment: "Invisalign",
    details: "Invisalign Full Treatment untuk crowding parah",
    duration: "14 bulan",
    testimonial:
      "Dulu malu banget gigi saya berantakan. Sekarang teman-teman tidak percaya ini gigi asli bukan veneer.",
    doctor: "drg. Rizky Pratama, Sp.Ort",
    beforeImage: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop",
  },
  {
    treatment: "Dental Implant",
    details: "1 Implan gigi depan + Crown",
    duration: "4 bulan total proses",
    testimonial:
      "Kehilangan gigi depan karena kecelakaan adalah mimpi buruk. Sekarang tidak ada seorangpun yang tahu itu implan!",
    doctor: "drg. Siti Nurhaliza, Sp.Pros",
    beforeImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
  },
];

// Patient Journey Steps
export const patientJourney = [
  {
    step: 1,
    icon: "calendar",
    time: "2 menit",
    title: "Booking Online Mudah",
    description:
      "Pilih dokter, layanan, dan waktu yang nyaman untuk Anda. Bisa booking via website, WhatsApp, atau telepon. Anda akan dapat konfirmasi instan.",
  },
  {
    step: 2,
    icon: "building",
    time: "Tunggu maksimal 10 menit",
    title: "Disambut dengan Hangat",
    description:
      "Tiba di klinik, tim front office kami menyambut Anda dengan senyum. Isi form digital singkat, atau bahkan bisa diisi dari rumah sebelum datang. Nikmati welcome drink dan free WiFi sambil menunggu di ruang tunggu yang nyaman.",
  },
  {
    step: 3,
    icon: "stethoscope",
    time: "15-30 menit",
    title: "Konsultasi Menyeluruh",
    description:
      "Dokter akan mendengarkan keluhan Anda dengan sabar, melakukan pemeriksaan lengkap, dan menjelaskan kondisi gigi Anda dengan bahasa yang mudah dipahami. Anda akan melihat foto dan x-ray gigi Anda sendiri di layar.",
  },
  {
    step: 4,
    icon: "clipboard",
    time: "Transparansi 100%",
    title: "Rencana Perawatan Jelas",
    description:
      "Dokter menjelaskan pilihan treatment yang ada, timeline perawatan, dan estimasi biaya detail. Anda punya waktu untuk bertanya sebanyak-banyaknya dan memutuskan tanpa pressure. Tidak ada hard selling.",
  },
  {
    step: 5,
    icon: "tooth",
    time: "Your comfort is our priority",
    title: "Tindakan dengan Nyaman",
    description:
      "Prosedur dilakukan dengan gentle approach. Komunikasi terus-menerus untuk memastikan Anda nyaman. Angkat tangan kapan saja jika butuh istirahat. Bisa dengarkan musik atau nonton Netflix selama prosedur.",
  },
  {
    step: 6,
    icon: "heart",
    time: "24/7 emergency line",
    title: "Perawatan Berkelanjutan",
    description:
      "Dapat instruksi post-treatment yang jelas baik verbal maupun tertulis. Tim kami akan follow up via WhatsApp keesokan hari untuk memastikan Anda baik-baik saja. Jadwal kontrol selanjutnya diingatkan otomatis.",
  },
];

// Stats
export const stats = [
  { value: "12,847", label: "Pasien Puas Sejak 2016" },
  { value: "15", label: "Dokter Gigi Spesialis" },
  { value: "4.9/5", label: "Rating Google (2,847 reviews)" },
  { value: "< 10 menit", label: "Rata-rata Waktu Tunggu" },
];

// Testimonials
export const testimonials = [
  {
    type: "video",
    quote:
      "Dulu saya trauma ke dokter gigi sejak kecil karena pengalaman buruk. Di Klinik Senyum Sehat, untuk pertama kalinya saya tidak merasa takut. Dokter Amanda sangat sabar menjelaskan setiap langkah.",
    name: "Ibu Ratna Dewi",
    age: "42 tahun",
    treatment: "Root Canal + Crown",
    videoDuration: "2 menit 15 detik",
    thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=400&fit=crop",
  },
  {
    type: "text",
    quote:
      "Anak saya yang tadinya selalu nangis histeris setiap mau ke dokter gigi, sekarang malah excited karena ada kids zone yang seru dan dokternya ramah banget. Game changer untuk parenting saya!",
    name: "Bapak Hendro Kusuma",
    treatment: "Perawatan Gigi Anak rutin",
    rating: 5,
  },
  {
    type: "text",
    quote:
      "Invisalign saya selesai 2 bulan lebih cepat dari estimasi awal. Dokter Rizky sangat teliti dan hasilnya sempurna. Worth every rupiah yang saya keluarkan!",
    name: "Dinda Amelia",
    age: "28 tahun",
    treatment: "Invisalign",
    rating: 5,
  },
];

// Insurance Partners
export const insurancePartners = [
  "BPJS Kesehatan",
  "Allianz",
  "Prudential",
  "AXA Mandiri",
  "Manulife",
  "AIA",
  "BNI Life",
  "Cigna",
  "Lippo Insurance",
];

// Payment Methods
export const paymentMethods = {
  cards: ["Visa", "Mastercard", "JCB"],
  ewallet: ["GoPay", "OVO", "Dana", "ShopeePay", "LinkAja"],
  installment: ["BCA", "Mandiri", "BNI", "CIMB Niaga"],
};

// Promos
export const promos = [
  {
    title: "Paket Senyum Cerah",
    includes: "Scaling + Polishing + Whitening",
    originalPrice: "Rp 3.200.000",
    promoPrice: "Rp 2.499.000",
    savings: "Rp 701.000",
    validUntil: "31 Januari 2024",
    badge: null,
  },
  {
    title: "New Patient Welcome Package",
    includes: "Konsultasi + X-Ray Panoramic + Scaling dasar",
    originalPrice: "Rp 850.000",
    promoPrice: "Rp 399.000",
    savings: null,
    validUntil: null,
    badge: "BEST VALUE",
    note: "Khusus untuk kunjungan pertama",
  },
];

// FAQs
export const faqs = [
  {
    question: "Apakah prosedur di klinik ini sakit?",
    answer:
      "Kami menggunakan teknik anestesi modern yang membuat sebagian besar prosedur terasa nyaman. Untuk pasien yang sangat sensitif atau cemas, tersedia opsi sedasi ringan. Data kami menunjukkan 97% pasien bilang prosedur di sini lebih nyaman dari yang mereka bayangkan sebelumnya.",
  },
  {
    question: "Berapa lama waktu untuk scaling?",
    answer:
      "Scaling standar memakan waktu 30-45 menit. Jika karang gigi sudah menumpuk lama dan tebal, mungkin perlu 2 sesi terpisah untuk hasil yang optimal dan nyaman.",
  },
  {
    question: "Apakah veneer merusak gigi asli?",
    answer:
      "Veneer modern memerlukan pengikisan email gigi yang sangat minimal, hanya 0.3-0.5mm. Dengan teknik minimal prep atau bahkan no-prep veneer untuk kasus tertentu, gigi asli Anda tetap sehat. Dokter kami akan menjelaskan pilihan terbaik untuk kondisi gigi Anda.",
  },
  {
    question: "Berapa lama hasil whitening bertahan?",
    answer:
      "Dengan perawatan yang baik dan menghindari makanan/minuman yang mewarnai gigi, hasil whitening bisa bertahan 1-3 tahun. Kami memberikan panduan maintenance lengkap dan touch-up kit untuk di rumah agar hasil lebih tahan lama.",
  },
  {
    question: "Apakah tersedia layanan darurat?",
    answer:
      "Ya! Kami punya emergency line 24 jam di 0812-GIGI-SOS untuk konsultasi darurat. Untuk kasus urgent seperti sakit gigi akut, gigi patah karena trauma, atau bengkak, kami prioritaskan slot di hari yang sama.",
  },
  {
    question: "Apakah BPJS bisa digunakan di sini?",
    answer:
      "Ya, kami menerima BPJS Kesehatan untuk layanan tertentu sesuai dengan ketentuan BPJS. Silakan hubungi tim kami untuk informasi detail tentang prosedur yang tercover BPJS.",
  },
];

// Footer Links
export const footerLinks = {
  services: [
    "Scaling & Pembersihan",
    "Veneer & Estetika",
    "Ortodonti (Behel & Invisalign)",
    "Implan Gigi",
    "Perawatan Gigi Anak",
    "Emergency 24 Jam",
  ],
  info: [
    { label: "Tentang Kami", href: "#" },
    { label: "Tim Dokter", href: "#doctors" },
    { label: "Teknologi Kami", href: "#technology" },
    { label: "Karir", href: "#", badge: "We're hiring!" },
    { label: "Blog Kesehatan Gigi", href: "#" },
  ],
  social: [
    { name: "Instagram", href: "#" },
    { name: "Facebook", href: "#" },
    { name: "YouTube", href: "#" },
    { name: "TikTok", href: "#" },
  ],
};
