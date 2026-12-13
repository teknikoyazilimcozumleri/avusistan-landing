export type Phrase = { tr: string; en: string };

const p = (tr: string, en: string): Phrase => ({ tr, en });

export const ui = {
  skip: p("İçeriğe geç", "Skip to content"),
  nav: {
    home: p("Ana Sayfa", "Home"),
    about: p("Hakkımızda", "About"),
    contact: p("İletişim", "Contact"),
    quote: p("Teklif alın", "Request a quote"),
  },
  langLabel: p("Dil", "Language"),
  menuOpen: p("Menüyü aç", "Open menu"),
  menuClose: p("Menüyü kapat", "Close menu"),
  footer: {
    blurb: p(
      "Hukuk büroları için yerinde yapay zekâ. Kurulum, uygulama, destek ve iyileştirme Tekniko Yazılım Çözümleri tarafından yapılır.",
      "On-premises AI for law firms. Installation, implementation, support, and optimization are handled by Tekniko Yazılım Çözümleri.",
    ),
    pages: p("Sayfalar", "Pages"),
    contact: p("İletişim", "Contact"),
    rights: p("Tüm hakları saklıdır.", "All rights reserved."),
  },
};

export const home = {
  meta: {
    title: p(
      "Avusistan | Hukuk büroları için yerinde yapay zekâ",
      "Avusistan | On-premises AI for law firms",
    ),
    description: p(
      "Hukuk büronuzun kendi sunucularında çalışan yapay zekâ. Belge analizi, dilekçe taslağı ve dosya soruları; müvekkil evrakı ve KVKK kapsamındaki veriler büro içinde kalır.",
      "Private AI that runs on your law firm's own servers. Analyze documents, draft legal writing, and question client files without sending them outside the firm.",
    ),
  },
  hero: {
    eyebrow: p("Hukuk büroları için yerinde yapay zekâ", "On-premises AI for law firms"),
    title: p(
      "Dosya işiniz hızlansın.\nMüvekkil sırrı büroda kalsın.",
      "Get through case files faster.\nKeep client confidentiality in the firm.",
    ),
    lead: p(
      "Avusistan, büronuzun kendi sunucularında çalışan özel bir yapay zekâ hizmetidir. Belge analizi, hukuki taslak ve dosya soruları, müvekkil evrakı dışarı çıkmadan yanıtlanır.",
      "Avusistan is a private AI service that runs on your law firm's own servers. Document analysis, legal drafts, and questions about a file are answered without client documents leaving the firm.",
    ),
    byline: p(
      "Kurulum, uygulama, destek ve iyileştirmeyi Tekniko Yazılım Çözümleri üstlenir.",
      "Installation, implementation, support, and optimization are handled by Tekniko Yazılım Çözümleri.",
    ),
    primary: p("Büronuz için fiyat alın", "Request pricing for your firm"),
    secondary: p("Gizlilik nasıl sağlanır", "How confidentiality is kept"),
    imageAlt: p(
      "Avukatlar bir dosyayı inceliyor. Masada adalet terazisi, kitaplar ve bir dizüstü bilgisayar var.",
      "Lawyers reviewing a file, with scales of justice, books, and a laptop on the desk.",
    ),
  },
  trust: [
    {
      title: p("Yerinde barındırma", "On-premises hosting"),
      body: p(
        "Model, hukuk büronuzun tesislerinde çalışır.",
        "The model runs on the law firm's own premises.",
      ),
    },
    {
      title: p("KVKK gözetilir", "Built with KVKK in mind"),
      body: p(
        "Kişisel veri, büro dışındaki bir modele gönderilmez.",
        "Personal data is not sent to a model outside the firm.",
      ),
    },
    {
      title: p("Beklemede şifreleme", "Encryption at rest"),
      body: p(
        "Kayıtlı veriler şifreli tutulur.",
        "Stored data is kept encrypted.",
      ),
    },
    {
      title: p("Rol ve yetki", "Role-based access"),
      body: p(
        "Veriyi yalnızca yetkili kullanıcı görür ve düzenler.",
        "Only permitted users can view and edit a given set of data.",
      ),
    },
  ],
  outcomes: {
    eyebrow: p("Kazanım", "Outcome"),
    title: p(
      "Rutin kısalsın. Mesai, işin özüne kalsın.",
      "Shorten the routine. Keep the day for the work that matters.",
    ),
    items: [
      {
        title: p("Hız", "Speed"),
        body: p(
          "Sözleşme, dilekçe ve müvekkil evrakının ilk incelemesi kısalır. Toplantı ve duruşma öncesi dosyayı daha çabuk toparlarsınız.",
          "The first pass over contracts, pleadings, and client documents takes less time. You assemble the file sooner before a meeting or a hearing.",
        ),
      },
      {
        title: p("Kolaylık", "Ease"),
        body: p(
          "İnceleme, soru ve taslak aynı yerde durur. Evrakı dış bir sohbet aracına taşımazsınız.",
          "Review, questions, and drafts stay in one place. You do not move documents into an external chat tool.",
        ),
      },
      {
        title: p("Verim", "Productivity"),
        body: p(
          "İlk okuma ve ilk taslak avukatın gününü doldurmasın. Kalan zaman stratejiye ve müvekkile ayrılsın.",
          "First-pass reading and first drafts should not fill the lawyer's day. The time that remains goes to strategy and the client.",
        ),
      },
    ],
  },
  features: {
    eyebrow: p("Yetenekler", "Capabilities"),
    title: p("Büronun günlük işine göre", "Built for the work the firm already does"),
    intro: p(
      "Avusistan avukatın yerine geçmez. Avukatın zaten yaptığı incelemeyi, taslağı ve dosya sorusunu kısaltır.",
      "Avusistan does not replace the lawyer. It shortens the review, the draft, and the questions on a file that the firm already does.",
    ),
    items: [
      {
        title: p("Belge analizi", "Document analysis"),
        body: p(
          "Sözleşme, dilekçe, ihtar, bilirkişi raporu ve müvekkil evrakını otomatik inceleyin. Hükümler, tarihler ve riskler öne çıksın.",
          "Review contracts, pleadings, notices, expert reports, and client documents automatically. Terms, dates, and risks come forward.",
        ),
      },
      {
        title: p("Hukuki taslak", "Legal drafts"),
        body: p(
          "Dilekçe, sözleşme ve yazışma taslaklarını büronuzun ihtiyacına göre hazırlayın. Metnin son hali avukatın kontrolündedir.",
          "Prepare drafts of pleadings, contracts, and correspondence for the firm's needs. The final text stays with the lawyer.",
        ),
      },
      {
        title: p("Dosyaya soru", "Questions on the file"),
        body: p(
          "Müvekkil belgelerine dayanarak soru sorun. Yanıt, büronuzun kendi evrakından ve kendi sunucusundan gelir.",
          "Ask questions against the client's documents. The answer comes from the firm's own papers, on the firm's own server.",
        ),
      },
      {
        title: p("Büro içinde kalan model", "A model that stays in the firm"),
        body: p(
          "Model, hukuk büronuzun tesislerinde barındırılır. Müvekkil dokümantasyonu dış bir buluta gitmediği için gizlilik endişesi olmadan incelenebilir.",
          "The model is hosted on the law firm's premises. Client documentation can be analyzed without a privacy concern, because it is not sent to an external cloud.",
        ),
      },
      {
        title: p("Beklemede şifreleme", "Encryption at rest"),
        body: p(
          "Veriler kayıtlıyken şifrelenir. Diskte duran büro verisi açık metin olarak bırakılmaz.",
          "Data is encrypted while it is stored. Firm data sitting on disk is not left in plain text.",
        ),
      },
      {
        title: p("Rol ve yetki", "Roles and permissions"),
        body: p(
          "Bir veriye yalnızca o veri için yetkilendirilmiş kullanıcılar erişebilir ve onu düzenleyebilir. Roller, büronuzun iç düzenine göre tanımlanır.",
          "Only users permitted for a particular set of data can access and edit it. Roles are defined according to the firm's own structure.",
        ),
      },
    ],
    note: p(
      "Taslak ve özet bir başlangıçtır. Hukuki değerlendirme, strateji ve imza avukata aittir.",
      "A draft or a summary is a starting point. Legal judgment, strategy, and signature belong to the lawyer.",
    ),
  },
  security: {
    eyebrow: p("Gizlilik", "Confidentiality"),
    title: p("Müvekkil evrakı bürodan çıkmaz.", "Client documents do not leave the firm."),
    lead: p(
      "Avukatlık sırrı ve KVKK, genel bulut sohbetleriyle pazarlık konusu olmaz. Avusistan bu yüzden modeli büronuzun kendi tesislerinde çalıştırır.",
      "Professional secrecy and KVKK are not something to trade away for a public chat tool. Avusistan runs the model on the firm's own premises.",
    ),
    items: [
      {
        title: p("Yerinde model", "On-premises model"),
        body: p(
          "Yapay zekâ, hukuk büronuzun sunucularında barındırılır. İnceleme için evrak büro dışına gönderilmez.",
          "The AI is hosted on the law firm's servers. Documents are not sent outside the firm to be reviewed.",
        ),
      },
      {
        title: p("KVKK", "KVKK"),
        body: p(
          "6698 sayılı Kanun, kişisel verinin güvenli ve amaçla sınırlı işlenmesini ister. Avusistan, veriyi büro dışındaki bir modele aktarmadan çalışacak biçimde tasarlanır.",
          "Law No. 6698 requires personal data to be processed securely and for a limited purpose. Avusistan is designed so data is not transferred to a model outside the firm.",
        ),
      },
      {
        title: p("Kayıtlı veri şifreli", "Stored data stays encrypted"),
        body: p(
          "Beklemedeki veriler şifrelenir. Yetkisi olmayan kişi, diske düşmüş evrakı açık metin olarak okuyamaz.",
          "Data at rest is encrypted. Someone without permission cannot read stored documents as plain text.",
        ),
      },
      {
        title: p("Yetkisiz erişim kapalı", "No access without permission"),
        body: p(
          "Görme ve düzenleme hakkı role bağlıdır. İlgili veriye yalnızca o veri için yetkilendirilmiş kullanıcı ulaşır.",
          "Viewing and editing depend on role. Only a user permitted for that data can reach it.",
        ),
      },
    ],
  },
  delivery: {
    eyebrow: p("Tekniko", "Tekniko"),
    title: p(
      "Kurulumdan iyileştirmeye kadar yanınızdayız.",
      "From installation through optimization, we stay with the firm.",
    ),
    lead: p(
      "Büronuzun ayrı bir yapay zekâ ekibi kurması gerekmez. Tekniko Yazılım Çözümleri kurulumu, uygulamayı, desteği ve iyileştirmeyi üstlenir.",
      "The firm does not need to hire its own AI team. Tekniko Yazılım Çözümleri handles installation, implementation, support, and optimization.",
    ),
    steps: [
      {
        title: p("Kurulum", "Installation"),
        body: p(
          "Model, hukuk büronuzun sunucularına yerleştirilir.",
          "The model is installed on the law firm's servers.",
        ),
      },
      {
        title: p("Uygulama", "Implementation"),
        body: p(
          "Roller, yetkiler ve belge akışı büronuzun düzenine göre tanımlanır.",
          "Roles, permissions, and the document flow are set to the firm's structure.",
        ),
      },
      {
        title: p("Destek", "Support"),
        body: p(
          "Kullanım sürdükçe Tekniko yanınızdadır.",
          "Tekniko stays available as the firm uses the service.",
        ),
      },
      {
        title: p("İyileştirme", "Optimization"),
        body: p(
          "Model ve iş akışı, büronuzun gereksinimine göre geliştirilir.",
          "The model and the workflow are improved for the firm's requirements.",
        ),
      },
    ],
  },
  pricing: {
    eyebrow: p("Fiyat", "Pricing"),
    title: p(
      "Teklif, büronuzun ölçüsüne göre hazırlanır.",
      "The quote follows the size of the firm.",
    ),
    body: p(
      "Liste fiyatı yayınlamıyoruz. Bedel, hukuk bürosunun büyüklüğüne ve ihtiyaç duyulan yapay zekâ modeline göre belirlenir. Doğru kapsam için büronuzu kısaca yazmanız yeter.",
      "We do not publish a rate card. The fee depends on the size of the law firm and the AI model required. A short note about your firm is enough to scope it.",
    ),
    button: p("Fiyat için yazın", "Write for pricing"),
    or: p("veya doğrudan", "or write directly"),
  },
};

export const about = {
  meta: {
    title: p("Hakkımızda | Avusistan", "About | Avusistan"),
    description: p(
      "Avusistan, Tekniko Yazılım Çözümleri'nin hukuk büroları için kurduğu yerinde yapay zekâ hizmetidir. Kurulum, uygulama, destek ve iyileştirme Tekniko'dadır.",
      "Avusistan is the on-premises AI service Tekniko Yazılım Çözümleri installs for law firms, including implementation, support, and optimization.",
    ),
  },
  hero: {
    eyebrow: p("Avusistan", "Avusistan"),
    title: p("Hukuk bürosunun kendi yapay zekâsı.", "The law firm's own AI."),
    lead: p(
      "Avusistan, Tekniko Yazılım Çözümleri tarafından hukuk bürolarına sunulan özel, yerinde bir yapay zekâ hizmetidir. Amaç, avukatın işini hızlandırmak ve bunu müvekkil gizliliğinden ödün vermeden yapmaktır.",
      "Avusistan is a private, on-premises AI service offered to law firms by Tekniko Yazılım Çözümleri. It is meant to speed the lawyer's work without giving up client confidentiality.",
    ),
  },
  why: {
    eyebrow: p("Neden yerinde", "Why on premises"),
    title: p(
      "Evrak büro dışına çıktığında sır da çıkar.",
      "When the papers leave the firm, confidentiality leaves with them.",
    ),
    body: p(
      "Genel sohbet araçları, müvekkil evrakını büro dışındaki sunuculara taşır. Avukatlık sırrı ve 6698 sayılı KVKK bakımından bu, çoğu büro için kabul edilemez. Avusistan'da model büronuzun tesislerinde çalışır. Belge analizi, taslak ve soru-cevap bu sınırın içinde kalır.",
      "General chat tools move client documents onto servers outside the firm. For professional secrecy and KVKK (Law No. 6698), that is unacceptable for most practices. With Avusistan the model runs on the firm's premises. Document analysis, drafts, and questions stay inside that boundary.",
    ),
  },
  service: {
    eyebrow: p("Tekniko ne yapar", "What Tekniko does"),
    title: p(
      "Kurulum bir başlangıçtır. Hizmet orada bitmez.",
      "Installation is the start. The service does not end there.",
    ),
    lead: p(
      "Avusistan bir dosya bırakılıp unutulan bir yazılım değildir. Tekniko Yazılım Çözümleri modeli büronuza kurar, işinize uyarlar, destekler ve iyileştirir.",
      "Avusistan is not software left behind in a folder. Tekniko Yazılım Çözümleri installs the model, fits it to the practice, supports it, and keeps improving it.",
    ),
    steps: [
      {
        title: p("Kurulum", "Installation"),
        body: p(
          "Model, büronuzun sunucu ortamına yerleştirilir. Büro, sistemi kendi başına ayağa kaldırmak zorunda kalmaz.",
          "The model is placed in the firm's server environment. The firm does not have to stand the system up alone.",
        ),
      },
      {
        title: p("Uygulama", "Implementation"),
        body: p(
          "Kim hangi dosyayı görür, kim düzenler; belge türleri ve günlük akış büronuzla birlikte tanımlanır.",
          "Who can see a file, who can edit it, which documents matter, and how the day runs: these are defined with the firm.",
        ),
      },
      {
        title: p("Destek", "Support"),
        body: p(
          "Sorular ve aksaklıklar Tekniko'ya yazılır. Büro içinde ayrı bir yapay zekâ ekibi şart değildir.",
          "Questions and problems come to Tekniko. A separate AI team inside the firm is not required.",
        ),
      },
      {
        title: p("İyileştirme", "Optimization"),
        body: p(
          "Kullanım oturdukça model ve akış, büronuzun gerçek işine göre geliştirilir.",
          "As use settles, the model and the workflow are improved around the firm's actual work.",
        ),
      },
    ],
  },
  principles: {
    eyebrow: p("Güvenlik ilkeleri", "Security principles"),
    title: p("Sır, mimarinin parçasıdır.", "Confidentiality is part of the architecture."),
    items: [
      {
        title: p("Müvekkil gizliliği", "Client confidentiality"),
        body: p(
          "Müvekkil dokümantasyonu büro dışındaki bir modele gönderilmez.",
          "Client documentation is not sent to a model outside the firm.",
        ),
      },
      {
        title: p("KVKK", "KVKK"),
        body: p(
          "Kişisel veri, büro tesislerinde ve amaçla sınırlı işlenecek biçimde ele alınır.",
          "Personal data is handled on the firm's premises, and only for the firm's purpose.",
        ),
      },
      {
        title: p("Beklemede şifreleme", "Encryption at rest"),
        body: p("Kayıtlı veriler şifrelenir.", "Stored data is encrypted."),
      },
      {
        title: p("Yetki", "Permission"),
        body: p(
          "Bir veriye erişim ve düzenleme, yalnızca o veri için yetkilendirilmiş kullanıcılardadır.",
          "Access and editing are limited to users permitted for that data.",
        ),
      },
    ],
  },
  who: {
    eyebrow: p("Kimler için", "Who it is for"),
    title: p(
      "Tek avukatlı bürodan kalabalık ofise.",
      "From a solo practice to a large office.",
    ),
    body: p(
      "Kapsam büronun büyüklüğüne ve seçilen modele göre değişir. Bu yüzden hazır bir paket dayatmayız. Fiyat, hukuk bürosunun ölçeğine ve yapay zekâ modeli gereksinimlerine göre belirlenir.",
      "Scope changes with the size of the firm and the model required. We do not force a ready-made package. Pricing is set from the scale of the law firm and the AI model requirements.",
    ),
  },
  lawyer: {
    title: p("Son söz avukattadır.", "The last word stays with the lawyer."),
    body: p(
      "Avusistan inceler, özetler ve taslak çıkarır. Hukuki muhakeme, müvekkile karşı sorumluluk ve imza avukattadır.",
      "Avusistan reviews, summarizes, and drafts. Legal reasoning, responsibility to the client, and signature remain with the lawyer.",
    ),
  },
};

export const contact = {
  meta: {
    title: p("İletişim | Avusistan", "Contact | Avusistan"),
    description: p(
      "Avusistan fiyatı büronuzun büyüklüğüne ve model gereksinimine göre belirlenir. Teklif için info@teknikoyazilimcozumleri.com adresine yazın.",
      "Avusistan pricing depends on your firm's size and model requirements. Write to info@teknikoyazilimcozumleri.com for a quote.",
    ),
  },
  hero: {
    eyebrow: p("İletişim", "Contact"),
    title: p("Büronuza özel fiyat için yazın.", "Write for a price that fits your firm."),
    lead: p(
      "Fiyat, hukuk bürosunun büyüklüğüne ve yapay zekâ modeli gereksinimlerine göre belirlenir. Kurulum, uygulama, destek ve iyileştirme teklifin içindedir.",
      "Pricing is based on the size of the law firm and the AI model requirements. Installation, implementation, support, and optimization are part of the engagement.",
    ),
  },
  checklistTitle: p("Yazarken şunlar yeter", "A useful note includes"),
  checklist: [
    p("Büroda kaç avukat çalıştığı", "How many lawyers work at the firm"),
    p(
      "Hangi işlerin hızlanması gerektiği: sözleşme incelemesi, dilekçe, dosya özeti, soru-cevap",
      "Which work should speed up: contract review, pleadings, file summaries, questions and answers",
    ),
    p(
      "Varsa sunucu ortamınız hakkında kısa bir not",
      "A short note on your server environment, if you already have one",
    ),
  ],
  direct: p("Doğrudan yazın", "Write directly"),
  form: {
    title: p("Teklif formu", "Quote form"),
    note: p(
      "Gönder'e bastığınızda e-posta uygulamanız açılır ve ileti bu adrese hazırlanır.",
      "When you press send, your email app opens with the message addressed here.",
    ),
    name: p("Ad soyad", "Full name"),
    firm: p("Büro adı", "Firm name"),
    email: p("E-posta", "Email"),
    phone: p("Telefon", "Phone"),
    optional: p("isteğe bağlı", "optional"),
    size: p("Büro ölçeği", "Firm size"),
    sizePlaceholder: p("Seçin", "Select"),
    sizes: [
      p("1–5 avukat", "1–5 lawyers"),
      p("6–20 avukat", "6–20 lawyers"),
      p("21–50 avukat", "21–50 lawyers"),
      p("50 ve üzeri avukat", "50 or more lawyers"),
    ],
    message: p("Mesaj", "Message"),
    namePh: p("Adınız ve soyadınız", "Your name"),
    firmPh: p("Hukuk bürosunun adı", "Name of the law firm"),
    emailPh: p("ornek@buro.com", "name@firm.com"),
    phonePh: p("05xx xxx xx xx", "+90 xxx xxx xx xx"),
    messagePh: p(
      "Büronuzun büyüklüğünü ve modelden beklediğiniz işi yazın.",
      "Describe the size of the firm and the work you want the model to take on.",
    ),
    submit: p("E-posta ile gönder", "Send by email"),
    status: p(
      "E-posta uygulamanız açıldıysa ileti hazırdır. Açılmazsa adresi kopyalayıp doğrudan yazın.",
      "If your email app opened, the message is ready. If it did not, copy the address and write directly.",
    ),
  },
};
