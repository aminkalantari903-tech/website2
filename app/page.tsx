import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  Bell,
  Bot,
  Check,
  CheckCheck,
  ChevronLeft,
  CircleCheck,
  Clock3,
  Forward,
  MessageCircle,
  MoonStar,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Workflow,
} from 'lucide-react'

const roles = [
  {
    icon: MessageCircle,
    title: 'منشی پیام',
    description: 'پیام‌ها را بخواند، به سؤال‌های پرتکرار جواب بدهد و مشتری آمادهٔ خرید را خبر کند.',
    tag: 'پاسخ‌گویی',
  },
  {
    icon: WalletCards,
    title: 'حسابدار پیامکی',
    description: 'واریزی‌ها و رسیدها را مرتب کند تا دخل‌وخرج کسب‌وکارتان از قلم نیفتد.',
    tag: 'مالی',
  },
  {
    icon: PackageCheck,
    title: 'پیگیر سفارش',
    description: 'از ثبت سفارش تا رسیدن به دست مشتری، هر سفارش را قدم‌به‌قدم دنبال کند.',
    tag: 'سفارش‌ها',
  },
  {
    icon: MoonStar,
    title: 'گزارشگر شبانه',
    description: 'آخر شب خلاصهٔ پیام‌ها، سفارش‌ها و کارهای مهم فردا را برایتان بفرستد.',
    tag: 'گزارش',
  },
]

const steps = [
  { number: '۱', title: 'نقش را انتخاب کن', text: 'بگو چه کاری روی دوش تیمت مانده؛ پیشکار مناسبش را پیدا کن.' },
  { number: '۲', title: 'پیام را فوروارد کن', text: 'پیشکار را به گفت‌وگوی کاری وصل کن؛ بدون جابه‌جایی بین ابزارها.' },
  { number: '۳', title: 'کار حساس را تأیید کن', text: 'قبل از هر اقدام مهم، تصمیم نهایی همیشه با توست.' },
]

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#top" aria-label="پیشکار، صفحهٔ اصلی">
      <span className="brand-icon"><Workflow size={20} strokeWidth={2.2} /></span>
      <span>پیشکار</span>
    </a>
  )
}

function ChatPreview() {
  return (
    <div className="preview-wrap" aria-label="نمونهٔ گفت‌وگوی پیشکار با مدیر فروشگاه">
      <div className="preview-orbit orbit-one" />
      <div className="preview-orbit orbit-two" />
      <div className="chat-window">
        <div className="chat-topbar">
          <div className="chat-person">
            <span className="avatar"><Bot size={21} /></span>
            <span><strong>منشی پیام</strong><small><i className="online-dot" /> پیشکار شما · آنلاین</small></span>
          </div>
          <button className="more-button" aria-label="گزینه‌های گفت‌وگو">···</button>
        </div>
        <div className="chat-date">امروز، ۱۰:۴۲</div>
        <div className="message-bubble customer-message">
          سلام، سفارشم هنوز ارسال نشده. می‌شه پیگیری کنید؟
          <span className="message-time">۱۰:۴۲</span>
        </div>
        <div className="forwarded-note"><Forward size={13} /> پیام فورواردشده از فروشگاه شما</div>
        <div className="message-bubble assistant-message">
          <span className="assistant-label"><Sparkles size={13} /> منشی پیام</span>
          سلام! سفارش #۲۸۴۱ را بررسی می‌کنم.
          <span className="message-time">۱۰:۴۲ <CheckCheck size={13} /></span>
        </div>
        <div className="approval-card">
          <div className="approval-heading"><span className="approval-icon"><ShieldCheck size={17} /></span><strong>نیاز به تأیید شما</strong></div>
          <p>آماده‌ام به مشتری اطلاع بدهم که سفارش امروز ارسال می‌شود.</p>
          <div className="approval-actions"><button className="approve-button"><Check size={15} /> تأیید و ارسال</button><button className="edit-button">ویرایش پیام</button></div>
        </div>
        <div className="chat-composer"><span>پیام خود را بنویسید…</span><span className="send-button"><ArrowUpLeft size={17} /></span></div>
      </div>
      <div className="float-note note-top"><span className="note-icon"><Bell size={16} /></span><span><b>هیچ پیامی جا نمی‌ماند</b><small>پاسخ‌گویی، حتی وقتی نیستید</small></span></div>
      <div className="float-note note-bottom"><span className="note-icon note-check"><CircleCheck size={17} /></span><span><b>تأیید با شماست</b><small>پیشکار پیشنهاد می‌دهد، شما تصمیم می‌گیرید</small></span></div>
    </div>
  )
}

export default function Page() {
  return (
    <main id="top" className="site-shell">
      <div className="announcement"><span className="announcement-pill">شروع به کار</span><span>پیشکار از همین حالا در بله کنار کسب‌وکار شماست</span><a href="#how-it-works">بیشتر بدانید <ChevronLeft size={14} /></a></div>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="main-nav" aria-label="ناوبری اصلی">
            <a href="#roles">پیشکارها</a><a href="#how-it-works">چطور کار می‌کند</a><a href="#trust">امنیت و اختیار</a>
          </nav>
          <div className="header-actions"><a className="login-link" href="#start">ورود</a><a className="button button-dark button-small" href="#start">شروع رایگان <ArrowLeft size={15} /></a></div>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> همکار هوشمند، درست در دل گفت‌وگوهای شما</div>
            <h1>کارهای روزمره را<br />بسپار به <span className="headline-accent">پیشکار.</span></h1>
            <p className="hero-description">پیشکار، کارمندان هوشمند کسب‌وکار شماست؛ در بله پیام‌ها را پیگیری می‌کند، سفارش‌ها را مرتب می‌کند و برای کارهای حساس، اول از شما اجازه می‌گیرد.</p>
            <div className="hero-actions"><a className="button button-primary" href="#start">پیشکارم را انتخاب می‌کنم <ArrowLeft size={17} /></a><a className="text-link" href="#how-it-works"><span className="play-icon">▶</span> ببینید چطور کار می‌کند</a></div>
            <div className="hero-proof"><div className="proof-avatars" aria-hidden="true"><span>م</span><span>ر</span><span>س</span></div><p><strong>برای وقتِ باارزش شما</strong><br />طراحی‌شده برای کسب‌وکارهای آنلاین</p></div>
          </div>
          <ChatPreview />
        </div>
        <div className="hero-footer"><span><span className="small-check"><Check size={12} /></span> راه‌اندازی ساده، بدون ابزار پیچیده</span><span className="hero-footer-separator" /><span>فعلاً در بله <span className="platform-arrow">←</span> روبیکا در راه است</span></div>
      </section>

      <section className="roles-section section-pad" id="roles">
        <div className="section-heading"><div><div className="section-kicker">همکار مناسبِ کارتان</div><h2>برای هر کاری، یک پیشکار.</h2></div><p>به‌جای یک ابزار همه‌کاره، پیشکارهایی را انتخاب کنید که دقیقاً برای کارهای روزانهٔ شما ساخته شده‌اند.</p></div>
        <div className="roles-grid">{roles.map(({ icon: Icon, title, description, tag }) => <article className="role-card" key={title}><div className="role-card-top"><span className="role-icon"><Icon size={21} strokeWidth={1.8} /></span><span className="role-tag">{tag}</span></div><h3>{title}</h3><p>{description}</p><a href="#start" className="role-link">آشنایی با این پیشکار <ArrowLeft size={14} /></a></article>)}</div>
      </section>

      <section className="workflow-section section-pad" id="how-it-works">
        <div className="workflow-intro"><div className="section-kicker kicker-light">از گفت‌وگو تا انجام کار</div><h2>ساده، مثل یک پیام.</h2><p>لازم نیست جریان کارتان را عوض کنید. پیشکار را به گفت‌وگوی خود بیاورید و کار را به او بسپارید.</p><a className="button button-paper" href="#start">شروع با پیشکار <ArrowLeft size={16} /></a></div>
        <div className="steps-list">{steps.map((step, index) => <article className="step-row" key={step.number}><span className="step-number">{step.number}</span><div className="step-content"><h3>{step.title}</h3><p>{step.text}</p></div>{index < steps.length - 1 && <span className="step-connector" aria-hidden="true" />}</article>)}</div>
      </section>

      <section className="trust-section section-pad" id="trust">
        <div className="trust-mark"><ShieldCheck size={26} strokeWidth={1.7} /></div><div className="trust-copy"><div className="section-kicker">هوشمند، نه خودسر</div><h2>اختیار کار همیشه دست شماست.</h2><p>پیشکار کارهای تکراری را انجام می‌دهد و کارهای حساس را برای تأیید شما نگه می‌دارد. هیچ پیام مهمی بدون اجازهٔ شما ارسال نمی‌شود.</p></div><div className="trust-points"><div><BadgeCheck size={17} /><span>تأیید پیش از اقدام حساس</span></div><div><Clock3 size={17} /><span>گزارش روشن از کارهای انجام‌شده</span></div><div><ShieldCheck size={17} /><span>شما همیشه تصمیم‌گیرنده‌اید</span></div></div>
      </section>

      <section className="closing-section" id="start"><div className="closing-content"><div className="closing-spark"><Sparkles size={20} /></div><p className="section-kicker">وقتِ کارهای مهم‌تر رسیده</p><h2>یک پیشکار خوب،<br />پشتِ هر کسب‌وکار خوب.</h2><p className="closing-description">با یک کار شروع کنید. پیشکارهای بیشتر، هر وقت آماده بودید.</p><a className="button button-primary" href="https://ble.ir" target="_blank" rel="noreferrer">شروع در بله <ArrowLeft size={17} /></a><span className="closing-note"><Check size={13} /> شروع آسان، همراهی قدم‌به‌قدم</span></div></section>

      <footer className="site-footer"><Brand /><p>همکار هوشمند کسب‌وکارهای آنلاین</p><div className="footer-links"><a href="#roles">پیشکارها</a><a href="#how-it-works">راهنما</a><a href="#trust">حریم اختیار</a></div><span className="copyright">© پیشکار · برای وقتِ باارزش شما</span></footer>
    </main>
  )
}
