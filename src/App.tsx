import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Flame,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Star,
  Utensils,
  Users,
  X,
} from 'lucide-react';

type Category = 'All' | 'Signature Meals' | 'Biryani & Rice' | 'Starters & Sides' | 'Beverages & Desserts';
type MenuItem = {
  name: string;
  tamilName?: string;
  category: Exclude<Category, 'All'>;
  description: string;
  price: string;
  vegetarian: boolean;
  imageLabel: string;
};

type GalleryImage = {
  src: string;
  title: string;
  alt: string;
  size: 'tall' | 'wide' | 'standard';
};

const whatsappNumber = '919994447599';
const whatsappGreeting = 'Hi Eiyarkai Manpanai Unavagam! I would like to book a table.';
const mapsQuery = 'Eiyarkai Manpanai Unavagam, Bypass Road, behind Gowri Theater, Komarapalayam, Tamil Nadu 638183';
const logo = '/file_0000000073888211bc46fc59ae56ff68.png';
const heroImage = '/Screenshot_2026-12-21-16-52-54-28_3d9111e2d3171bf4882369f490c087b4.jpg';
const entranceImage = '/Screenshot_2026-12-21-16-52-14-55_3d9111e2d3171bf4882369f490c087b4.jpg';
const diningImage = '/Screenshot_2026-12-21-16-51-44-39_3d9111e2d3171bf4882369f490c087b4.jpg';
const menuCardImage = '/Screenshot_2026-12-21-16-37-31-34_3d9111e2d3171bf4882369f490c087b4.jpg';
const blankDishImage = '/assets/blankimage1.png';

const categories: Category[] = ['All', 'Signature Meals', 'Biryani & Rice', 'Starters & Sides', 'Beverages & Desserts'];

const menuItems: MenuItem[] = [
  { name: 'Veg Clear Soup', category: 'Starters & Sides', description: 'A clean, delicate broth with garden vegetables and pepper.', price: '₹80', vegetarian: true, imageLabel: 'Soup placeholder' },
  { name: 'Baby Corn Soup', category: 'Starters & Sides', description: 'Tender baby corn in a warm, comforting house broth.', price: '₹80', vegetarian: true, imageLabel: 'Soup placeholder' },
  { name: 'Tomato Soup', category: 'Starters & Sides', description: 'Slow-simmered tomato, garlic and a gentle South Indian spice finish.', price: '₹80', vegetarian: true, imageLabel: 'Soup placeholder' },
  { name: 'Mushroom Soup', category: 'Starters & Sides', description: 'Earthy mushrooms folded into a silky, peppery soup.', price: '₹80', vegetarian: true, imageLabel: 'Soup placeholder' },
  { name: 'Sweet Corn Soup', category: 'Starters & Sides', description: 'A soothing sweet corn soup with a light, savoury finish.', price: '₹80', vegetarian: true, imageLabel: 'Soup placeholder' },
  { name: 'Hot & Sour Veg Soup', category: 'Starters & Sides', description: 'Bright vinegar, fresh vegetables and a warming chilli kick.', price: '₹80', vegetarian: true, imageLabel: 'Soup placeholder' },
  { name: 'Egg Soup', category: 'Starters & Sides', description: 'A traditional egg drop soup finished with herbs and pepper.', price: '₹80', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Nattukozhi Soup', tamilName: 'நாட்டுக்கோழி சூப்', category: 'Signature Meals', description: 'Country chicken simmered slowly with whole spices for deep flavour.', price: '₹100', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Sweet Corn Chicken Soup', category: 'Starters & Sides', description: 'Sweet corn, tender chicken and a fragrant house stock.', price: '₹100', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Hot & Sour Chicken Soup', category: 'Starters & Sides', description: 'Chicken, fresh vegetables and a balanced hot-and-sour broth.', price: '₹100', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Crab Soup', category: 'Signature Meals', description: 'A coastal-style crab broth with aromatic spices.', price: '₹100', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Nandu Soup', tamilName: 'நண்டு சூப்', category: 'Signature Meals', description: 'Crab cooked with pepper, garlic and a generous traditional spice mix.', price: '₹110', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Eiyarkai Special Soup', category: 'Signature Meals', description: 'Our chef’s signature clay-pot soup, made for slow, earthy comfort.', price: '₹110', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Aattukaal Soup', tamilName: 'ஆட்டுக்கால் சூப்', category: 'Signature Meals', description: 'A nourishing mutton leg broth, patiently cooked for a rich finish.', price: '₹110', vegetarian: false, imageLabel: 'Soup placeholder' },
  { name: 'Nattukozhi Kaatu Varuval', category: 'Signature Meals', description: 'Country chicken tossed with roasted spices and curry leaves.', price: 'Ask us', vegetarian: false, imageLabel: 'Dish placeholder' },
  { name: 'Mutton Pallipalayam', category: 'Signature Meals', description: 'A rustic Kongu favourite with shallots, chilli and toasted coconut.', price: 'Ask us', vegetarian: false, imageLabel: 'Dish placeholder' },
  { name: 'Clay-Pot Biryani', category: 'Biryani & Rice', description: 'Fragrant rice and traditional masala, slow-cooked the manpanai way.', price: 'Ask us', vegetarian: false, imageLabel: 'Dish placeholder' },
  { name: 'Nallampatti Vadai', category: 'Starters & Sides', description: 'Crisp, spiced lentil fritters made fresh for the table.', price: 'Ask us', vegetarian: true, imageLabel: 'Dish placeholder' },
  { name: 'Fresh Lime Soda', category: 'Beverages & Desserts', description: 'A bright, refreshing cooler to accompany your meal.', price: 'Ask us', vegetarian: true, imageLabel: 'Beverage placeholder' },
  { name: 'Traditional Dessert', category: 'Beverages & Desserts', description: 'Ask our team about today’s sweet finish from the kitchen.', price: 'Ask us', vegetarian: true, imageLabel: 'Dessert placeholder' },
];

const galleryImages: GalleryImage[] = [
  { src: heroImage, title: 'A table under the open sky', alt: 'Outdoor seating at Eiyarkai Manpanai Unavagam', size: 'wide' },
  { src: diningImage, title: 'Come hungry, leave happy', alt: 'Rustic outdoor dining area with tables and chairs', size: 'tall' },
  { src: entranceImage, title: 'The welcome begins here', alt: 'Traditional entrance to the restaurant', size: 'standard' },
  { src: menuCardImage, title: 'From our kitchen', alt: 'Restaurant menu card showing soup varieties', size: 'standard' },
  { src: diningImage, title: 'Gather around the table', alt: 'Family-friendly restaurant seating', size: 'wide' },
];

const timeSlots = ['11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [welcomeVisible, setWelcomeVisible] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [bookingMessage, setBookingMessage] = useState('');
  const [booking, setBooking] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    preference: 'Family Seating',
    notes: '',
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setWelcomeVisible(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedImage || welcomeVisible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage, welcomeVisible]);

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  const openWhatsApp = (message: string) => {
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!booking.name || !booking.phone || !booking.date || !booking.time) {
      setBookingMessage('Please fill in your name, phone, date and time before continuing.');
      return;
    }

    const message = [
      'Hello Eiyarkai Manpanai Unavagam, I would like to book a table.',
      '',
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Date: ${booking.date}`,
      `Time: ${booking.time}`,
      `Guests: ${booking.guests}`,
      `Dining preference: ${booking.preference}`,
      booking.notes ? `Special requests: ${booking.notes}` : '',
    ].filter(Boolean).join('\n');

    setBookingMessage('Opening WhatsApp with your booking details…');
    openWhatsApp(message);
  };

  const quickOrder = (dish: MenuItem) => {
    openWhatsApp(`Hi Eiyarkai Manpanai Unavagam! I would like to enquire about ${dish.name} (${dish.price}).`);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink">
      {welcomeVisible && (
        <div className="welcome-screen fixed inset-0 z-[100] flex items-center justify-center bg-forest px-6">
          <div className="welcome-glow" />
          <div className="relative flex flex-col items-center text-center">
            <div className="welcome-logo-wrap mb-8 flex h-40 w-40 items-center justify-center rounded-full border border-cream/20 bg-ink/30 p-3 shadow-2xl sm:h-48 sm:w-48">
              <img src={logo} alt="Eiyarkai Manpanai Unavagam logo" className="h-full w-full rounded-full object-cover" />
            </div>
            <p className="mb-3 font-sans text-[10px] font-semibold uppercase tracking-[0.35em] text-clay-light">Komarapalayam · Tamil Nadu</p>
            <p className="font-serif text-2xl text-cream sm:text-3xl">Vanakkam, welcome to our table</p>
            <div className="mt-7 h-px w-20 bg-clay-light/60" />
          </div>
        </div>
      )}

      <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-forest/95 text-cream shadow-lg shadow-forest/10 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#home" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
            <img src={logo} alt="Eiyarkai Manpanai Unavagam" className="h-11 w-11 rounded-full border border-cream/20 object-cover" />
            <div className="leading-none">
              <p className="font-serif text-lg tracking-tight text-cream">Eiyarkai</p>
              <p className="mt-1 font-sans text-[9px] font-semibold uppercase tracking-[0.19em] text-clay-light">Manpanai Unavagam</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {['About', 'Menu', 'Gallery', 'Reserve', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase() === 'reserve' ? 'reserve' : item.toLowerCase()}`} className="nav-link text-xs font-semibold uppercase tracking-[0.16em] text-cream/75 hover:text-clay-light">
                {item === 'Reserve' ? 'Reserve a Table' : item}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={`tel:+${whatsappNumber}`} className="text-xs font-semibold text-cream/70 transition-colors hover:text-cream">+91 99944 47599</a>
            <button onClick={() => openWhatsApp(whatsappGreeting)} className="button-shine rounded-full bg-clay px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-clay/20 transition hover:-translate-y-0.5 hover:bg-clay-light">
              Book via WhatsApp
            </button>
          </div>

          <button className="rounded-full p-2 text-cream lg:hidden" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation">
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav className="mobile-nav border-t border-cream/10 bg-forest px-5 pb-6 pt-3 lg:hidden" aria-label="Mobile navigation">
            {['About', 'Menu', 'Gallery', 'Reserve', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="block border-b border-cream/10 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream/80">
                {item === 'Reserve' ? 'Reserve a Table' : item}
              </a>
            ))}
            <button onClick={() => openWhatsApp(whatsappGreeting)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-clay px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
              <MessageCircle size={16} /> Book via WhatsApp
            </button>
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="hero-section relative flex min-h-[760px] items-end overflow-hidden bg-forest pt-24 sm:min-h-[830px]">
          <img src={heroImage} alt="Outdoor dining at Eiyarkai Manpanai Unavagam" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,31,16,0.9)_0%,rgba(15,31,16,0.53)_45%,rgba(15,31,16,0.16)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,31,16,0.84)_0%,transparent_55%)]" />
          <div className="hero-line absolute left-5 top-[30%] hidden h-40 w-px bg-clay-light/70 sm:left-10 sm:block lg:left-16" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3 text-clay-light">
                <span className="h-px w-10 bg-clay-light" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.28em]">The taste of tradition</span>
              </div>
              <h1 className="max-w-xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] text-cream sm:text-7xl lg:text-[84px]">Experience authentic <span className="italic text-clay-light">mud-pot</span> dining.</h1>
              <p className="mt-7 max-w-lg font-sans text-base leading-7 text-cream/80 sm:text-lg">Traditional recipes slow-cooked in natural clay pots for rich, earthy flavours in the heart of Komarapalayam.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' })} className="button-shine flex items-center justify-center gap-3 rounded-full bg-clay px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-xl shadow-clay/20 transition hover:-translate-y-1 hover:bg-clay-light">
                  Book a Table on WhatsApp <ArrowRight size={16} />
                </button>
                <a href="#menu" className="flex items-center justify-center gap-3 rounded-full border border-cream/50 bg-ink/10 px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-sm transition hover:border-cream hover:bg-cream hover:text-forest">Explore Menu <ChevronDown size={15} /></a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-cream/20 pt-5 text-xs text-cream/75">
                <span className="flex items-center gap-1.5 text-clay-light"><Star size={14} fill="currentColor" /> 4.1 / 5</span>
                <span>2,300+ happy diners</span>
                <span className="hidden h-1 w-1 rounded-full bg-cream/50 sm:block" />
                <span>Open daily · 11 AM – 10 PM</span>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 right-5 hidden -rotate-90 items-center gap-4 text-[9px] font-bold uppercase tracking-[0.3em] text-cream/60 lg:flex lg:right-12"><span>Scroll to savour</span><span className="h-px w-12 bg-cream/40" /></div>
        </section>

        <section id="about" className="relative overflow-hidden bg-cream px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div className="relative mx-auto w-full max-w-lg lg:mx-0">
              <div className="absolute -left-4 -top-4 h-28 w-28 border-l border-t border-clay/50" />
              <div className="image-frame relative overflow-hidden p-3">
                <img src={entranceImage} alt="The traditional entrance to Eiyarkai Manpanai Unavagam" className="h-[420px] w-full object-cover sm:h-[510px]" />
                <div className="absolute bottom-8 left-8 max-w-[180px] bg-cream/95 p-4 shadow-xl">
                  <p className="font-serif text-2xl leading-none text-forest">Made with patience.</p>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-clay">Since day one</p>
                </div>
              </div>
              <div className="absolute -bottom-7 -right-5 flex h-24 w-24 items-center justify-center rounded-full bg-clay text-center shadow-lg sm:-right-8">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cream/40"><span className="font-serif text-sm leading-tight text-white">Pure<br />tradition</span></div>
              </div>
            </div>
            <div>
              <div className="section-kicker"><span className="h-px w-8 bg-clay" /> Our story</div>
              <h2 className="mt-5 max-w-xl font-serif text-4xl leading-[1.08] tracking-[-0.03em] text-forest sm:text-6xl">A little closer to <span className="italic text-clay">home.</span></h2>
              <p className="mt-7 max-w-xl font-sans text-base leading-8 text-ink/70">At Eiyarkai, we believe the best meals take their time. Our kitchen brings back the wisdom of cooking in manpanai — natural clay pots that let every spice, grain and tender piece of meat find its fullest flavour.</p>
              <p className="mt-4 max-w-xl font-sans text-base leading-8 text-ink/70">With fresh local ingredients, traditional Tamil spices and a table made for families, we serve food that feels familiar from the very first bite.</p>
              <div className="mt-10 grid gap-5 border-t border-ink/10 pt-7 sm:grid-cols-3">
                {[
                  { icon: Flame, title: '100% Clay Pot Cooking', text: 'Slow, earthy and full of character.' },
                  { icon: Leaf, title: 'Fresh Local Ingredients', text: 'Simple produce, honest flavour.' },
                  { icon: Users, title: 'Family-Friendly Ambiance', text: 'A table for every generation.' },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="feature-item">
                    <Icon size={22} strokeWidth={1.5} className="text-clay" />
                    <h3 className="mt-4 font-serif text-lg leading-tight text-forest">{title}</h3>
                    <p className="mt-2 text-xs leading-5 text-ink/55">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="menu-section bg-forest px-5 py-24 text-cream sm:px-8 sm:py-32 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <div className="section-kicker text-clay-light"><span className="h-px w-8 bg-clay-light" /> From the manpanai</div>
                <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.08] tracking-[-0.03em] sm:text-6xl">Good food starts with <span className="italic text-clay-light">good time.</span></h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-cream/65">The menu card below is a guide to our kitchen. Dishes marked “Ask us” are prepared fresh — enquire on WhatsApp for today’s availability and price.</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-cream/60"><span className="h-2 w-2 rounded-full bg-clay-light" /> Vegetarian <span className="ml-3 h-2 w-2 rounded-full bg-terracotta-dark" /> Non-vegetarian</div>
            </div>
            <div className="scrollbar-hide mt-12 flex gap-2 overflow-x-auto border-b border-cream/15 pb-3">
              {categories.map((category) => (
                <button key={category} onClick={() => setActiveCategory(category)} className={`whitespace-nowrap rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition ${activeCategory === category ? 'bg-clay text-white' : 'border border-cream/15 text-cream/60 hover:border-cream/40 hover:text-cream'}`}>
                  {category}
                </button>
              ))}
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredItems.map((dish) => (
                <article key={dish.name} className="menu-card group flex flex-col overflow-hidden rounded-sm border border-cream/10 bg-cream/[0.06]">
                  <div className="dish-placeholder relative flex h-44 items-center justify-center overflow-hidden bg-forest-dark">
                    <img src={blankDishImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
                    <div className="relative flex flex-col items-center gap-2 text-center text-clay-light/80"><Utensils size={22} strokeWidth={1.3} /><span className="text-[9px] font-bold uppercase tracking-[0.18em]">{dish.imageLabel}</span></div>
                    <span className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full ${dish.vegetarian ? 'bg-leaf text-cream' : 'bg-clay text-white'}`}><span className="h-2 w-2 rounded-full border border-current" /></span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3"><div><h3 className="font-serif text-xl leading-tight text-cream">{dish.name}</h3>{dish.tamilName && <p className="mt-1 text-[11px] text-clay-light">{dish.tamilName}</p>}</div><span className="shrink-0 font-serif text-lg text-clay-light">{dish.price}</span></div>
                    <p className="mt-3 flex-1 text-xs leading-5 text-cream/55">{dish.description}</p>
                    <button onClick={() => { setSelectedDish(dish); quickOrder(dish); }} className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-clay-light transition group-hover:gap-3">Enquire on WhatsApp <ArrowRight size={14} /></button>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-cream/15 pt-7 sm:flex-row"><p className="text-center text-xs text-cream/55 sm:text-left">Need a dish photo? We’ve left a clean placeholder ready for your final food photography.</p><button onClick={() => openWhatsApp('Hi Eiyarkai Manpanai Unavagam! I would like to enquire about the menu.')} className="flex items-center gap-2 rounded-full border border-clay-light/50 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-clay-light transition hover:bg-clay hover:text-white">Quick order / ask the kitchen <MessageCircle size={15} /></button></div>
          </div>
        </section>

        <section id="reserve" className="booking-section relative overflow-hidden bg-sand px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <div className="absolute -right-28 top-20 h-72 w-72 rounded-full border border-clay/10 sm:h-96 sm:w-96" />
          <div className="absolute -right-16 top-32 h-56 w-56 rounded-full border border-clay/10 sm:h-80 sm:w-80" />
          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div className="pt-2"><div className="section-kicker"><span className="h-px w-8 bg-clay" /> Your table awaits</div><h2 className="mt-5 max-w-md font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-forest sm:text-6xl">Make it a meal to <span className="italic text-clay">remember.</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-ink/65">Tell us when you’re coming and we’ll have the warmest seat ready. Your request opens WhatsApp so our team can confirm it personally.</p><div className="mt-10 space-y-4 border-t border-ink/10 pt-6 text-sm text-ink/70"><div className="flex items-center gap-3"><Clock3 size={18} className="text-clay" /><span>Open daily, 11:00 AM – 10:00 PM</span></div><div className="flex items-center gap-3"><MessageCircle size={18} className="text-clay" /><span>Fast confirmation via WhatsApp</span></div></div></div>
            <form onSubmit={handleBooking} className="booking-card relative rounded-sm bg-cream p-6 shadow-2xl shadow-forest/10 sm:p-10">
              <div className="mb-8 flex items-center justify-between border-b border-ink/10 pb-5"><div><p className="font-serif text-2xl text-forest">Reserve your table</p><p className="mt-1 text-xs text-ink/50">All fields marked with * are required.</p></div><CalendarDays size={26} className="text-clay" strokeWidth={1.5} /></div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field-label">Full name *<input required value={booking.name} onChange={(event) => setBooking({ ...booking, name: event.target.value })} placeholder="Your name" className="field-input" /></label>
                <label className="field-label">Phone number *<input required type="tel" value={booking.phone} onChange={(event) => setBooking({ ...booking, phone: event.target.value })} placeholder="+91 99944 47599" className="field-input" /></label>
                <label className="field-label">Date of visit *<input required type="date" value={booking.date} min={new Date().toISOString().split('T')[0]} onChange={(event) => setBooking({ ...booking, date: event.target.value })} className="field-input" /></label>
                <label className="field-label">Time slot *<select required value={booking.time} onChange={(event) => setBooking({ ...booking, time: event.target.value })} className="field-input"><option value="">Choose a time</option>{timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}</select></label>
                <label className="field-label">Number of guests<select value={booking.guests} onChange={(event) => setBooking({ ...booking, guests: event.target.value })} className="field-input">{Array.from({ length: 20 }, (_, index) => <option key={index + 1} value={`${index + 1}`}>{index + 1} {index === 0 ? 'guest' : 'guests'}</option>)}<option value="20+">20+ guests</option></select></label>
                <label className="field-label">Dining preference<select value={booking.preference} onChange={(event) => setBooking({ ...booking, preference: event.target.value })} className="field-input"><option>Family Seating</option><option>AC Hall</option><option>Normal Dining</option></select></label>
              </div>
              <label className="field-label mt-5">Special requests / pre-order notes<textarea value={booking.notes} onChange={(event) => setBooking({ ...booking, notes: event.target.value })} placeholder="Birthday, allergies, dishes you’d like us to prepare…" rows={3} className="field-input resize-none" /></label>
              {bookingMessage && <p className="mt-5 flex items-center gap-2 text-xs text-clay"><Check size={15} /> {bookingMessage}</p>}
              <button type="submit" className="button-shine mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-clay px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-clay-light">Confirm Booking on WhatsApp <MessageCircle size={17} /></button>
            </form>
          </div>
        </section>

        <section id="gallery" className="bg-cream px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><div className="section-kicker"><span className="h-px w-8 bg-clay" /> Around our table</div><h2 className="mt-5 font-serif text-4xl leading-none tracking-[-0.03em] text-forest sm:text-6xl">A place with a <span className="italic text-clay">story.</span></h2></div><p className="max-w-xs text-sm leading-6 text-ink/55 sm:text-right">Open skies, warm conversations and the colours of a true South Indian welcome.</p></div><div className="gallery-grid mt-12 grid auto-rows-[180px] gap-3 sm:auto-rows-[220px] sm:grid-cols-4">{galleryImages.map((image, index) => <button key={`${image.title}-${index}`} onClick={() => setSelectedImage(image)} className={`gallery-item group relative overflow-hidden text-left ${image.size === 'tall' ? 'row-span-2' : image.size === 'wide' ? 'col-span-2' : ''}`}><img src={image.src} alt={image.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent opacity-70" /><div className="absolute bottom-0 left-0 p-5"><p className="font-serif text-xl text-cream">{image.title}</p><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.15em] text-clay-light">View story</span></div></button>)}</div></div>
        </section>

        <section id="contact" className="contact-section bg-forest px-5 py-24 text-cream sm:px-8 sm:py-32 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"><div><div className="section-kicker text-clay-light"><span className="h-px w-8 bg-clay-light" /> Come find us</div><h2 className="mt-5 max-w-lg font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-6xl">Your next favourite table is <span className="italic text-clay-light">here.</span></h2><div className="mt-10 space-y-7"><div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-clay-light" size={21} strokeWidth={1.5} /><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-cream/50">Address</p><p className="mt-2 max-w-xs text-sm leading-6 text-cream/80">Bypass Road, behind Gowri Theater,<br />Komarapalayam, Tamil Nadu 638183, India</p></div></div><div className="flex gap-4"><Clock3 className="mt-1 shrink-0 text-clay-light" size={21} strokeWidth={1.5} /><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-cream/50">Opening hours</p><p className="mt-2 text-sm leading-6 text-cream/80">Monday – Sunday<br />11:00 AM – 10:00 PM</p></div></div><div className="flex gap-4"><Phone className="mt-1 shrink-0 text-clay-light" size={21} strokeWidth={1.5} /><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-cream/50">Call or WhatsApp</p><a href={`tel:+${whatsappNumber}`} className="mt-2 block text-sm text-cream/80 transition hover:text-clay-light">+91 99944 47599 <span className="text-cream/40">(099944 47599)</span></a></div></div></div><div className="mt-10 flex flex-wrap gap-3"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-clay px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-clay-light">Get directions <ArrowRight size={15} /></a><button onClick={() => openWhatsApp(whatsappGreeting)} className="flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-cream transition hover:border-clay-light hover:text-clay-light">Chat on WhatsApp <MessageCircle size={15} /></button></div></div><div className="map-frame min-h-[370px] overflow-hidden border-8 border-cream/10 bg-ink shadow-2xl sm:min-h-[490px]"><iframe title="Eiyarkai Manpanai Unavagam location map" src={`https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`} className="h-full min-h-[370px] w-full grayscale-[0.35] sm:min-h-[490px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div>
        </section>
      </main>

      <footer className="border-t border-cream/10 bg-forest-dark px-5 py-12 text-cream sm:px-8 lg:px-12"><div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]"><div><div className="flex items-center gap-3"><img src={logo} alt="Eiyarkai logo" className="h-12 w-12 rounded-full object-cover" /><p className="font-serif text-xl">Eiyarkai</p></div><p className="mt-5 max-w-xs text-xs leading-6 text-cream/50">Authentic traditional flavours, cooked in clay pots.</p></div><div><p className="footer-heading">Explore</p><div className="mt-4 space-y-3 text-xs text-cream/55"><a href="#about" className="block hover:text-clay-light">Our story</a><a href="#menu" className="block hover:text-clay-light">Menu</a><a href="#gallery" className="block hover:text-clay-light">Gallery</a><a href="#reserve" className="block hover:text-clay-light">Reserve a table</a></div></div><div><p className="footer-heading">Visit</p><p className="mt-4 max-w-[190px] text-xs leading-6 text-cream/55">Bypass Road, behind Gowri Theater, Komarapalayam, Tamil Nadu 638183</p></div><div><p className="footer-heading">Open daily</p><p className="mt-4 text-xs leading-6 text-cream/55">11:00 AM – 10:00 PM<br /><a href={`tel:+${whatsappNumber}`} className="text-clay-light">+91 99944 47599</a></p></div></div><div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-[10px] uppercase tracking-[0.12em] text-cream/35 sm:flex-row"><p>© 2026 Eiyarkai Manpanai Unavagam. All rights reserved.</p><p>Cooked slow. Served warm.</p></div></footer>

      <button onClick={() => openWhatsApp(whatsappGreeting)} className="whatsapp-float group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#238636] text-white shadow-xl shadow-forest/30 transition hover:scale-105 sm:bottom-7 sm:right-7" aria-label="Chat or book a table on WhatsApp"><MessageCircle size={26} fill="currentColor" /><span className="pointer-events-none absolute right-16 whitespace-nowrap rounded bg-forest px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-cream opacity-0 transition group-hover:opacity-100">Chat / Book Table</span></button>

      {selectedImage && <div className="fixed inset-0 z-[90] flex items-center justify-center bg-forest/95 p-5" onClick={() => setSelectedImage(null)}><button className="absolute right-5 top-5 rounded-full border border-cream/20 p-2 text-cream" onClick={() => setSelectedImage(null)} aria-label="Close gallery preview"><X size={22} /></button><div className="max-h-[90vh] max-w-5xl" onClick={(event) => event.stopPropagation()}><img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[76vh] w-auto max-w-full object-contain shadow-2xl" /><p className="mt-5 font-serif text-2xl text-cream">{selectedImage.title}</p></div></div>}
      {selectedDish && <div className="sr-only" aria-live="polite">{selectedDish.name} selected</div>}
    </div>
  );
}

export default App;
