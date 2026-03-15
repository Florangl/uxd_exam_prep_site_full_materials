const MATERIALS = [
  {
    "week": 1,
    "title": "Week 1 - What is UXD",
    "summary": "Membahas definisi UX, UXD, UI, perbedaan ketiganya, definisi para ahli, contoh visual UX vs UI, dan UXD sebagai proses membangun pengalaman pengguna yang baik.",
    "concepts": [
      "UX adalah keseluruhan pengalaman yang dirasakan user saat berinteraksi dengan produk, layanan, atau sistem.",
      "UXD adalah proses perancangan untuk menciptakan pengalaman yang baik, efektif, dan sesuai kebutuhan user.",
      "UI adalah tampilan antarmuka seperti layout, warna, tombol, ikon, dan elemen visual lain.",
      "UI adalah bagian dari UX, tetapi UX lebih luas karena mencakup emosi, persepsi, manfaat, konteks penggunaan, dan kemudahan penggunaan.",
      "Tujuan UX bukan sekadar membuat user senang, tetapi membantu user menyelesaikan tugas secara efektif.",
      "Proses umum UXD diringkas sebagai Analyze, Design, Implement, dan Evaluate."
    ],
    "experts": [
      {
        "name": "Donald Norman",
        "simple": "UX mencakup semua aspek interaksi pengguna dengan perusahaan, layanan, dan produknya.",
        "focus": "definisi paling luas; semua aspek interaksi",
        "mnemonic": "Norman = luas, semua interaksi"
      },
      {
        "name": "Jakob Nielsen",
        "simple": "UX adalah keseluruhan pengalaman pengguna yang mencakup emosi, kemudahan penggunaan, dan fungsionalitas.",
        "focus": "emosi, usability, fungsi",
        "mnemonic": "Nielsen = emosi + mudah + fungsi"
      },
      {
        "name": "ISO 9241-210",
        "simple": "UX adalah persepsi dan respons yang timbul dari penggunaan atau harapan penggunaan produk.",
        "focus": "persepsi, respons, ekspektasi",
        "mnemonic": "ISO = persepsi + respons"
      },
      {
        "name": "Hartson & Pyla",
        "simple": "UX adalah dampak keseluruhan dari interaksi dengan sistem dan konteks penggunaannya, termasuk usefulness, usability, emosi, dan memori.",
        "focus": "dampak, konteks, memori",
        "mnemonic": "Hartson-Pyla = dampak + konteks + memori"
      },
      {
        "name": "Jesse James Garrett",
        "simple": "UX adalah keseluruhan pengalaman terhadap produk, terutama bagaimana produk membuat pengguna merasa dan memenuhi kebutuhan mereka.",
        "focus": "perasaan, kebutuhan, harapan",
        "mnemonic": "Garrett = feel + need + expectation"
      },
      {
        "name": "Eric Schaffer",
        "simple": "UXD adalah desain produk dan layanan yang berfokus pada kebutuhan, tujuan, dan perilaku pengguna untuk menciptakan pengalaman yang baik.",
        "focus": "kebutuhan, tujuan, perilaku",
        "mnemonic": "Schaffer = need + goal + behavior"
      },
      {
        "name": "Russ Unger",
        "simple": "UXD adalah penciptaan dan sinkronisasi elemen-elemen yang memengaruhi persepsi pengguna terhadap perusahaan.",
        "focus": "sinkronisasi elemen dan persepsi",
        "mnemonic": "Unger = sinkronkan elemen"
      }
    ],
    "comparisons": [
      {
        "title": "UX vs UI",
        "points": [
          "UX fokus pada pengalaman total: kemudahan, manfaat, emosi, persepsi, efektivitas, dan konteks.",
          "UI fokus pada tampilan antarmuka: layout, warna, tipografi, ikon, tombol, dan komponen visual.",
          "UI yang bagus belum tentu menghasilkan UX yang baik."
        ]
      },
      {
        "title": "UX vs UXD",
        "points": [
          "UX adalah hasil pengalaman yang dirasakan pengguna.",
          "UXD adalah proses merancang agar pengalaman itu menjadi baik.",
          "Rumus cepat: UX = hasil, UXD = proses."
        ]
      },
      {
        "title": "Usability vs UX",
        "points": [
          "Usability adalah kemudahan penggunaan produk.",
          "UX adalah pengalaman keseluruhan pengguna saat memakai produk.",
          "Usability adalah salah satu faktor pembentuk UX."
        ]
      }
    ],
    "essayPoints": [
      "Definisi UX, UXD, UI adalah inti soal essay.",
      "Perbedaan UX dan UI hampir pasti ditanya.",
      "Nama ahli dan fokus definisinya perlu bisa dibedakan.",
      "Contoh visual seperti cangkir lucu tapi tidak nyaman dipakai sering dipakai untuk menjelaskan UI bagus belum tentu UX bagus.",
      "Tahap UXD: Analyze, Design, Implement, Evaluate wajib diingat."
    ],
    "visuals": [
      "Visual cangkir lucu tetapi tidak nyaman dipakai: tampilannya menarik, tetapi pengalaman pengguna buruk. Pesan utamanya: UI bagus belum tentu UX bagus.",
      "Visual jalur trotoar resmi vs jalur tanah yang benar-benar dipakai orang: perilaku nyata user lebih penting daripada asumsi desainer.",
      "Visual ketchup bottle: desain yang baik harus memperhatikan konteks penggunaan nyata dan mempermudah aktivitas pengguna.",
      "Cara ingat: UI = look, UX = feel + use."
    ],
    "keywords": [
      "UX",
      "UXD",
      "UI",
      "usability",
      "usefulness",
      "experience",
      "ADIE",
      "human-centered"
    ]
  },
  {
    "week": 2,
    "title": "Week 2 - The Elements of User Experience",
    "summary": "Menjelaskan kerangka Jesse James Garrett tentang 5 elemen UX: Strategy, Scope, Structure, Skeleton, dan Surface, serta dualitas product as functionality dan product as information.",
    "concepts": [
      "Strategy membahas tujuan produk dan kebutuhan user.",
      "Scope menentukan fitur dan konten yang harus ada.",
      "Structure mengatur alur, hubungan antarbagi an sistem, dan navigasi tingkat logis.",
      "Skeleton mengatur penempatan elemen di layar agar mudah dipakai.",
      "Surface adalah tampilan visual akhir yang langsung dilihat user.",
      "5 elemen bergerak dari abstrak ke konkret.",
      "Product as functionality melihat produk sebagai alat untuk melakukan tugas.",
      "Product as information melihat produk sebagai sarana untuk memahami informasi."
    ],
    "experts": [
      {
        "name": "Jesse James Garrett",
        "simple": "UX dibangun melalui lima elemen yang saling bertingkat dari strategy hingga surface.",
        "focus": "tujuan -> fitur -> struktur -> tata letak -> visual",
        "mnemonic": "Garrett = why -> what -> how -> where -> look"
      }
    ],
    "comparisons": [
      {
        "title": "Functionality vs Information",
        "points": [
          "Functionality = apa yang bisa dilakukan user dengan produk.",
          "Information = apa yang harus dipahami user dari produk.",
          "Keduanya hadir di setiap plane UX."
        ]
      },
      {
        "title": "Structure vs Skeleton vs Surface",
        "points": [
          "Structure = hubungan dan alur antarbagi an.",
          "Skeleton = susunan elemen pada layar.",
          "Surface = tampilan visual akhir."
        ]
      },
      {
        "title": "Strategy vs Scope",
        "points": [
          "Strategy menjawab why: mengapa produk dibuat dan untuk siapa.",
          "Scope menjawab what: apa fitur dan konten yang diperlukan.",
          "Scope lahir dari strategy."
        ]
      }
    ],
    "essayPoints": [
      "Urutan 5 elemen UX menurut Garrett wajib hafal.",
      "Sering ditanya mengapa Surface bukan tahap awal.",
      "Jelaskan tiap elemen dengan satu fungsi utama.",
      "Dualitas product as functionality vs information sering muncul sebagai pembeda konsep."
    ],
    "visuals": [
      "Diagram bertingkat 5 elemen UX menunjukkan bahwa desain tidak dimulai dari visual, tetapi dari tujuan dan kebutuhan user.",
      "Analogi rumah: Strategy = alasan bangun rumah, Scope = ruangan yang dibutuhkan, Structure = denah, Skeleton = susunan furnitur, Surface = cat dan tampilan akhir.",
      "Cara ingat urutan: Tujuan -> Fitur -> Alur -> Layout -> Visual."
    ],
    "keywords": [
      "Strategy",
      "Scope",
      "Structure",
      "Skeleton",
      "Surface",
      "functionality",
      "information"
    ]
  },
  {
    "week": 3,
    "title": "Week 3 - Detailed 5S / Elements of UX",
    "summary": "Pendalaman 5 plane UX, terutama subbagian di tiap plane seperti product objectives, user needs, functional requirements, content requirements, interaction design, information architecture, interface design, navigation design, information design, dan surface design.",
    "concepts": [
      "Strategy terdiri dari Product Objectives dan User Needs.",
      "User needs ditemukan melalui riset user, observasi, dan segmentasi.",
      "Scope terdiri dari Functional Requirements dan Content Requirements.",
      "Structure terdiri dari Interaction Design dan Information Architecture.",
      "Information Architecture dapat berbentuk hirarki, sekuensial, atau organik.",
      "Skeleton terdiri dari Interface Design, Navigation Design, dan Information Design.",
      "Tingkat fidelity desain: sketch -> wireframe -> mockup -> prototype.",
      "Surface mencakup layout, typography, color, imagery, dan visual identity."
    ],
    "experts": [],
    "comparisons": [
      {
        "title": "Product Objective vs User Needs",
        "points": [
          "Product Objective berasal dari tujuan organisasi atau bisnis.",
          "User Needs berasal dari kebutuhan pengguna.",
          "Strategy yang baik menyeimbangkan keduanya."
        ]
      },
      {
        "title": "Functional Requirements vs Content Requirements",
        "points": [
          "Functional requirements = fitur dan fungsi yang dilakukan user.",
          "Content requirements = informasi yang perlu tersedia agar user memahami produk.",
          "Rumus cepat: doing vs understanding."
        ]
      },
      {
        "title": "User Flow vs Sitemap",
        "points": [
          "User flow menunjukkan langkah user menyelesaikan tugas.",
          "Sitemap menunjukkan struktur halaman dan hubungan parent-child.",
          "User flow fokus perjalanan, sitemap fokus struktur."
        ]
      },
      {
        "title": "Sketch vs Wireframe vs Mockup vs Prototype",
        "points": [
          "Sketch = ide kasar awal.",
          "Wireframe = kerangka layout.",
          "Mockup = tampilan visual yang lebih realistis.",
          "Prototype = model interaktif yang mendekati produk akhir."
        ]
      }
    ],
    "essayPoints": [
      "Segmentasi user: demografis vs psikografis.",
      "Model IA: hirarki, sekuensial, organik wajib bisa dibedakan.",
      "Jenis navigation design seperti breadcrumb, dropdown, mega dropdown, dan multiple navigation sering ditanyakan.",
      "Perbedaan user flow dan sitemap sangat potensial keluar di essay."
    ],
    "visuals": [
      "User flow adalah peta perjalanan user lengkap dengan titik keputusan dan cabang ya/tidak.",
      "Sitemap adalah pohon halaman website dari umum ke detail.",
      "IA hirarki seperti pohon keluarga; sekuensial seperti langkah 1-2-3; organik seperti jaring laba-laba.",
      "Breadcrumb = jejak posisi user, dropdown = menu turun, mega dropdown = dropdown besar dengan banyak grup, multiple navigation = banyak jalur navigasi sekaligus.",
      "Fidelity desain meningkat dari sketsa sampai prototype."
    ],
    "keywords": [
      "User Needs",
      "Product Objective",
      "Functional Requirements",
      "Content Requirements",
      "Interaction Design",
      "IA",
      "User Flow",
      "Wireframe",
      "Prototype"
    ]
  },
  {
    "week": 4,
    "title": "Week 4 - UXD Process",
    "summary": "Membahas metodologi dan pendekatan proses dalam UXD: Waterfall, Agile, Lean UX, Modified Approach, serta hubungan Design Thinking, Lean Startup, dan Agile Development.",
    "concepts": [
      "Metodologi proyek penting untuk menentukan kapan dan bagaimana tim serta stakeholder terlibat.",
      "Langkah umum banyak proyek: Plan, Define, Design, Develop, Deploy, Extend.",
      "Waterfall bersifat linear, formal, dan penuh persetujuan antar fase.",
      "Agile bersifat iteratif, kolaboratif, dan adaptif terhadap perubahan.",
      "Lean UX menekankan validated learning, Build-Measure-Learn, dan pengurangan pemborosan.",
      "Modified approach menggabungkan struktur waterfall dan kelincahan agile.",
      "Design Thinking fokus mengeksplorasi masalah yang benar.",
      "Lean Startup fokus memvalidasi solusi dengan eksperimen dan MVP.",
      "Agile Development fokus membangun solusi dengan benar secara bertahap."
    ],
    "experts": [],
    "comparisons": [
      {
        "title": "Waterfall vs Agile",
        "points": [
          "Waterfall = linear, approval formal, sulit berubah.",
          "Agile = iteratif, feedback cepat, adaptif terhadap perubahan.",
          "Waterfall cocok untuk requirement stabil; Agile cocok untuk kebutuhan yang mudah berubah."
        ]
      },
      {
        "title": "Design Thinking vs Lean Startup vs Agile",
        "points": [
          "Design Thinking = menemukan masalah yang benar.",
          "Lean Startup = memvalidasi solusi yang dipercaya.",
          "Agile = membangun solusi dengan cara yang benar."
        ]
      },
      {
        "title": "MVP vs Full Product",
        "points": [
          "MVP fokus pada fitur inti yang layak dan dapat digunakan.",
          "Full product memiliki fitur lebih lengkap.",
          "MVP bukan produk jelek; MVP tetap harus functional, reliable, usable, dan good design."
        ]
      }
    ],
    "essayPoints": [
      "Perbedaan Waterfall dan Agile sangat potensial keluar.",
      "Prinsip Lean UX: validated learning, Build-Measure-Learn, MVP.",
      "Arti MVP yang benar sering ditanyakan karena sering disalahpahami.",
      "Hubungan Design Thinking, Lean Startup, dan Agile adalah inti besar materi.",
      "Contoh pivot Instagram dari Burbn menjadi Instagram perlu dipahami."
    ],
    "visuals": [
      "Diagram Waterfall memperlihatkan fase yang turun berurutan dengan persetujuan antar tahap.",
      "Diagram Agile memperlihatkan iterasi berulang dan release berkala.",
      "Loop Build-Measure-Learn menunjukkan bahwa pembelajaran tervalidasi lahir dari membangun, mengukur, lalu belajar.",
      "Diagram Design Thinking-Lean-Agile dapat diingat sebagai Masalah -> Eksperimen -> Delivery.",
      "Contoh kursi sederhana vs kursi kantor penuh fitur membantu membedakan MVP dan full product."
    ],
    "keywords": [
      "Waterfall",
      "Agile",
      "Lean UX",
      "Modified Approach",
      "Build-Measure-Learn",
      "MVP",
      "Design Thinking",
      "Lean Startup"
    ]
  },
  {
    "week": 5,
    "title": "Week 5 - Design Thinking",
    "summary": "Membahas definisi Design Thinking dari beberapa sumber, pola berpikir divergen dan konvergen, 5 tahap Design Thinking, human-centered design, atribut design thinker, proses non-linear, dan contoh Embrace Infant Warmer.",
    "concepts": [
      "Design Thinking adalah pendekatan pemecahan masalah yang berpusat pada manusia.",
      "Tim Brown menekankan irisan antara kebutuhan manusia, kemungkinan teknologi, dan kelayakan bisnis.",
      "Design Thinking cocok untuk masalah ill-defined atau belum jelas.",
      "Prinsip penting: diverge before you converge.",
      "5 tahap utama: Empathize, Define, Ideate, Prototype, Test.",
      "Design Thinking bersifat iteratif dan non-linear.",
      "Human-centered design memastikan solusi sesuai kebutuhan, kemampuan, dan pengalaman manusia.",
      "Atribut Design Thinking meliputi empati, kolaborasi, rasa ingin tahu, open-minded, tidak menghakimi, holistik, dan iteratif."
    ],
    "experts": [
      {
        "name": "Tim Brown (IDEO)",
        "simple": "Design Thinking menggunakan cara berpikir desainer untuk memenuhi kebutuhan manusia, memanfaatkan teknologi, dan menciptakan nilai bisnis.",
        "focus": "human + technology + business",
        "mnemonic": "Brown = manusia + teknologi + bisnis"
      },
      {
        "name": "Meinel & Leifer",
        "simple": "Design Thinking adalah metodologi human-centered yang mengintegrasikan desain, ilmu sosial, teknik, dan bisnis serta menekankan kolaborasi multidisiplin dan iterasi.",
        "focus": "human-centered, multidisiplin, iteratif",
        "mnemonic": "Meinel-Leifer = human + multidisciplinary + iteration"
      },
      {
        "name": "Stanford d.school",
        "simple": "Design Thinking adalah pendekatan creative problem solving menuju inovasi human-centered.",
        "focus": "creative problem solving + human-centered",
        "mnemonic": "Stanford = creative + human-centered"
      },
      {
        "name": "Interaction Design Foundation",
        "simple": "Design Thinking berangkat dari pemahaman mendalam terhadap orang yang dirancang, mengembangkan empati, dan mempertanyakan asumsi.",
        "focus": "empati dan mempertanyakan asumsi",
        "mnemonic": "IxDF = empati + tanya asumsi"
      }
    ],
    "comparisons": [
      {
        "title": "Divergent vs Convergent Thinking",
        "points": [
          "Divergent thinking membuka banyak kemungkinan, sudut pandang, dan ide.",
          "Convergent thinking menyaring, memilih, dan memfokuskan pilihan terbaik.",
          "Dalam Design Thinking, kita diverge dulu sebelum converge."
        ]
      },
      {
        "title": "Human-Centered vs Technology-Centered",
        "points": [
          "Human-centered dimulai dari kebutuhan, kemampuan, dan konteks manusia.",
          "Technology-centered dimulai dari apa yang bisa dibuat teknologi.",
          "Design Thinking mengutamakan manusia terlebih dahulu."
        ]
      },
      {
        "title": "Linear vs Non-linear Process",
        "points": [
          "Linear bergerak lurus dari awal ke akhir.",
          "Non-linear memungkinkan kembali ke tahap sebelumnya saat menemukan insight baru.",
          "Design Thinking adalah proses non-linear dan iteratif."
        ]
      }
    ],
    "essayPoints": [
      "Definisi Design Thinking dan 5 tahapnya sangat penting.",
      "Diverge before you converge sering ditanyakan sebagai konsep kunci.",
      "Mengapa Design Thinking disebut human-centered perlu bisa dijelaskan.",
      "Atribut design thinker dapat muncul sebagai soal definisi atau sebutkan beberapa karakter.",
      "Contoh Embrace Infant Warmer berguna untuk menjelaskan solusi human-centered."
    ],
    "visuals": [
      "Tiga lingkaran Tim Brown: feasibility, viability, desirability/usability bertemu menjadi design innovation.",
      "Double Diamond: diamond pertama mencari masalah yang tepat, diamond kedua mencari solusi yang tepat.",
      "Diagram 5 tahap Design Thinking diingat sebagai EDIPT: Empathize, Define, Ideate, Prototype, Test.",
      "Diagram non-linear menegaskan bahwa test dapat mengembalikan tim ke define atau ideate.",
      "Embrace Infant Warmer menunjukkan solusi sederhana, portabel, dan tepat guna berdasarkan kebutuhan nyata manusia."
    ],
    "keywords": [
      "Design Thinking",
      "Empathize",
      "Define",
      "Ideate",
      "Prototype",
      "Test",
      "human-centered",
      "Double Diamond"
    ]
  },
  {
    "week": 6,
    "title": "Week 6 - Belum ada PDF di data saat ini",
    "summary": "Week 6 belum diisi karena file PDF week 6 belum tersedia pada data yang Anda berikan. Tab ini sengaja disediakan agar struktur week 1-7 tetap lengkap.",
    "concepts": [
      "Unggah PDF week 6 agar materi, soal pilihan ganda, dan essay bisa dilengkapi.",
      "Sementara ini fokuskan latihan pada week 1-5 dan week 7 yang sudah tersedia lengkap."
    ],
    "experts": [],
    "comparisons": [],
    "essayPoints": [
      "Belum ada konten week 6."
    ],
    "visuals": [
      "Belum ada visual week 6."
    ],
    "keywords": [
      "Week 6 belum tersedia"
    ]
  },
  {
    "week": 7,
    "title": "Week 7 - Agile Development with Scrum Framework",
    "summary": "Membahas Agile Development, Agile Manifesto, 12 prinsip Agile, hubungan values-principles-practices, Scrum Framework, Scrum roles, artifacts, commitments, dan events utama.",
    "concepts": [
      "Agile adalah kemampuan merespons perubahan untuk berhasil dalam lingkungan yang tidak pasti.",
      "Agile menekankan individu dan interaksi, software yang bekerja, kolaborasi dengan klien, dan respons terhadap perubahan.",
      "Agile adalah mindset yang dijelaskan oleh values, dipandu principles, dan diwujudkan melalui practices.",
      "Scrum adalah framework, bukan metodologi atau teknik yang sangat rinci.",
      "Scrum Team terdiri dari Product Owner, Scrum Master, dan Developers.",
      "Scrum artifacts: Product Backlog, Sprint Backlog, Increment.",
      "Commitments: Product Goal, Sprint Goal, Definition of Done.",
      "Events utama: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.",
      "Scrum bersifat iterative dan incremental serta berbasis empirisme dan lean thinking."
    ],
    "experts": [],
    "comparisons": [
      {
        "title": "Agile vs Scrum",
        "points": [
          "Agile adalah mindset atau pendekatan yang adaptif.",
          "Scrum adalah framework untuk menjalankan kerja secara Agile.",
          "Rumus cepat: Agile = mindset, Scrum = kerangka kerja."
        ]
      },
      {
        "title": "Product Backlog vs Sprint Backlog vs Increment",
        "points": [
          "Product Backlog = seluruh pekerjaan prioritas produk.",
          "Sprint Backlog = item yang dipilih untuk sprint ini.",
          "Increment = hasil yang usable dan memenuhi Definition of Done."
        ]
      },
      {
        "title": "Sprint Review vs Sprint Retrospective",
        "points": [
          "Sprint Review fokus pada hasil produk dan feedback stakeholder.",
          "Sprint Retrospective fokus pada proses kerja tim dan perbaikannya.",
          "Review = produk, Retrospective = proses."
        ]
      }
    ],
    "essayPoints": [
      "4 nilai Agile Manifesto wajib hafal.",
      "Perbedaan Agile dan Scrum sering ditanyakan.",
      "3 roles, 3 artifacts, dan 4 events utama Scrum harus bisa disebutkan.",
      "Product Goal, Sprint Goal, dan Definition of Done perlu bisa dibedakan.",
      "Perbedaan Sprint Review dan Sprint Retrospective sangat potensial keluar sebagai essay."
    ],
    "visuals": [
      "Poster Agile Manifesto mudah diingat dengan pola: orang > tools, hasil > dokumen, kolaborasi > kontrak, adaptasi > rencana.",
      "Diagram mindset -> values -> principles -> practices menunjukkan Agile bukan sekadar tools atau ritual.",
      "Diagram Scrum cycle: Product Backlog -> Sprint Planning -> Sprint Backlog -> Sprint -> Daily Scrum -> Increment -> Review -> Retrospective.",
      "Board To Do - In Progress - Done membantu memvisualisasikan kemajuan Sprint Backlog.",
      "Retrospective visual: what worked well, what can be improved, how to improve."
    ],
    "keywords": [
      "Agile",
      "Scrum",
      "Product Owner",
      "Scrum Master",
      "Developers",
      "Product Backlog",
      "Sprint Backlog",
      "Increment",
      "Definition of Done"
    ]
  }
];

const MCQ_QUESTIONS = [
  {
    "id": "w1_mcq1",
    "week": 1,
    "question": "UX paling tepat didefinisikan sebagai...",
    "options": [
      "tampilan antarmuka produk",
      "keseluruhan pengalaman yang dirasakan user saat berinteraksi dengan produk",
      "kode frontend yang membuat website berjalan",
      "proses pengujian software"
    ],
    "answer": 1,
    "explanation": "UX mencakup pengalaman total, bukan hanya tampilan antarmuka.",
    "concept": "Definisi UX"
  },
  {
    "id": "w1_mcq2",
    "week": 1,
    "question": "UXD adalah...",
    "options": [
      "hasil akhir pengalaman pengguna",
      "proses merancang pengalaman pengguna yang baik",
      "sekumpulan warna dan ikon dalam aplikasi",
      "metode pengkodean antarmuka"
    ],
    "answer": 1,
    "explanation": "UXD adalah proses desain yang berfokus pada kebutuhan pengguna untuk menciptakan UX yang baik.",
    "concept": "Definisi UXD"
  },
  {
    "id": "w1_mcq3",
    "week": 1,
    "question": "UI paling berkaitan dengan...",
    "options": [
      "emosi pengguna setelah memakai produk",
      "semua aspek interaksi dengan perusahaan",
      "layout, warna, tombol, dan elemen visual",
      "strategi bisnis perusahaan"
    ],
    "answer": 2,
    "explanation": "UI berhubungan dengan tampilan antarmuka yang langsung dilihat dan digunakan user.",
    "concept": "Definisi UI"
  },
  {
    "id": "w1_mcq4",
    "week": 1,
    "question": "Pernyataan yang benar tentang hubungan UX dan UI adalah...",
    "options": [
      "UX adalah bagian dari UI",
      "UI dan UX sama persis",
      "UI adalah bagian dari UX",
      "UX hanya berlaku pada aplikasi mobile"
    ],
    "answer": 2,
    "explanation": "Materi menegaskan UI merupakan bagian dari UX, bukan sebaliknya.",
    "concept": "UX vs UI"
  },
  {
    "id": "w1_mcq5",
    "week": 1,
    "question": "Contoh cangkir lucu tetapi tidak nyaman dipakai menunjukkan bahwa...",
    "options": [
      "produk tidak punya UI",
      "UX selalu lebih mudah diukur daripada UI",
      "UI yang menarik belum tentu UX-nya baik",
      "UI tidak memengaruhi UX"
    ],
    "answer": 2,
    "explanation": "Contoh ini dipakai untuk menjelaskan bahwa tampilan bagus tidak menjamin pengalaman penggunaan yang baik.",
    "concept": "Visual UX vs UI"
  },
  {
    "id": "w1_mcq6",
    "week": 1,
    "question": "Ahli yang mendefinisikan UX sebagai semua aspek interaksi end-user dengan perusahaan, layanan, dan produknya adalah...",
    "options": [
      "Jakob Nielsen",
      "Donald Norman",
      "ISO 9241-210",
      "Jesse James Garrett"
    ],
    "answer": 1,
    "explanation": "Donald Norman memberi definisi paling luas tentang UX.",
    "concept": "Ahli UX"
  },
  {
    "id": "w1_mcq7",
    "week": 1,
    "question": "Definisi UX dari ISO 9241-210 menekankan...",
    "options": [
      "persepsi dan respons terhadap penggunaan atau ekspektasi penggunaan",
      "fungsi dan struktur data",
      "visual identity dan branding",
      "kecepatan coding"
    ],
    "answer": 0,
    "explanation": "ISO menekankan persepsi dan respons yang timbul dari penggunaan atau harapan penggunaan produk.",
    "concept": "Ahli UX"
  },
  {
    "id": "w1_mcq8",
    "week": 1,
    "question": "Hartson dan Pyla menonjolkan unsur berikut dalam UX, kecuali...",
    "options": [
      "konteks penggunaan",
      "memori setelah interaksi",
      "usefulness",
      "kontrak bisnis"
    ],
    "answer": 3,
    "explanation": "Hartson dan Pyla membahas dampak, konteks, usefulness, usability, emosi, dan memori; bukan kontrak bisnis.",
    "concept": "Ahli UX"
  },
  {
    "id": "w1_mcq9",
    "week": 1,
    "question": "Tujuan utama UX menurut materi adalah...",
    "options": [
      "membuat user sekadar senang",
      "membuat tampilan selalu mewah",
      "membantu user menyelesaikan tugas secara efektif",
      "mengurangi jumlah tombol"
    ],
    "answer": 2,
    "explanation": "Materi menekankan UX bukan hanya membuat user happy, tetapi membuat pekerjaan user lebih efektif.",
    "concept": "Tujuan UX"
  },
  {
    "id": "w1_mcq10",
    "week": 1,
    "question": "Tahap umum UXD process yang benar adalah...",
    "options": [
      "Analyze, Design, Implement, Evaluate",
      "Plan, Build, Market, Sell",
      "Research, Test, Launch, Close",
      "Design, Deploy, Define, Extend"
    ],
    "answer": 0,
    "explanation": "Lifecycle UXD di materi diringkas sebagai Analyze, Design, Implement, Evaluate.",
    "concept": "ADIE"
  },
  {
    "id": "w1_mcq11",
    "week": 1,
    "question": "Usability paling tepat dipahami sebagai...",
    "options": [
      "kemudahan produk untuk digunakan",
      "warna produk yang menarik",
      "nama brand yang mudah diingat",
      "jumlah fitur dalam aplikasi"
    ],
    "answer": 0,
    "explanation": "Usability adalah tingkat kemudahan penggunaan, dan merupakan salah satu faktor pembentuk UX.",
    "concept": "Usability"
  },
  {
    "id": "w1_mcq12",
    "week": 1,
    "question": "Perbedaan paling inti antara UX dan UXD adalah...",
    "options": [
      "UX adalah proses, UXD adalah output visual",
      "UX adalah hasil pengalaman, UXD adalah proses merancang pengalaman",
      "UX adalah coding backend, UXD adalah coding frontend",
      "UX dan UXD sama"
    ],
    "answer": 1,
    "explanation": "Rumus cepat yang dipakai di materi: UX = hasil pengalaman, UXD = proses pembuatannya.",
    "concept": "UX vs UXD"
  },
  {
    "id": "w2_mcq1",
    "week": 2,
    "question": "Urutan 5 elemen UX menurut Jesse James Garrett adalah...",
    "options": [
      "Surface, Skeleton, Structure, Scope, Strategy",
      "Strategy, Scope, Structure, Skeleton, Surface",
      "Strategy, Structure, Scope, Surface, Skeleton",
      "Scope, Strategy, Skeleton, Structure, Surface"
    ],
    "answer": 1,
    "explanation": "Urutan yang benar bergerak dari abstrak ke konkret: Strategy, Scope, Structure, Skeleton, Surface.",
    "concept": "5 elemen UX"
  },
  {
    "id": "w2_mcq2",
    "week": 2,
    "question": "Elemen yang membahas tujuan produk dan kebutuhan pengguna adalah...",
    "options": [
      "Scope",
      "Structure",
      "Strategy",
      "Surface"
    ],
    "answer": 2,
    "explanation": "Strategy adalah fondasi yang membahas tujuan produk dan kebutuhan user.",
    "concept": "Strategy"
  },
  {
    "id": "w2_mcq3",
    "week": 2,
    "question": "Elemen yang menentukan fitur dan konten yang harus ada adalah...",
    "options": [
      "Scope",
      "Surface",
      "Skeleton",
      "Strategy"
    ],
    "answer": 0,
    "explanation": "Scope menerjemahkan strategy ke dalam kebutuhan fitur dan konten.",
    "concept": "Scope"
  },
  {
    "id": "w2_mcq4",
    "week": 2,
    "question": "Elemen yang mengatur hubungan antarbagi an sistem dan alur navigasi adalah...",
    "options": [
      "Surface",
      "Structure",
      "Scope",
      "Strategy"
    ],
    "answer": 1,
    "explanation": "Structure berbicara tentang hubungan, alur, dan pengorganisasian sistem.",
    "concept": "Structure"
  },
  {
    "id": "w2_mcq5",
    "week": 2,
    "question": "Elemen yang fokus pada susunan elemen di satu layar adalah...",
    "options": [
      "Skeleton",
      "Scope",
      "Strategy",
      "Structure"
    ],
    "answer": 0,
    "explanation": "Skeleton mengatur layout elemen interface pada layar.",
    "concept": "Skeleton"
  },
  {
    "id": "w2_mcq6",
    "week": 2,
    "question": "Surface paling tepat dipahami sebagai...",
    "options": [
      "struktur logika navigasi",
      "fitur yang tersedia",
      "tampilan visual akhir yang dilihat user",
      "tujuan bisnis utama"
    ],
    "answer": 2,
    "explanation": "Surface adalah lapisan visual/sensorik yang tampak di permukaan.",
    "concept": "Surface"
  },
  {
    "id": "w2_mcq7",
    "week": 2,
    "question": "Dualitas product as functionality berarti...",
    "options": [
      "produk dilihat sebagai alat untuk melakukan tugas",
      "produk hanya berisi teks",
      "produk hanya menampilkan warna",
      "produk fokus pada kontrak bisnis"
    ],
    "answer": 0,
    "explanation": "Functionality menekankan apa yang dapat dilakukan pengguna dengan produk.",
    "concept": "Functionality"
  },
  {
    "id": "w2_mcq8",
    "week": 2,
    "question": "Dualitas product as information berarti...",
    "options": [
      "produk dilihat sebagai pembawa informasi yang perlu dipahami",
      "produk hanya berisi fitur teknis",
      "produk tidak butuh konten",
      "produk hanya untuk admin"
    ],
    "answer": 0,
    "explanation": "Information menekankan apa yang harus dipahami user dari produk.",
    "concept": "Information"
  },
  {
    "id": "w2_mcq9",
    "week": 2,
    "question": "Mengapa Surface tidak boleh dirancang lebih dulu?",
    "options": [
      "karena Surface tidak penting",
      "karena visual harus ditopang Strategy, Scope, Structure, dan Skeleton yang benar",
      "karena Surface hanya untuk developer",
      "karena Surface selalu sama di semua produk"
    ],
    "answer": 1,
    "explanation": "Materi menekankan tampilan yang baik harus ditopang fondasi konsep dan struktur yang benar.",
    "concept": "Hubungan antar plane"
  },
  {
    "id": "w2_mcq10",
    "week": 2,
    "question": "Pernyataan yang paling tepat tentang 5 elemen UX adalah...",
    "options": [
      "bergerak dari konkret ke abstrak",
      "bergerak dari abstrak ke konkret",
      "semuanya hanya berisi visual",
      "semuanya hanya berisi coding"
    ],
    "answer": 1,
    "explanation": "Diagram Garrett menunjukkan pergerakan dari aspek paling abstrak ke paling konkret.",
    "concept": "Abstrak ke konkret"
  },
  {
    "id": "w3_mcq1",
    "week": 3,
    "question": "Dua bagian utama Strategy Plane adalah...",
    "options": [
      "Product Objective dan User Needs",
      "Wireframe dan Prototype",
      "Product Backlog dan Sprint Backlog",
      "Function dan Content"
    ],
    "answer": 0,
    "explanation": "Strategy Plane terdiri dari Product Objective dan User Needs.",
    "concept": "Strategy plane"
  },
  {
    "id": "w3_mcq2",
    "week": 3,
    "question": "Product Objective berasal dari...",
    "options": [
      "kebutuhan pengguna",
      "tujuan organisasi atau pembuat produk",
      "struktur navigasi website",
      "hasil usability test"
    ],
    "answer": 1,
    "explanation": "Product Objective adalah tujuan dari sisi organisasi/bisnis.",
    "concept": "Product Objective"
  },
  {
    "id": "w3_mcq3",
    "week": 3,
    "question": "Segmentasi user berdasarkan usia, pendidikan, pendapatan termasuk...",
    "options": [
      "psikografis",
      "demografis",
      "behavioral",
      "navigasional"
    ],
    "answer": 1,
    "explanation": "Usia, pendidikan, dan pendapatan adalah contoh data demografis.",
    "concept": "Segmentasi user"
  },
  {
    "id": "w3_mcq4",
    "week": 3,
    "question": "Yang termasuk profil psikografis adalah...",
    "options": [
      "usia 20 tahun",
      "status menikah",
      "persepsi dan sikap terhadap produk",
      "pendapatan per bulan"
    ],
    "answer": 2,
    "explanation": "Psikografis berkaitan dengan sikap, persepsi, dan pandangan.",
    "concept": "Psikografis"
  },
  {
    "id": "w3_mcq5",
    "week": 3,
    "question": "Scope Plane terdiri dari...",
    "options": [
      "Interaction Design dan IA",
      "Functional Requirements dan Content Requirements",
      "Sketch dan Wireframe",
      "Layout dan Typography"
    ],
    "answer": 1,
    "explanation": "Scope dibagi menjadi kebutuhan fitur/fungsi dan kebutuhan konten/informasi.",
    "concept": "Scope plane"
  },
  {
    "id": "w3_mcq6",
    "week": 3,
    "question": "Interaction Design berasal dari...",
    "options": [
      "content requirements",
      "functional requirements",
      "visual identity",
      "market research"
    ],
    "answer": 1,
    "explanation": "Interaction Design lahir dari kebutuhan fungsi dan mengatur bagaimana user berinteraksi.",
    "concept": "Interaction Design"
  },
  {
    "id": "w3_mcq7",
    "week": 3,
    "question": "Information Architecture paling tepat adalah...",
    "options": [
      "pengaturan elemen visual warna",
      "cara mengatur, mengelompokkan, memberi label, dan menavigasikan konten",
      "daftar sprint dalam Scrum",
      "cara menghitung waktu proyek"
    ],
    "answer": 1,
    "explanation": "IA berfokus pada pengorganisasian konten agar mudah dipahami.",
    "concept": "Information Architecture"
  },
  {
    "id": "w3_mcq8",
    "week": 3,
    "question": "Model IA yang berbentuk pohon dari umum ke khusus adalah...",
    "options": [
      "organik",
      "sekuensial",
      "hierarki",
      "iteratif"
    ],
    "answer": 2,
    "explanation": "Hirarki digambarkan seperti pohon bercabang.",
    "concept": "Model IA"
  },
  {
    "id": "w3_mcq9",
    "week": 3,
    "question": "Model IA yang menampilkan urutan langkah 1-2-3 cocok disebut...",
    "options": [
      "sekuensial",
      "organik",
      "hierarki",
      "chaotic"
    ],
    "answer": 0,
    "explanation": "Sekuensial cocok untuk proses bertahap seperti checkout atau wizard.",
    "concept": "Model IA"
  },
  {
    "id": "w3_mcq10",
    "week": 3,
    "question": "User flow berbeda dengan sitemap karena...",
    "options": [
      "user flow menunjukkan alur tugas user, sitemap menunjukkan struktur halaman",
      "user flow hanya untuk admin",
      "sitemap berisi warna visual",
      "keduanya sama"
    ],
    "answer": 0,
    "explanation": "User flow fokus pada perjalanan user; sitemap fokus pada struktur halaman.",
    "concept": "User flow vs sitemap"
  },
  {
    "id": "w3_mcq11",
    "week": 3,
    "question": "Urutan fidelity desain dari yang paling rendah ke paling tinggi adalah...",
    "options": [
      "Prototype, Mockup, Wireframe, Sketch",
      "Sketch, Wireframe, Mockup, Prototype",
      "Wireframe, Sketch, Prototype, Mockup",
      "Mockup, Prototype, Sketch, Wireframe"
    ],
    "answer": 1,
    "explanation": "Materi menampilkan urutan sketch -> wireframe -> mockup -> prototype.",
    "concept": "Fidelity"
  },
  {
    "id": "w3_mcq12",
    "week": 3,
    "question": "Breadcrumb navigation berfungsi utama untuk...",
    "options": [
      "menunjukkan posisi user dalam hierarki",
      "mengacak soal ujian",
      "memperbesar warna visual",
      "menyimpan database"
    ],
    "answer": 0,
    "explanation": "Breadcrumb membantu user tahu sedang berada di mana dan bagaimana kembali ke level atas.",
    "concept": "Navigation design"
  },
  {
    "id": "w3_mcq13",
    "week": 3,
    "question": "Mega dropdown cocok dipakai ketika...",
    "options": [
      "opsi sedikit sekali",
      "pilihan sangat banyak dan perlu dikelompokkan",
      "website tidak punya kategori",
      "hanya ada satu halaman"
    ],
    "answer": 1,
    "explanation": "Mega dropdown dipakai ketika pilihan banyak dan butuh pengelompokan yang jelas.",
    "concept": "Mega dropdown"
  },
  {
    "id": "w3_mcq14",
    "week": 3,
    "question": "Surface Plane mencakup komponen berikut, kecuali...",
    "options": [
      "typography",
      "color",
      "imagery",
      "product backlog"
    ],
    "answer": 3,
    "explanation": "Product backlog milik Scrum, bukan Surface Plane. Surface berisi layout, typography, color, imagery, visual identity.",
    "concept": "Surface plane"
  },
  {
    "id": "w4_mcq1",
    "week": 4,
    "question": "Mengapa metodologi proyek penting dalam UXD?",
    "options": [
      "karena menentukan warna website",
      "karena membantu memahami kapan dan bagaimana terlibat dalam proyek",
      "karena menggantikan riset user",
      "karena menghapus kebutuhan stakeholder"
    ],
    "answer": 1,
    "explanation": "Metodologi memengaruhi kapan Anda terlibat, bagaimana tim bekerja, dan bagaimana stakeholder dilibatkan.",
    "concept": "Metodologi"
  },
  {
    "id": "w4_mcq2",
    "week": 4,
    "question": "Urutan langkah umum proyek yang dibahas adalah...",
    "options": [
      "Plan, Define, Design, Develop, Deploy, Extend",
      "Define, Plan, Deploy, Design, Test, Close",
      "Research, Build, Sell, Extend",
      "Plan, Market, Design, Implement"
    ],
    "answer": 0,
    "explanation": "Materi merangkum banyak proyek dalam langkah Plan-Define-Design-Develop-Deploy-Extend.",
    "concept": "Langkah umum proyek"
  },
  {
    "id": "w4_mcq3",
    "week": 4,
    "question": "Ciri paling kuat dari Waterfall adalah...",
    "options": [
      "iteratif dan adaptif",
      "linear dan butuh approval antar fase",
      "hanya cocok untuk startup",
      "tanpa dokumentasi"
    ],
    "answer": 1,
    "explanation": "Waterfall bersifat linear dan formal, dengan persetujuan sebelum masuk ke fase berikutnya.",
    "concept": "Waterfall"
  },
  {
    "id": "w4_mcq4",
    "week": 4,
    "question": "Kelemahan utama Waterfall adalah...",
    "options": [
      "terlalu banyak kolaborasi",
      "sulit menyesuaikan perubahan requirement",
      "tidak bisa membuat dokumentasi",
      "tidak punya fase define"
    ],
    "answer": 1,
    "explanation": "Waterfall mengasumsikan requirement stabil sejak awal sehingga perubahan bisa mengacaukan rencana.",
    "concept": "Kelemahan Waterfall"
  },
  {
    "id": "w4_mcq5",
    "week": 4,
    "question": "Agile lebih menekankan...",
    "options": [
      "persetujuan formal berlapis",
      "kolaborasi cepat dan adaptasi terhadap perubahan",
      "dokumentasi setebal mungkin",
      "menghindari feedback stakeholder"
    ],
    "answer": 1,
    "explanation": "Agile mengutamakan kolaborasi, iterasi cepat, dan kemampuan merespons perubahan.",
    "concept": "Agile"
  },
  {
    "id": "w4_mcq6",
    "week": 4,
    "question": "Lean UX cocok untuk kondisi...",
    "options": [
      "requirement sangat stabil dan pasti",
      "ketidakpastian tinggi sehingga perlu validasi cepat",
      "tim tanpa user",
      "proyek tanpa eksperimen"
    ],
    "answer": 1,
    "explanation": "Lean UX cocok ketika banyak asumsi belum tervalidasi dan pemborosan harus dikurangi.",
    "concept": "Lean UX"
  },
  {
    "id": "w4_mcq7",
    "week": 4,
    "question": "Siklus inti Lean UX / Lean Startup adalah...",
    "options": [
      "Test-Define-Release",
      "Build-Measure-Learn",
      "Research-Design-Code",
      "Plan-Approve-Launch"
    ],
    "answer": 1,
    "explanation": "BML adalah loop utama pembelajaran tervalidasi.",
    "concept": "BML"
  },
  {
    "id": "w4_mcq8",
    "week": 4,
    "question": "Pernyataan yang benar tentang MVP adalah...",
    "options": [
      "MVP adalah produk jelek yang asal jadi",
      "MVP hanya boleh memiliki tampilan buruk",
      "MVP harus tetap functional, reliable, usable, dan good design pada fitur inti",
      "MVP berarti full product dengan semua fitur"
    ],
    "answer": 2,
    "explanation": "Materi menekankan MVP harus layak dan bisa digunakan, bukan asal setengah jadi.",
    "concept": "MVP"
  },
  {
    "id": "w4_mcq9",
    "week": 4,
    "question": "Design Thinking dalam kombinasi DT-Lean-Agile berfokus pada...",
    "options": [
      "membangun solusi dengan sprint",
      "menemukan masalah yang benar",
      "mengelola product backlog",
      "mengganti semua dokumentasi"
    ],
    "answer": 1,
    "explanation": "Design Thinking digunakan untuk mengeksplorasi dan menemukan problem yang benar.",
    "concept": "DT-Lean-Agile"
  },
  {
    "id": "w4_mcq10",
    "week": 4,
    "question": "Lean Startup berfokus pada...",
    "options": [
      "menguji asumsi dan memvalidasi solusi",
      "membuat sitemap",
      "memilih tipografi",
      "menghapus semua prototipe"
    ],
    "answer": 0,
    "explanation": "Lean Startup adalah framework untuk menguji apa yang kita percaya dan belajar ke arah hasil yang benar.",
    "concept": "Lean Startup"
  },
  {
    "id": "w4_mcq11",
    "week": 4,
    "question": "Agile Development dalam kombinasi ini berfokus pada...",
    "options": [
      "mencari masalah",
      "membuat persona",
      "membangun solusi dengan benar secara adaptif",
      "menulis kontrak"
    ],
    "answer": 2,
    "explanation": "Agile Development fokus pada building the thing right.",
    "concept": "Agile Development"
  },
  {
    "id": "w4_mcq12",
    "week": 4,
    "question": "Kasus Burbn menjadi Instagram menunjukkan...",
    "options": [
      "Waterfall murni",
      "pivot menuju nilai inti yang paling disukai user",
      "bahwa semua fitur harus dipertahankan",
      "MVP selalu gagal"
    ],
    "answer": 1,
    "explanation": "Contoh Instagram menunjukkan pentingnya memotong fitur dan fokus ke core value berdasarkan respons user.",
    "concept": "Pivot / Instagram"
  },
  {
    "id": "w5_mcq1",
    "week": 5,
    "question": "Design Thinking paling tepat dipahami sebagai...",
    "options": [
      "metode pengkodean backend",
      "pendekatan pemecahan masalah yang berpusat pada manusia",
      "daftar fitur website",
      "framework Scrum"
    ],
    "answer": 1,
    "explanation": "Design Thinking adalah pendekatan creative problem solving yang human-centered.",
    "concept": "Definisi DT"
  },
  {
    "id": "w5_mcq2",
    "week": 5,
    "question": "Menurut Tim Brown, inovasi dalam Design Thinking berada pada irisan...",
    "options": [
      "warna, tipografi, layout",
      "manusia, teknologi, dan bisnis",
      "UI, coding, marketing",
      "testing, coding, deployment"
    ],
    "answer": 1,
    "explanation": "Tim Brown menekankan human values, technology feasibility, dan business viability.",
    "concept": "Tim Brown"
  },
  {
    "id": "w5_mcq3",
    "week": 5,
    "question": "Design Thinking cocok digunakan untuk masalah yang...",
    "options": [
      "sangat jelas dan linear",
      "ill-defined atau belum jelas",
      "hanya bersifat matematis pasti",
      "tidak melibatkan manusia"
    ],
    "answer": 1,
    "explanation": "Materi menyebut Design Thinking berguna untuk masalah ill-defined atau unknown.",
    "concept": "Ill-defined problem"
  },
  {
    "id": "w5_mcq4",
    "week": 5,
    "question": "Prinsip diverge before you converge berarti...",
    "options": [
      "langsung memilih satu ide pertama",
      "membuka banyak kemungkinan dulu sebelum menyaring",
      "menghindari brainstorming",
      "fokus ke coding sejak awal"
    ],
    "answer": 1,
    "explanation": "Kita perlu membuka opsi sebanyak mungkin sebelum memilih alternatif terbaik.",
    "concept": "Diverge-converge"
  },
  {
    "id": "w5_mcq5",
    "week": 5,
    "question": "Urutan 5 tahap Design Thinking yang benar adalah...",
    "options": [
      "Empathize, Define, Ideate, Prototype, Test",
      "Define, Empathize, Test, Ideate, Prototype",
      "Ideate, Prototype, Define, Test, Empathize",
      "Empathize, Ideate, Define, Test, Prototype"
    ],
    "answer": 0,
    "explanation": "Urutan yang benar adalah EDIPT.",
    "concept": "Tahap DT"
  },
  {
    "id": "w5_mcq6",
    "week": 5,
    "question": "Tahap Define bertujuan untuk...",
    "options": [
      "menguji solusi akhir",
      "memahami user secara mendalam",
      "merumuskan masalah yang tepat",
      "membuat backlog sprint"
    ],
    "answer": 2,
    "explanation": "Define adalah tahap membingkai masalah inti berdasarkan insight dari empathize.",
    "concept": "Define"
  },
  {
    "id": "w5_mcq7",
    "week": 5,
    "question": "Tahap Ideate bertujuan untuk...",
    "options": [
      "menghasilkan banyak kemungkinan solusi",
      "menentukan kualitas increment",
      "menguji software yang sudah jadi",
      "menutup eksplorasi"
    ],
    "answer": 0,
    "explanation": "Ideate adalah tahap menghasilkan ide seluas mungkin.",
    "concept": "Ideate"
  },
  {
    "id": "w5_mcq8",
    "week": 5,
    "question": "Mengapa Design Thinking disebut non-linear?",
    "options": [
      "karena tidak punya tahap sama sekali",
      "karena hasil dari satu tahap bisa membuat tim kembali ke tahap sebelumnya",
      "karena tidak boleh diuji",
      "karena selalu berakhir di prototype"
    ],
    "answer": 1,
    "explanation": "Design Thinking memungkinkan pengulangan dan redefinisi masalah berdasarkan insight baru.",
    "concept": "Non-linear"
  },
  {
    "id": "w5_mcq9",
    "week": 5,
    "question": "Human-Centered Design menekankan bahwa desain harus...",
    "options": [
      "memenuhi kebutuhan dan kemampuan manusia",
      "selalu mahal",
      "lebih fokus pada teknologi daripada manusia",
      "hanya cantik secara visual"
    ],
    "answer": 0,
    "explanation": "HCD memastikan solusi sesuai kebutuhan, kemampuan, dan pengalaman manusia.",
    "concept": "HCD"
  },
  {
    "id": "w5_mcq10",
    "week": 5,
    "question": "Yang termasuk atribut Design Thinking adalah...",
    "options": [
      "tertutup pada ide baru",
      "tidak menghakimi dan open-minded",
      "menghindari kolaborasi",
      "mengutamakan asumsi desainer"
    ],
    "answer": 1,
    "explanation": "Atribut DT mencakup empati, open-minded, tidak menghakimi, kolaboratif, dan lain-lain.",
    "concept": "Atribut DT"
  },
  {
    "id": "w5_mcq11",
    "week": 5,
    "question": "Contoh Embrace Infant Warmer menunjukkan...",
    "options": [
      "solusi human-centered yang sederhana dan tepat guna",
      "bahwa semua masalah perlu inkubator mahal",
      "bahwa user research tidak perlu",
      "bahwa tampilan visual lebih penting dari fungsi"
    ],
    "answer": 0,
    "explanation": "Contoh ini menunjukkan solusi yang memahami konteks dan kebutuhan nyata manusia.",
    "concept": "Embrace Infant Warmer"
  },
  {
    "id": "w5_mcq12",
    "week": 5,
    "question": "Interaction Design Foundation menekankan bahwa Design Thinking membantu...",
    "options": [
      "mengembangkan empati dan mempertanyakan asumsi",
      "menghapus prototipe",
      "membuat kontrak",
      "menghindari eksperimen"
    ],
    "answer": 0,
    "explanation": "IxDF menekankan empati dan mempertanyakan masalah, asumsi, serta implikasinya.",
    "concept": "IxDF"
  },
  {
    "id": "w7_mcq1",
    "week": 7,
    "question": "Agile Development adalah...",
    "options": [
      "pendekatan linear dengan approval formal",
      "kemampuan menciptakan dan merespons perubahan dalam kondisi tidak pasti",
      "metode visual design",
      "jenis navigation design"
    ],
    "answer": 1,
    "explanation": "Definisi Agile menekankan kemampuan merespons perubahan dalam lingkungan tidak pasti.",
    "concept": "Definisi Agile"
  },
  {
    "id": "w7_mcq2",
    "week": 7,
    "question": "Nilai Agile Manifesto yang benar adalah...",
    "options": [
      "proses dan tools lebih penting dari individu dan interaksi",
      "software yang bekerja lebih penting daripada dokumentasi menyeluruh",
      "negosiasi kontrak lebih penting daripada kolaborasi klien",
      "mengikuti rencana lebih penting daripada perubahan"
    ],
    "answer": 1,
    "explanation": "Salah satu nilai utama Agile adalah working software over comprehensive documentation.",
    "concept": "Agile Manifesto"
  },
  {
    "id": "w7_mcq3",
    "week": 7,
    "question": "Agile dipahami sebagai pola pikir yang ditentukan oleh...",
    "options": [
      "warna dan layout",
      "values, principles, lalu diwujudkan practices",
      "database dan hosting",
      "regulasi kampus"
    ],
    "answer": 1,
    "explanation": "Slide menunjukkan alur Agile Mindset -> 4 Values -> 12 Principles -> Practices.",
    "concept": "Mindset-values-principles-practices"
  },
  {
    "id": "w7_mcq4",
    "week": 7,
    "question": "Scrum adalah...",
    "options": [
      "metodologi yang sangat detail dan kaku",
      "framework untuk menangani masalah kompleks adaptif sambil menghasilkan value",
      "bahasa pemrograman",
      "jenis diagram IA"
    ],
    "answer": 1,
    "explanation": "Scrum adalah framework, bukan proses, teknik, atau metodologi yang super rinci.",
    "concept": "Scrum"
  },
  {
    "id": "w7_mcq5",
    "week": 7,
    "question": "Karakter Scrum yang benar adalah...",
    "options": [
      "berat, rumit dipahami, mudah dikuasai",
      "lightweight, simple to understand, difficult to master",
      "hanya untuk tim besar",
      "tidak iteratif"
    ],
    "answer": 1,
    "explanation": "Slide menyebut Scrum ringan, mudah dipahami, tetapi sulit dikuasai dengan baik.",
    "concept": "Sifat Scrum"
  },
  {
    "id": "w7_mcq6",
    "week": 7,
    "question": "Landasan Scrum meliputi...",
    "options": [
      "empirisme dan lean thinking",
      "sitemap dan wireframe",
      "double diamond dan MVP",
      "hanya kontrak formal"
    ],
    "answer": 0,
    "explanation": "Scrum didasarkan pada empirisme dan lean thinking.",
    "concept": "Landasan Scrum"
  },
  {
    "id": "w7_mcq7",
    "week": 7,
    "question": "Scrum Team terdiri dari...",
    "options": [
      "CEO, designer, tester",
      "Product Owner, Scrum Master, Developers",
      "Researcher, architect, analyst",
      "Client, vendor, observer"
    ],
    "answer": 1,
    "explanation": "Tiga role inti Scrum Team adalah Product Owner, Scrum Master, dan Developers.",
    "concept": "Scrum roles"
  },
  {
    "id": "w7_mcq8",
    "week": 7,
    "question": "Tanggung jawab utama Product Owner adalah...",
    "options": [
      "menulis semua kode",
      "mengelola Product Backlog dan prioritas produk",
      "menggantikan semua stakeholder",
      "menjalankan Daily Scrum sendiri"
    ],
    "answer": 1,
    "explanation": "PO bertanggung jawab pada Product Goal, backlog item clarity, ordering, dan transparency.",
    "concept": "Product Owner"
  },
  {
    "id": "w7_mcq9",
    "week": 7,
    "question": "Peran utama Scrum Master adalah...",
    "options": [
      "menjadi atasan developer",
      "menjamin Scrum dipahami dan membantu efektivitas tim",
      "mengatur desain visual",
      "menjadi satu-satunya penentu backlog"
    ],
    "answer": 1,
    "explanation": "Scrum Master adalah fasilitator dan penjaga efektivitas Scrum, bukan bos tim.",
    "concept": "Scrum Master"
  },
  {
    "id": "w7_mcq10",
    "week": 7,
    "question": "Product Backlog paling tepat adalah...",
    "options": [
      "hasil jadi sprint",
      "daftar prioritas semua pekerjaan yang dibutuhkan produk",
      "daftar absen daily scrum",
      "standar kualitas selesai"
    ],
    "answer": 1,
    "explanation": "Product Backlog adalah daftar terurut pekerjaan, fitur, atau item yang dibutuhkan produk.",
    "concept": "Product Backlog"
  },
  {
    "id": "w7_mcq11",
    "week": 7,
    "question": "Sprint Goal adalah...",
    "options": [
      "tujuan jangka panjang produk",
      "satu-satunya tujuan utama sprint",
      "daftar semua pekerjaan produk",
      "standar kualitas increment"
    ],
    "answer": 1,
    "explanation": "Sprint Goal adalah komitmen developers untuk satu sprint.",
    "concept": "Sprint Goal"
  },
  {
    "id": "w7_mcq12",
    "week": 7,
    "question": "Increment hanya dianggap sah jika...",
    "options": [
      "ditulis di sticky notes",
      "memenuhi Definition of Done",
      "disetujui satu orang",
      "belum usable"
    ],
    "answer": 1,
    "explanation": "Increment harus memenuhi Definition of Done dan usable.",
    "concept": "Increment / DoD"
  },
  {
    "id": "w7_mcq13",
    "week": 7,
    "question": "Daily Scrum bertujuan untuk...",
    "options": [
      "memberi feedback stakeholder terhadap produk akhir",
      "memeriksa kemajuan dan menyesuaikan rencana harian sprint",
      "membuat kontrak baru",
      "menentukan Product Goal"
    ],
    "answer": 1,
    "explanation": "Daily Scrum adalah pertemuan harian 15 menit untuk memeriksa progres dan menyesuaikan Sprint Backlog.",
    "concept": "Daily Scrum"
  },
  {
    "id": "w7_mcq14",
    "week": 7,
    "question": "Perbedaan Sprint Review dan Sprint Retrospective adalah...",
    "options": [
      "Review fokus pada proses, Retrospective fokus pada produk",
      "Review fokus pada hasil produk dan feedback stakeholder, Retrospective fokus pada proses kerja tim",
      "keduanya sama",
      "Review selalu sebelum Daily Scrum"
    ],
    "answer": 1,
    "explanation": "Review = produk/hasil, Retrospective = proses/tim.",
    "concept": "Review vs Retrospective"
  }
];

const ESSAY_QUESTIONS = [
  {
    "id": "w1_e1",
    "week": 1,
    "question": "Jelaskan perbedaan UX, UXD, dan UI.",
    "keyPoints": [
      "UX = pengalaman total pengguna",
      "UXD = proses merancang pengalaman",
      "UI = tampilan antarmuka",
      "UI adalah bagian dari UX"
    ],
    "shortAnswer": "UX adalah pengalaman total pengguna, UXD adalah proses merancang pengalaman itu, sedangkan UI adalah tampilan antarmuka yang dipakai user untuk berinteraksi.",
    "longAnswer": "UX adalah keseluruhan pengalaman yang dirasakan pengguna ketika berinteraksi dengan produk atau sistem, termasuk persepsi, emosi, kemudahan penggunaan, dan manfaat. UXD adalah proses perancangan yang berfokus pada kebutuhan pengguna untuk menciptakan pengalaman yang baik dan efektif. UI adalah tampilan antarmuka seperti layout, warna, ikon, tombol, dan elemen visual lain yang membantu pengguna berinteraksi. UI merupakan bagian dari UX, tetapi UX memiliki cakupan yang lebih luas daripada UI.",
    "requiredKeywords": [
      "pengalaman pengguna",
      "proses perancangan",
      "tampilan antarmuka",
      "UI bagian dari UX"
    ],
    "answerTips": [
      "Definisikan tiap istilah satu per satu.",
      "Tunjukkan hubungan ketiganya.",
      "Tutup dengan penegasan bahwa UI adalah bagian dari UX."
    ]
  },
  {
    "id": "w1_e2",
    "week": 1,
    "question": "Mengapa UI yang bagus belum tentu menghasilkan UX yang bagus?",
    "keyPoints": [
      "UI hanya bagian visual",
      "UX mencakup pengalaman keseluruhan",
      "faktor lain: usability, efektivitas, kenyamanan, kebutuhan user",
      "contoh cangkir lucu tapi tidak nyaman"
    ],
    "shortAnswer": "UI yang bagus belum tentu menghasilkan UX yang baik karena UI hanya berfokus pada tampilan visual, sedangkan UX mencakup keseluruhan pengalaman penggunaan termasuk kemudahan, efektivitas, dan kenyamanan.",
    "longAnswer": "UI yang bagus belum tentu menghasilkan UX yang baik karena UI hanya berhubungan dengan tampilan visual seperti warna, layout, dan elemen antarmuka. Sementara itu, UX mencakup keseluruhan pengalaman pengguna, termasuk kemudahan penggunaan, efektivitas produk dalam membantu user mencapai tujuan, kenyamanan, persepsi, dan emosi. Karena itu, sebuah produk dapat terlihat menarik secara visual tetapi tetap memberikan pengalaman buruk jika sulit digunakan atau tidak sesuai kebutuhan pengguna.",
    "requiredKeywords": [
      "visual",
      "kemudahan penggunaan",
      "pengalaman keseluruhan",
      "efektivitas"
    ],
    "answerTips": [
      "Mulai dari definisi singkat UI dan UX.",
      "Jelaskan bahwa visual hanyalah satu faktor.",
      "Gunakan contoh konkret agar jawaban terasa hidup."
    ]
  },
  {
    "id": "w1_e3",
    "week": 1,
    "question": "Bandingkan definisi UX menurut Donald Norman, Jakob Nielsen, dan ISO 9241-210.",
    "keyPoints": [
      "Norman = semua aspek interaksi",
      "Nielsen = emosi, usability, fungsi",
      "ISO = persepsi dan respons dari penggunaan/ekspektasi penggunaan",
      "ketiganya sama-sama melihat UX sebagai pengalaman, tetapi fokusnya berbeda"
    ],
    "shortAnswer": "Donald Norman menekankan UX sebagai semua aspek interaksi pengguna dengan perusahaan, layanan, dan produknya. Jakob Nielsen menekankan emosi, kemudahan penggunaan, dan fungsi. ISO 9241-210 menekankan persepsi dan respons yang muncul dari penggunaan atau ekspektasi penggunaan.",
    "longAnswer": "Donald Norman mendefinisikan UX secara paling luas sebagai semua aspek interaksi end-user dengan perusahaan, layanan, dan produknya. Jakob Nielsen menekankan UX sebagai keseluruhan pengalaman yang mencakup emosi, usability, dan fungsionalitas. Sementara itu, ISO 9241-210 menekankan UX sebagai persepsi dan respons seseorang yang timbul dari penggunaan atau harapan penggunaan produk. Dengan demikian, ketiganya sama-sama berbicara tentang pengalaman pengguna, tetapi Norman paling luas, Nielsen lebih kuat pada usability dan fungsi, sedangkan ISO menonjolkan persepsi dan respons.",
    "requiredKeywords": [
      "Norman",
      "Nielsen",
      "ISO",
      "interaksi",
      "persepsi",
      "usability"
    ],
    "answerTips": [
      "Sebutkan nama ahli dengan fokusnya.",
      "Bandingkan persamaan dan perbedaannya.",
      "Tutup dengan kesimpulan singkat."
    ]
  },
  {
    "id": "w1_e4",
    "week": 1,
    "question": "Jelaskan proses umum UXD.",
    "keyPoints": [
      "Analyze",
      "Design",
      "Implement",
      "Evaluate",
      "iteratif dan bertujuan menghasilkan pengalaman yang baik"
    ],
    "shortAnswer": "Proses umum UXD terdiri dari Analyze, Design, Implement, dan Evaluate. Tahap-tahap ini dilakukan untuk memahami kebutuhan user, merancang solusi, membangun solusi, lalu mengevaluasinya agar pengalaman pengguna menjadi lebih baik.",
    "longAnswer": "Proses umum UXD dapat diringkas menjadi Analyze, Design, Implement, dan Evaluate. Pada tahap Analyze, tim memahami masalah, kebutuhan pengguna, dan konteks penggunaan. Pada tahap Design, tim merancang solusi yang sesuai. Pada tahap Implement, solusi diwujudkan dalam bentuk produk atau sistem. Pada tahap Evaluate, hasil yang telah dibuat diuji dan dinilai apakah sudah memenuhi kebutuhan pengguna. Proses ini bersifat iteratif karena hasil evaluasi dapat memunculkan perbaikan pada tahap sebelumnya.",
    "requiredKeywords": [
      "Analyze",
      "Design",
      "Implement",
      "Evaluate",
      "iteratif"
    ],
    "answerTips": [
      "Jawab dengan urutan tahap yang benar.",
      "Berikan fungsi singkat tiap tahap.",
      "Tambahkan bahwa prosesnya bisa berulang."
    ]
  },
  {
    "id": "w2_e1",
    "week": 2,
    "question": "Jelaskan 5 elemen UX menurut Jesse James Garrett.",
    "keyPoints": [
      "Strategy",
      "Scope",
      "Structure",
      "Skeleton",
      "Surface",
      "bergerak dari abstrak ke konkret"
    ],
    "shortAnswer": "Lima elemen UX menurut Garrett adalah Strategy, Scope, Structure, Skeleton, dan Surface. Kelimanya membentuk UX secara bertahap dari aspek paling abstrak sampai paling konkret.",
    "longAnswer": "Menurut Jesse James Garrett, UX dibangun melalui lima elemen yang saling bertingkat. Strategy berfokus pada tujuan produk dan kebutuhan pengguna. Scope menerjemahkan strategi menjadi fitur dan konten yang harus tersedia. Structure mengatur alur interaksi dan hubungan antarbagian sistem. Skeleton menyusun penempatan elemen interface dan navigasi pada layar. Surface merupakan tampilan visual akhir yang langsung dilihat pengguna. Kelima elemen ini menunjukkan bahwa UX tidak dimulai dari tampilan, tetapi dari tujuan dan kebutuhan user.",
    "requiredKeywords": [
      "Strategy",
      "Scope",
      "Structure",
      "Skeleton",
      "Surface"
    ],
    "answerTips": [
      "Jawab sesuai urutan.",
      "Tiap elemen cukup diberi satu fungsi utama.",
      "Tambahkan frasa abstrak ke konkret."
    ]
  },
  {
    "id": "w2_e2",
    "week": 2,
    "question": "Apa perbedaan Strategy dan Scope dalam The Elements of UX?",
    "keyPoints": [
      "Strategy = tujuan produk dan kebutuhan user",
      "Scope = fitur dan konten yang dibutuhkan",
      "Strategy menjawab why",
      "Scope menjawab what"
    ],
    "shortAnswer": "Strategy berfokus pada tujuan produk dan kebutuhan pengguna, sedangkan Scope berfokus pada fitur serta konten yang dibutuhkan untuk mencapai tujuan tersebut.",
    "longAnswer": "Strategy adalah tahap awal yang menentukan arah produk, yaitu apa tujuan bisnis dan apa kebutuhan pengguna. Setelah arah tersebut jelas, Scope menerjemahkannya menjadi hal yang lebih konkret, yaitu fitur apa yang harus ada dan konten apa yang perlu disediakan. Karena itu, Strategy menjawab pertanyaan why, sedangkan Scope menjawab what. Scope lahir dari keputusan yang dibuat pada Strategy.",
    "requiredKeywords": [
      "Strategy",
      "Scope",
      "why",
      "what",
      "fitur",
      "konten"
    ],
    "answerTips": [
      "Bandingkan keduanya secara langsung.",
      "Gunakan formula why vs what.",
      "Tekankan bahwa scope berasal dari strategy."
    ]
  },
  {
    "id": "w2_e3",
    "week": 2,
    "question": "Jelaskan dualitas product as functionality dan product as information.",
    "keyPoints": [
      "functionality = alat untuk melakukan tugas",
      "information = sarana memahami informasi",
      "dua sisi produk hadir di setiap plane UX"
    ],
    "shortAnswer": "Product as functionality melihat produk sebagai alat untuk menyelesaikan tugas, sedangkan product as information melihat produk sebagai penyampai informasi yang harus dipahami pengguna.",
    "longAnswer": "Dualitas dalam The Elements of UX menunjukkan bahwa produk dapat dilihat dari dua sisi. Product as functionality memandang produk sebagai alat yang membantu pengguna melakukan tindakan atau menyelesaikan tugas tertentu. Product as information memandang produk sebagai sarana penyampaian informasi yang harus mudah ditemukan, dipahami, dan digunakan oleh pengguna. Kedua sisi ini hadir di setiap elemen UX karena pengguna tidak hanya perlu melakukan sesuatu, tetapi juga memahami sesuatu.",
    "requiredKeywords": [
      "functionality",
      "information",
      "melakukan tugas",
      "memahami informasi"
    ],
    "answerTips": [
      "Definisikan masing-masing sisi.",
      "Bandingkan fokus doing vs understanding.",
      "Tutup dengan hubungan keduanya."
    ]
  },
  {
    "id": "w2_e4",
    "week": 2,
    "question": "Mengapa Surface tidak boleh dirancang tanpa memahami plane di bawahnya?",
    "keyPoints": [
      "Surface adalah lapisan visual akhir",
      "harus ditopang Strategy, Scope, Structure, Skeleton",
      "visual tanpa fondasi bisa cantik tapi membingungkan"
    ],
    "shortAnswer": "Surface tidak boleh dirancang tanpa memahami plane di bawahnya karena tampilan visual yang baik harus didukung tujuan, fitur, alur, dan tata letak yang benar.",
    "longAnswer": "Surface merupakan lapisan visual akhir yang langsung dilihat oleh pengguna. Namun Surface tidak boleh dirancang tanpa memahami Strategy, Scope, Structure, dan Skeleton, karena tampilan yang baik harus ditopang oleh tujuan produk yang jelas, fitur yang tepat, alur yang benar, dan susunan elemen yang mudah digunakan. Jika visual dibuat tanpa fondasi tersebut, produk mungkin terlihat menarik tetapi tetap membingungkan atau tidak efektif bagi pengguna.",
    "requiredKeywords": [
      "Surface",
      "Strategy",
      "Scope",
      "Structure",
      "Skeleton"
    ],
    "answerTips": [
      "Mulai dari definisi Surface.",
      "Jelaskan ketergantungan pada plane di bawahnya.",
      "Tutup dengan risiko visual tanpa fondasi."
    ]
  },
  {
    "id": "w3_e1",
    "week": 3,
    "question": "Jelaskan perbedaan Product Objective dan User Needs pada Strategy Plane.",
    "keyPoints": [
      "Product Objective = tujuan organisasi",
      "User Needs = kebutuhan pengguna",
      "keduanya harus diseimbangkan"
    ],
    "shortAnswer": "Product Objective adalah tujuan produk dari sisi organisasi, sedangkan User Needs adalah kebutuhan pengguna yang harus dipenuhi oleh produk.",
    "longAnswer": "Pada Strategy Plane terdapat dua komponen utama, yaitu Product Objective dan User Needs. Product Objective adalah tujuan yang berasal dari organisasi atau pembuat produk, misalnya target bisnis atau arah layanan. Sementara itu, User Needs adalah kebutuhan, masalah, dan tujuan dari sisi pengguna yang harus dipahami dan dipenuhi. Dalam UX, keduanya harus diseimbangkan agar produk tidak hanya menguntungkan organisasi tetapi juga bernilai bagi pengguna.",
    "requiredKeywords": [
      "Product Objective",
      "User Needs",
      "organisasi",
      "pengguna"
    ],
    "answerTips": [
      "Bandingkan sumber masing-masing.",
      "Jelaskan bahwa strategy yang baik menyeimbangkan keduanya."
    ]
  },
  {
    "id": "w3_e2",
    "week": 3,
    "question": "Bedakan Functional Requirements dan Content Requirements.",
    "keyPoints": [
      "Functional Requirements = fitur/fungsi",
      "Content Requirements = informasi/konten",
      "doing vs understanding"
    ],
    "shortAnswer": "Functional Requirements berkaitan dengan fitur dan fungsi produk, sedangkan Content Requirements berkaitan dengan informasi atau isi yang dibutuhkan pengguna.",
    "longAnswer": "Scope Plane terdiri dari Functional Requirements dan Content Requirements. Functional Requirements berhubungan dengan fitur-fitur yang memungkinkan pengguna melakukan tindakan atau menyelesaikan tugas, misalnya mencari produk atau menambahkan ke cart. Content Requirements berhubungan dengan informasi yang perlu tersedia agar produk bernilai dan dapat dipahami, seperti teks, gambar, audio, atau video. Dengan demikian, Functional Requirements lebih menekankan doing, sedangkan Content Requirements lebih menekankan understanding.",
    "requiredKeywords": [
      "Functional Requirements",
      "Content Requirements",
      "fitur",
      "konten"
    ],
    "answerTips": [
      "Gunakan rumus doing vs understanding.",
      "Tambahkan contoh singkat jika sempat."
    ]
  },
  {
    "id": "w3_e3",
    "week": 3,
    "question": "Jelaskan perbedaan user flow dan sitemap.",
    "keyPoints": [
      "user flow = langkah user menyelesaikan tugas",
      "sitemap = struktur halaman",
      "perjalanan vs struktur"
    ],
    "shortAnswer": "User flow menunjukkan alur langkah yang dilalui pengguna saat menyelesaikan tugas, sedangkan sitemap menunjukkan struktur halaman dalam website.",
    "longAnswer": "User flow adalah representasi alur langkah-langkah yang dilalui pengguna saat menyelesaikan suatu tugas di dalam sistem, termasuk percabangan keputusan yang mungkin terjadi. Sitemap adalah representasi struktur halaman website yang menunjukkan hubungan hierarkis antarhalaman atau menu. Dengan demikian, user flow berfokus pada perjalanan user, sedangkan sitemap berfokus pada susunan informasi dan navigasi tingkat tinggi.",
    "requiredKeywords": [
      "user flow",
      "sitemap",
      "alur",
      "struktur halaman"
    ],
    "answerTips": [
      "Definisikan keduanya dulu.",
      "Bandingkan fokus utama.",
      "Tambahkan perjalanan vs struktur."
    ]
  },
  {
    "id": "w3_e4",
    "week": 3,
    "question": "Bedakan sketch, wireframe, mockup, dan prototype.",
    "keyPoints": [
      "Sketch = ide kasar",
      "Wireframe = kerangka layout",
      "Mockup = visual realistis",
      "Prototype = model interaktif"
    ],
    "shortAnswer": "Sketch adalah ide kasar awal, wireframe adalah kerangka layout, mockup adalah tampilan visual yang lebih realistis, dan prototype adalah model interaktif yang mendekati produk akhir.",
    "longAnswer": "Sketch adalah gambaran kasar awal yang cepat dibuat untuk menuangkan ide. Wireframe adalah kerangka layout yang menunjukkan susunan elemen tanpa detail visual penuh. Mockup adalah tampilan visual yang lebih realistis dengan warna, tipografi, dan komponen yang lebih jelas. Prototype adalah model yang lebih nyata dan biasanya interaktif, sehingga dapat dipakai untuk menguji alur atau pengalaman penggunaan. Urutannya menunjukkan peningkatan fidelity dari rendah ke tinggi.",
    "requiredKeywords": [
      "Sketch",
      "Wireframe",
      "Mockup",
      "Prototype",
      "fidelity"
    ],
    "answerTips": [
      "Jawab dalam urutan yang benar.",
      "Berikan satu ciri utama untuk tiap istilah."
    ]
  },
  {
    "id": "w4_e1",
    "week": 4,
    "question": "Bandingkan Waterfall dan Agile Approach.",
    "keyPoints": [
      "Waterfall = linear, formal, approval",
      "Agile = iteratif, kolaboratif, adaptif",
      "Waterfall sulit berubah, Agile fleksibel"
    ],
    "shortAnswer": "Waterfall adalah pendekatan linear dengan fase berurutan dan approval formal, sedangkan Agile adalah pendekatan iteratif yang menekankan kolaborasi dan adaptasi terhadap perubahan.",
    "longAnswer": "Waterfall adalah pendekatan proyek yang membagi pekerjaan ke dalam fase-fase terpisah dan berurutan. Setiap fase biasanya membutuhkan persetujuan formal sebelum masuk ke fase berikutnya. Pendekatan ini cocok untuk requirement yang stabil, tetapi kurang fleksibel saat terjadi perubahan. Agile adalah pendekatan iteratif yang menekankan kolaborasi cepat, feedback berkelanjutan, dan kemampuan merespons perubahan kebutuhan. Karena itu Agile lebih adaptif dibanding Waterfall.",
    "requiredKeywords": [
      "Waterfall",
      "Agile",
      "linear",
      "iteratif",
      "adaptif"
    ],
    "answerTips": [
      "Definisikan keduanya.",
      "Bandingkan ciri dan dampaknya terhadap perubahan."
    ]
  },
  {
    "id": "w4_e2",
    "week": 4,
    "question": "Apa itu Lean UX dan apa prinsip utamanya?",
    "keyPoints": [
      "ketidakpastian tinggi",
      "validated learning",
      "Build-Measure-Learn",
      "MVP",
      "kurangi pemborosan"
    ],
    "shortAnswer": "Lean UX adalah pendekatan pengembangan yang menekankan pembelajaran tervalidasi melalui eksperimen cepat untuk mengurangi pemborosan dan memastikan hanya hal penting yang dibangun.",
    "longAnswer": "Lean UX adalah pendekatan pengembangan produk yang cocok untuk kondisi penuh ketidakpastian. Fokus utamanya adalah validated learning, yaitu belajar dari eksperimen yang benar-benar diuji pada pengguna. Lean UX berjalan melalui siklus Build-Measure-Learn, dengan membuat MVP, mengukur hasilnya, lalu mengambil pelajaran untuk iterasi berikutnya. Pendekatan ini mengurangi pemborosan karena tim tidak langsung mengembangkan semua fitur sebelum mengetahui apakah fitur tersebut benar-benar bernilai.",
    "requiredKeywords": [
      "Lean UX",
      "validated learning",
      "Build-Measure-Learn",
      "MVP"
    ],
    "answerTips": [
      "Mulai dari definisi singkat.",
      "Sebutkan prinsip utamanya.",
      "Hubungkan dengan pengurangan pemborosan."
    ]
  },
  {
    "id": "w4_e3",
    "week": 4,
    "question": "Jelaskan arti MVP yang benar.",
    "keyPoints": [
      "minimum tapi viable",
      "functional",
      "reliable",
      "usable",
      "good design",
      "fitur inti"
    ],
    "shortAnswer": "MVP adalah versi minimum dari produk yang tetap layak digunakan untuk memvalidasi nilai utama atau fitur inti. MVP bukan produk asal jadi, tetapi harus tetap functional, reliable, usable, dan memiliki good design.",
    "longAnswer": "Minimum Viable Product adalah produk versi awal yang dibuat untuk menguji nilai utama atau hipotesis utama dari sebuah solusi. MVP bukan sekadar produk dengan sebagian fungsi yang jelek atau setengah jadi. Dalam materi dijelaskan bahwa MVP harus tetap functional, reliable, usable, dan memiliki good design pada satu fitur utama yang dipilih untuk divalidasi. Tujuannya adalah memastikan nilai inti produk benar-benar dibutuhkan pengguna sebelum tim mengembangkan fitur yang lebih banyak.",
    "requiredKeywords": [
      "MVP",
      "minimum",
      "viable",
      "functional",
      "usable"
    ],
    "answerTips": [
      "Jangan lupa menolak miskonsepsi bahwa MVP = asal jadi.",
      "Sebutkan empat kualitas utama yang tetap harus ada."
    ]
  },
  {
    "id": "w4_e4",
    "week": 4,
    "question": "Jelaskan hubungan Design Thinking, Lean Startup, dan Agile Development.",
    "keyPoints": [
      "Design Thinking = menemukan masalah yang benar",
      "Lean Startup = memvalidasi solusi",
      "Agile Development = membangun solusi dengan benar"
    ],
    "shortAnswer": "Design Thinking digunakan untuk menemukan masalah yang benar, Lean Startup untuk memvalidasi solusi melalui eksperimen dan MVP, sedangkan Agile Development digunakan untuk membangun solusi itu secara adaptif dan berkualitas.",
    "longAnswer": "Design Thinking, Lean Startup, dan Agile Development adalah tiga pendekatan yang saling melengkapi dalam pengembangan produk. Design Thinking berfokus pada eksplorasi masalah dan kebutuhan manusia agar tim menemukan problem yang benar. Lean Startup berfokus pada pengujian asumsi dan validasi solusi melalui eksperimen, Build-Measure-Learn, dan MVP. Agile Development berfokus pada pembangunan software secara iteratif dan adaptif agar solusi dapat diwujudkan dengan baik. Ringkasnya: Design Thinking mencari problem, Lean memvalidasi solution, dan Agile membangun solution.",
    "requiredKeywords": [
      "Design Thinking",
      "Lean Startup",
      "Agile Development",
      "problem",
      "validate",
      "build"
    ],
    "answerTips": [
      "Jawab dalam urutan problem -> validate -> build.",
      "Tunjukkan hubungan ketiganya, bukan definisi terpisah saja."
    ]
  },
  {
    "id": "w5_e1",
    "week": 5,
    "question": "Apa itu Design Thinking?",
    "keyPoints": [
      "human-centered problem solving",
      "inovatif",
      "memahami kebutuhan user",
      "teknologi dan bisnis juga dipertimbangkan"
    ],
    "shortAnswer": "Design Thinking adalah pendekatan pemecahan masalah yang berpusat pada manusia untuk menghasilkan solusi yang inovatif dan relevan.",
    "longAnswer": "Design Thinking adalah pendekatan pemecahan masalah yang berpusat pada manusia. Pendekatan ini menekankan pemahaman mendalam terhadap kebutuhan pengguna, eksplorasi berbagai kemungkinan solusi, pembuatan prototipe, dan pengujian secara iteratif. Menurut Tim Brown, Design Thinking menggabungkan kebutuhan manusia, kemungkinan teknologi, dan kelayakan bisnis untuk menghasilkan inovasi yang bernilai.",
    "requiredKeywords": [
      "Design Thinking",
      "human-centered",
      "problem solving",
      "inovatif"
    ],
    "answerTips": [
      "Mulai dari definisi umum.",
      "Jika sempat, tambahkan perspektif Tim Brown."
    ]
  },
  {
    "id": "w5_e2",
    "week": 5,
    "question": "Jelaskan 5 tahap Design Thinking.",
    "keyPoints": [
      "Empathize",
      "Define",
      "Ideate",
      "Prototype",
      "Test"
    ],
    "shortAnswer": "Lima tahap Design Thinking adalah Empathize, Define, Ideate, Prototype, dan Test. Tahap-tahap ini digunakan untuk memahami pengguna, merumuskan masalah, menghasilkan ide, membuat solusi awal, dan mengujinya.",
    "longAnswer": "Proses Design Thinking terdiri atas lima tahap utama. Empathize bertujuan memahami pengguna dan konteks hidupnya secara mendalam. Define bertujuan merumuskan masalah yang tepat berdasarkan insight dari tahap sebelumnya. Ideate digunakan untuk menghasilkan banyak kemungkinan solusi. Prototype membuat bentuk awal solusi agar dapat diuji dan dipelajari. Test digunakan untuk menguji solusi kepada pengguna dan memperoleh insight baru untuk perbaikan. Proses ini iteratif sehingga hasil test dapat memengaruhi tahap lain.",
    "requiredKeywords": [
      "Empathize",
      "Define",
      "Ideate",
      "Prototype",
      "Test"
    ],
    "answerTips": [
      "Jawab urut.",
      "Berikan satu fungsi utama per tahap.",
      "Tambahkan bahwa prosesnya iteratif."
    ]
  },
  {
    "id": "w5_e3",
    "week": 5,
    "question": "Mengapa Design Thinking disebut human-centered?",
    "keyPoints": [
      "berfokus pada kebutuhan manusia",
      "memperhatikan kemampuan dan konteks manusia",
      "membuat produk dapat dipahami dan digunakan",
      "memberi pengalaman positif"
    ],
    "shortAnswer": "Design Thinking disebut human-centered karena seluruh prosesnya dimulai dari memahami kebutuhan, kemampuan, pengalaman, dan konteks manusia yang akan menggunakan solusi.",
    "longAnswer": "Design Thinking disebut human-centered karena seluruh prosesnya berpusat pada manusia sebagai pengguna. Pendekatan ini berusaha memastikan bahwa kebutuhan manusia terpenuhi, solusi dapat dipahami dan digunakan, pengguna mampu menyelesaikan tugas yang diinginkan, dan pengalaman yang dihasilkan tetap positif. Karena itu, Design Thinking tidak hanya berangkat dari teknologi atau bisnis, tetapi terutama dari empati terhadap manusia.",
    "requiredKeywords": [
      "human-centered",
      "kebutuhan",
      "kemampuan",
      "pengalaman"
    ],
    "answerTips": [
      "Tekankan bahwa proses dimulai dari empati.",
      "Sebutkan aspek kebutuhan, kemampuan, dan pengalaman."
    ]
  },
  {
    "id": "w5_e4",
    "week": 5,
    "question": "Mengapa Design Thinking bersifat non-linear dan iteratif?",
    "keyPoints": [
      "hasil tiap tahap bisa memengaruhi tahap lain",
      "bisa kembali ke define/ideate/prototype",
      "insight baru mengubah pemahaman masalah"
    ],
    "shortAnswer": "Design Thinking bersifat non-linear dan iteratif karena hasil dari satu tahap dapat memberi insight baru yang membuat tim perlu kembali ke tahap sebelumnya untuk memperbaiki pemahaman atau solusi.",
    "longAnswer": "Design Thinking bersifat non-linear dan iteratif karena prosesnya tidak berjalan lurus satu arah. Insight yang muncul pada tahap prototype atau test dapat membuat tim kembali ke empathize, define, atau ideate. Hasil awal juga dapat membantu mendefinisikan ulang masalah atau menemukan solusi alternatif yang lebih tepat. Karena itu, pengulangan bukan tanda kegagalan, melainkan bagian dari proses belajar menuju solusi yang lebih baik.",
    "requiredKeywords": [
      "non-linear",
      "iteratif",
      "insight baru",
      "redefine problem"
    ],
    "answerTips": [
      "Tegaskan bahwa proses bisa kembali ke tahap sebelumnya.",
      "Hubungkan dengan pembelajaran dari prototype dan test."
    ]
  },
  {
    "id": "w7_e1",
    "week": 7,
    "question": "Apa perbedaan Agile dan Scrum?",
    "keyPoints": [
      "Agile = mindset/approach adaptif",
      "Scrum = framework untuk menjalankan Agile",
      "Agile lebih luas daripada Scrum"
    ],
    "shortAnswer": "Agile adalah pendekatan atau mindset kerja yang adaptif terhadap perubahan, sedangkan Scrum adalah framework yang digunakan untuk menerapkan kerja Agile secara lebih terstruktur.",
    "longAnswer": "Agile adalah pendekatan pengembangan perangkat lunak yang menekankan fleksibilitas, kolaborasi, respons terhadap perubahan, dan software yang benar-benar bekerja. Scrum adalah framework yang dipakai untuk menjalankan kerja secara Agile pada masalah kompleks, melalui roles, artifacts, events, dan commitments yang jelas. Dengan demikian, Agile lebih luas sebagai mindset, sedangkan Scrum adalah salah satu kerangka kerja untuk mewujudkannya.",
    "requiredKeywords": [
      "Agile",
      "Scrum",
      "mindset",
      "framework"
    ],
    "answerTips": [
      "Mulai dengan definisi singkat keduanya.",
      "Tutup dengan rumus Agile = mindset, Scrum = framework."
    ]
  },
  {
    "id": "w7_e2",
    "week": 7,
    "question": "Sebutkan dan jelaskan 4 nilai Agile Manifesto.",
    "keyPoints": [
      "individu dan interaksi > proses dan tools",
      "working software > dokumentasi",
      "customer collaboration > contract negotiation",
      "responding to change > following a plan"
    ],
    "shortAnswer": "Empat nilai Agile Manifesto adalah: individu dan interaksi lebih penting daripada proses dan tools, software yang bekerja lebih penting daripada dokumentasi menyeluruh, kolaborasi dengan klien lebih penting daripada negosiasi kontrak, dan respons terhadap perubahan lebih penting daripada mengikuti rencana.",
    "longAnswer": "Agile Manifesto memiliki empat nilai utama. Pertama, individu dan interaksi lebih dihargai daripada proses dan tools karena keberhasilan proyek sangat dipengaruhi komunikasi dan kerja sama manusia. Kedua, software yang bekerja lebih penting daripada dokumentasi menyeluruh karena nilai utama proyek software adalah hasil yang dapat digunakan. Ketiga, kolaborasi dengan klien lebih penting daripada negosiasi kontrak karena kebutuhan dapat berubah dan perlu dibahas bersama. Keempat, merespons perubahan lebih penting daripada mengikuti rencana secara kaku karena lingkungan pengembangan software sangat dinamis.",
    "requiredKeywords": [
      "individu dan interaksi",
      "working software",
      "customer collaboration",
      "responding to change"
    ],
    "answerTips": [
      "Jawab lengkap empat nilai.",
      "Boleh tambahkan makna satu kalimat per nilai."
    ]
  },
  {
    "id": "w7_e3",
    "week": 7,
    "question": "Jelaskan Scrum roles.",
    "keyPoints": [
      "Product Owner",
      "Scrum Master",
      "Developers",
      "fungsi tiap role"
    ],
    "shortAnswer": "Scrum roles terdiri dari Product Owner, Scrum Master, dan Developers. Product Owner mengelola prioritas produk, Scrum Master menjaga penerapan Scrum dan efektivitas tim, sedangkan Developers mengerjakan backlog item untuk menghasilkan increment.",
    "longAnswer": "Dalam Scrum terdapat tiga role utama. Product Owner bertanggung jawab mengelola Product Backlog secara efektif, termasuk menetapkan Product Goal, memperjelas item backlog, dan menentukan prioritas. Scrum Master bertugas memastikan Scrum dipahami dan diterapkan dengan benar serta membantu tim menjadi lebih efektif. Developers adalah anggota tim yang memiliki keterampilan untuk mengerjakan Sprint Backlog dan menghasilkan increment bernilai pada setiap sprint. Ketiganya bekerja dalam Scrum Team yang kecil, lintas fungsi, dan self-managing.",
    "requiredKeywords": [
      "Product Owner",
      "Scrum Master",
      "Developers"
    ],
    "answerTips": [
      "Sebutkan tiga role dulu.",
      "Berikan fungsi singkat masing-masing."
    ]
  },
  {
    "id": "w7_e4",
    "week": 7,
    "question": "Bedakan Product Backlog, Sprint Backlog, dan Increment.",
    "keyPoints": [
      "Product Backlog = seluruh daftar prioritas pekerjaan produk",
      "Sprint Backlog = item yang dipilih untuk satu sprint",
      "Increment = hasil usable yang memenuhi DoD"
    ],
    "shortAnswer": "Product Backlog adalah daftar prioritas seluruh pekerjaan produk, Sprint Backlog adalah bagian backlog yang dipilih untuk sprint ini, dan Increment adalah hasil jadi yang usable serta memenuhi Definition of Done.",
    "longAnswer": "Product Backlog merupakan daftar terurut dari fitur, tugas, atau item pekerjaan yang dibutuhkan produk. Dari daftar ini, developers memilih item tertentu saat Sprint Planning untuk dimasukkan ke Sprint Backlog, yaitu rencana kerja yang akan dikerjakan dalam satu sprint. Setelah item-item tersebut selesai dikerjakan dan memenuhi Definition of Done, hasilnya menjadi Increment, yaitu tambahan produk yang bernilai dan dapat digunakan. Jadi, Product Backlog adalah daftar besar, Sprint Backlog adalah daftar kerja sprint, dan Increment adalah hasil jadinya.",
    "requiredKeywords": [
      "Product Backlog",
      "Sprint Backlog",
      "Increment",
      "Definition of Done"
    ],
    "answerTips": [
      "Jelaskan dalam bentuk daftar besar -> sprint -> hasil jadi.",
      "Tekankan bahwa increment harus usable dan memenuhi DoD."
    ]
  }
];
