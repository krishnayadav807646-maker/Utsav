"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Check, ChevronDown, Heart, MapPin, Search, ShieldCheck, Sparkles, Star } from "lucide-react";

const categories = [
  { name: "Wedding Decor", icon: "✦", count: "120+ vendors" },
  { name: "Catering", icon: "♨", count: "85+ vendors" },
  { name: "Photography", icon: "◎", count: "64+ vendors" },
  { name: "Venues", icon: "⌂", count: "42+ venues" },
  { name: "Lighting", icon: "✧", count: "38+ vendors" },
  { name: "Music & DJ", icon: "♫", count: "55+ vendors" },
];

const vendors = [
  { name: "The Royal Mandap Co.", type: "Wedding Decor · Faridabad", price: "₹45,000", rating: "4.9", image: "photo-1519225421980-715cb0215aed", tag: "Most loved" },
  { name: "Aangan Celebrations", type: "Event Styling · Delhi NCR", price: "₹32,000", rating: "4.8", image: "photo-1464366400600-7168b8af9bc3", tag: "Top rated" },
  { name: "Lens & Light Stories", type: "Photography · Faridabad", price: "₹28,000", rating: "4.9", image: "photo-1537633552985-df8429e8048b", tag: "Popular" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">A little more magic in every celebration <span>Discover Utsav <ArrowRight size={13}/></span></div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">u</span><span>utsav<small>CELEBRATE EVERY MOMENT</small></span></a>
        <nav><a href="#explore">Explore</a><a href="#vendors">Find vendors</a><a href="#how">How it works</a></nav>
        <div className="nav-actions"><a className="login" href="#login">Log in</a><a className="outline-btn" href="#vendor">List your business <ArrowRight size={15}/></a></div>
      </header>

      <section className="hero">
        <div className="hero-image"/>
        <div className="hero-shade"/>
        <div className="hero-content wrap">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="eyebrow light"><Sparkles size={14}/> YOUR DAY. YOUR WAY. YOUR UTSAV.</div>
            <h1>Make room for<br/><em>beautiful</em> moments.</h1>
            <p>From the first little detail to the grandest celebration, find people who make it unforgettable.</p>
            <a href="#explore" className="gold-btn">Plan your celebration <ArrowRight size={17}/></a>
          </motion.div>
          <div className="hero-note"><span>01 / 03</span><i/> Thoughtfully planned. Beautifully remembered.</div>
        </div>
        <div className="search-panel wrap">
          <div className="search-field"><MapPin/><div><small>LOCATION</small><strong>Faridabad, Haryana</strong></div><ChevronDown size={16}/></div>
          <div className="search-field"><Sparkles/><div><small>CELEBRATION TYPE</small><strong>What are you planning?</strong></div><ChevronDown size={16}/></div>
          <div className="search-field"><CalendarDays/><div><small>EVENT DATE</small><strong>Add your date</strong></div></div>
          <button className="search-btn"><Search size={18}/> Find my vendors</button>
        </div>
      </section>

      <section className="intro wrap" id="explore">
        <div><div className="eyebrow"><span/> THE ART OF CELEBRATING</div><h2>Every occasion deserves<br/>a little <em>extraordinary.</em></h2></div>
        <p className="intro-copy">The right people turn a gathering into a memory. Explore handpicked event professionals for every kind of celebration.</p>
      </section>

      <section className="category-grid wrap">
        {categories.map((c, i) => <motion.a whileHover={{ y: -6 }} transition={{ duration: .2 }} href="#vendors" className="category" key={c.name}><span className="category-icon">{c.icon}</span><strong>{c.name}</strong><small>{c.count}</small><ArrowRight className="category-arrow" size={17}/></motion.a>)}
      </section>

      <section className="vendors-section" id="vendors"><div className="wrap">
        <div className="section-heading"><div><div className="eyebrow"><span/> THE PEOPLE BEHIND THE MAGIC</div><h2>Meet your kind of <em>perfect.</em></h2></div><a className="text-link" href="#vendors">Explore all vendors <ArrowRight size={16}/></a></div>
        <div className="vendor-grid">{vendors.map((v, i) => <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }} className="vendor-card" key={v.name}><div className="vendor-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${v.image}?auto=format&fit=crop&w=900&q=85)` }}><span className="vendor-tag">{v.tag}</span><button className="heart" aria-label="Save vendor"><Heart size={18}/></button></div><div className="vendor-info"><div className="vendor-title"><div><h3>{v.name}</h3><p>{v.type}</p></div><span className="rating"><Star size={14} fill="currentColor"/> {v.rating}</span></div><div className="vendor-bottom"><span>Packages from <b>{v.price}</b></span><a href="#booking">View details <ArrowRight size={14}/></a></div></div></motion.article>)}</div>
      </div></section>

      <section className="promise wrap" id="how"><div className="promise-copy"><div className="eyebrow"><span/> THE UTSAV PROMISE</div><h2>Less planning stress.<br/><em>More living the moment.</em></h2><p>One thoughtful place to discover trusted professionals, compare what matters and bring your celebration together.</p><div className="promise-points"><div><ShieldCheck/><span><b>Verified professionals</b><small>Vendors reviewed before they join.</small></span></div><div><Check/><span><b>Bookings you can trust</b><small>Clear details at every step.</small></span></div></div></div><div className="promise-image"><div className="image-caption"><Sparkles/><span>Made for moments<br/><b>that stay with you.</b></span></div></div></section>

      <section className="cta"><div className="wrap cta-inner"><div className="eyebrow light"><Sparkles size={14}/> YOUR CELEBRATION STARTS HERE</div><h2>Something wonderful<br/>is <em>just around the corner.</em></h2><a href="#explore" className="gold-btn">Let’s make it happen <ArrowRight size={17}/></a></div></section>
      <footer><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">u</span><span>utsav<small>CELEBRATE EVERY MOMENT</small></span></a><p>Bringing people, places and celebrations together.</p><small>© 2026 Utsav. Made for your moments.</small></div></footer>
    </main>
  );
}
