const benefits = [
  {
    title: 'Cilt Dostu',
    text: 'Kimyasal kalintilar yerine dogal icerikler ile cildin dengesini korur.',
    icon: '🍃',
  },
  {
    title: 'Dogal Icerikler',
    text: 'Bitkisel yaglar ve ozlerden uretilir, sade bir bakim deneyimi sunar.',
    icon: '🌿',
  },
  {
    title: 'Zararli Kimyasal Yok',
    text: 'Paraben, SLS ve sentetik renklendiriciler icermez.',
    icon: '🧪',
  },
  {
    title: 'El Yapimi',
    text: 'Sinirli sayida, ozenli ve sevgiyle uretilen dogal sabunlar.',
    icon: '🤲',
  },
]

const contactItems = [
  {
    title: 'Instagram',
    value: '@Nature',
    detail: 'Takip ederek yeni urunlerden haberdar olun.',
    href: 'https://instagram.com/nature',
    icon: '📷',
  },
  {
    title: 'WhatsApp',
    value: '+90 530 000 00 00',
    detail: 'Mesajlarinizi birakabilirsiniz, en kisa surede donus yapariz.',
    href: 'https://wa.me/905300000000',
    icon: '💬',
  },
]

function App() {
  return (
    <>
      <header className="hero section" id="anasayfa">
        <nav className="top-nav">
          <a href="#anasayfa" className="brand">
            NATURE
          </a>
        </nav>

        <div className="hero-content">
          <div className="hero-card reveal">
            <p className="eyebrow">DOGAL • EL YAPIMI • SAF</p>
            <h1>Dogadan Gelen Saf Dokunus</h1>
            <p>
              Dogal icerikli el yapimi sabunlarimiz ile cildinize hak ettigi ozeni
              gosterin.
            </p>
            <div className="cta-row">
              <a href="#alisveris" className="btn btn-primary">
                Alisverise Basla
              </a>
              <a href="#iletisim" className="btn btn-ghost">
                Bize Ulas
              </a>
            </div>
          </div>

          <div className="hero-visual reveal">
            <img src="/sabun-hero.png" alt="Dogal sabun urunleri" />
          </div>
        </div>
      </header>

      <main>
        <section className="section reveal" id="hikayemiz">
          <div className="story-grid">
            <div className="story-visual">
              <img src="/sabun-hikaye.png" alt="Dogal el yapimi sabunlar" />
            </div>
            <div>
              <p className="eyebrow">HIKAYEMIZ</p>
              <h2>Dogalliga Donus Bir Tutkuyla Basladi</h2>
              <p>
                Cildimize surdugumuz urunlerin ne kadar onemli oldugunu fark
                ettigimizde, kendi sabunumuzu uretmeye karar verdik. Geleneksel
                yontemlerle, dogal iceriklerle ve sevgiyle urettigimiz sabunlari
                sizinle bulusturuyoruz.
              </p>
            </div>
          </div>
        </section>

        <section className="section reveal" id="neden-dogal">
          <p className="eyebrow center">NEDEN DOGAL SABUN?</p>
          <div className="benefits-grid">
            {benefits.map((item) => (
              <article key={item.title} className="info-card">
                <span className="icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="alisveris">
          <p className="eyebrow center">ALISVERISE BASLAYIN</p>
          <div className="shop-grid">
            <a
              href="https://www.shopier.com/"
              target="_blank"
              rel="noreferrer"
              className="shop-card"
            >
              <div>
                <h3>Shopier Magazamiz</h3>
                <p>Tum urunlerimize goz atin ve guvenle alisveris yapin.</p>
              </div>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="https://ikas.com/"
              target="_blank"
              rel="noreferrer"
              className="shop-card secondary"
            >
              <div>
                <h3>Ikas Magazamiz</h3>
                <p>Hizli bir deneyim ile urunlerimize kolayca ulasin.</p>
              </div>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="section reveal" id="iletisim">
          <p className="eyebrow center">BIZE ULASIN</p>
          <div className="contact-grid">
            {contactItems.map((item) => (
              <a key={item.title} href={item.href} className="contact-card">
                <span className="icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p className="contact-value">{item.value}</p>
                <p>{item.detail}</p>
              </a>
            ))}
            <article className="contact-card stay">
              <h3>Ozel Siparis ve Toplu Alim</h3>
              <p>
                Hediyelik set, etkinlik veya toplu alim talepleriniz icin bize
                WhatsApp ya da Instagram uzerinden ulasin.
              </p>
              <div className="contact-actions">
                <a href="https://wa.me/905300000000" target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href="https://instagram.com/nature" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="section footer">
        <a href="#anasayfa" className="brand">
          NATURE
        </a>
        <p>Dogal icerikli el yapimi sabunlar ile doganin iyiligini tasiyoruz.</p>
        <small>© 2026 Nature. Tum haklari saklidir.</small>
      </footer>
    </>
  )
}

export default App