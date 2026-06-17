import { useState, useEffect, useRef } from "react";

const WHATSAPP = "https://wa.me/923014313667";

const PRIMARY = "#e02424";
const SECONDARY = "#f59e0b";
const BG = "#181210";
const CARD = "#1e1a18";
const GLASS = "rgba(30,26,24,0.75)";

const menuCategories = ["Starters","Burgers","Wraps","Pizza","Chinese","Chicken Steak","Shawarma","Pasta","Sandwich","Ice Cream","Drinks","Sauce Dips"];

const menuData = {
  Starters: [
    { name:"Plain Fries", price:"99", sizes:"Small", desc:"Crispy golden french fries, lightly salted", img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=600&auto=format&fit=crop" },
    { name:"Plain Fries", price:"249", sizes:"Regular", desc:"Crispy golden french fries, lightly salted", img:"https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=600&auto=format&fit=crop" },
    { name:"Masala Fries", price:"349", desc:"Fries tossed in zesty masala spice blend", img:"https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=600&auto=format&fit=crop" },
    { name:"Loaded Fries", price:"349", desc:"Fries loaded with cheese sauce and grilled chicken", img:"https://images.unsplash.com/photo-1573080496219-bb964701c43f?q=80&w=600&auto=format&fit=crop" },
    { name:"Honey Wings", price:"349", sizes:"4 Pieces", desc:"Sweet and savory honey glazed chicken wings", img:"https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=600&auto=format&fit=crop" },
    { name:"Fried Wings", price:"299", sizes:"4 Pieces", desc:"Classic crispy fried chicken wings", img:"https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=600&auto=format&fit=crop" },
    { name:"Chicken Strips", price:"349", sizes:"4 Pieces", desc:"Tender, crispy golden chicken strips", img:"https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop" },
  ],
  Burgers: [
    { name:"Zinger Burger", price:"399", desc:"Crispy chicken breast with fresh lettuce and mayo", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Patty Burger", price:"349", desc:"Classic juicy chicken patty with house sauce", img:"https://images.unsplash.com/photo-1586816001966-79b736744398?q=80&w=600&auto=format&fit=crop" },
    { name:"Mexican Burger", price:"499", desc:"Spicy burger with jalapenos and Mexican sauce", img:"https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop" },
    { name:"Chicken Grill Burger", price:"449", desc:"Juicy grilled chicken breast burger with herbs", img:"https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=600&auto=format&fit=crop" },
  ],
  Wraps: [
    { name:"Crispy Tortilla Wrap", price:"349", desc:"Crispy chicken in a soft tortilla with fresh veggies", img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Mexican Tortilla Wrap", price:"449", desc:"Spicy Mexican style chicken wrap with salsa", img:"https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=600&auto=format&fit=crop" },
    { name:"Twister Wrap", price:"349", desc:"Classic twister with crispy chicken and sauce", img:"https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop" },
    { name:"Gen Z Special Wrap", price:"399", desc:"Our signature house special loaded wrap", img:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop" },
  ],
  Pizza: [
    { name:"Chicken Tikka", price:"499", sizes:"S 499 / M 999 / L 1499 / Family 1999", desc:"Classic spicy chicken tikka on rich tomato base", img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Chicken Fajita", price:"499", sizes:"S 499 / M 999 / L 1499 / Family 1999", desc:"Mexican fajita flavor with colorful bell peppers", img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop" },
    { name:"Cheese Lover", price:"449", sizes:"S 449 / M 849 / L 1399 / Family 1899", desc:"Loaded with layers of premium mozzarella", img:"https://images.unsplash.com/photo-1571407970349-bc81e71e5f02?q=80&w=600&auto=format&fit=crop" },
    { name:"Bon Fire Pizza", price:"499", sizes:"S 499 / M 999 / L 1499 / Family 1999", desc:"Spicy and smoky grilled chicken flavor", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { name:"Mali Boti Pizza", price:"549", sizes:"S 549 / M 1049 / L 1549 / Family 2099", desc:"Creamy malai boti chicken with herbs", img:"https://images.unsplash.com/photo-1548369937-47519962c11a?q=80&w=600&auto=format&fit=crop" },
    { name:"Gen-Z Special Pizza", price:"599", sizes:"S 599 / M 1049 / L 1549 / Family 2099", desc:"Our ultimate fully loaded house special pizza", img:"https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Kabab Stuff Pizza", price:"599", sizes:"S 599 / M 1049 / L 1549 / Family 2099", desc:"Stuffed crust packed with seekh kabab", img:"https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=600&auto=format&fit=crop" },
    { name:"Pepperoni Pizza", price:"499", sizes:"S 499 / M 849 / L 1399 / Family 1999", desc:"Classic spiced beef pepperoni all over", img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop" },
  ],
  Chinese: [
    { name:"Chicken Manchurian", price:"749", desc:"Sweet and sour chicken in rich sauce with rice", img:"https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Chicken Shashlik", price:"799", desc:"Tangy tomato-based gravy with rice", img:"https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=600&auto=format&fit=crop" },
    { name:"Kung Pao Chicken", price:"889", desc:"Spicy stir-fry with roasted peanuts, served with rice", img:"https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=600&auto=format&fit=crop" },
    { name:"Chicken Chilli Dry", price:"728", desc:"Spicy dry chicken with green chilies and rice", img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600&auto=format&fit=crop" },
    { name:"Chicken Chowmein", price:"498", desc:"Stir-fried noodles with chicken and vegetables", img:"https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=600&auto=format&fit=crop" },
    { name:"Chicken Cashew Nut", price:"999", desc:"Premium cashew nut chicken stir-fry with rice", img:"https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=600&auto=format&fit=crop" },
    { name:"Egg Fried Rice", price:"399", desc:"Classic Chinese style egg fried rice", img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop" },
    { name:"Garlic Rice", price:"449", desc:"Aromatic garlic infused fried rice", img:"https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=600&auto=format&fit=crop" },
  ],
  "Chicken Steak": [
    { name:"Moroccan Steak", price:"799", desc:"Grilled chicken steak with Moroccan spiced sauce", img:"https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=600&auto=format&fit=crop" },
    { name:"Tarragon Steak", price:"748", desc:"Chicken steak with creamy tarragon herb sauce", img:"https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=600&auto=format&fit=crop" },
    { name:"Mushroom Steak", price:"799", desc:"Grilled steak with rich creamy mushroom sauce", img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop" },
  ],
  Shawarma: [
    { name:"Gen-Z Special Chicken Shawarma", price:"348", desc:"Loaded signature shawarma with special house sauce", img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Classic Chicken Shawarma", price:"298", desc:"Traditional style chicken shawarma with garlic sauce", img:"https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop" },
  ],
  Pasta: [
    { name:"Alfredo Pasta", price:"448", desc:"Creamy white sauce pasta with grilled chicken", img:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Penne Pasta", price:"398", desc:"Penne in a rich red tomato sauce with chicken", img:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=600&auto=format&fit=crop" },
  ],
  Sandwich: [
    { name:"Club Sandwich", price:"399", desc:"Triple-decker club with chicken, cheese and veggies", img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop", best:true },
    { name:"Tikka Sandwich", price:"349", desc:"Spicy tikka marinated chicken sandwich", img:"https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=600&auto=format&fit=crop" },
    { name:"BBQ Sandwich", price:"349", desc:"Smoky BBQ chicken with caramelized onions", img:"https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=600&auto=format&fit=crop" },
    { name:"Cocktail Sandwich", price:"299", desc:"Delicate mini sandwiches with unique fillings", img:"https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=600&auto=format&fit=crop" },
  ],
  "Ice Cream": [
    { name:"Chocolate", price:"149", desc:"Rich creamy chocolate ice cream scoop", img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop" },
    { name:"Vanilla", price:"149", desc:"Classic smooth vanilla bean ice cream", img:"https://images.unsplash.com/photo-1570197571499-166b36435e9f?q=80&w=600&auto=format&fit=crop" },
    { name:"Strawberry", price:"149", desc:"Fresh strawberry flavored frozen delight", img:"https://images.unsplash.com/photo-1488900128323-21503983a07e?q=80&w=600&auto=format&fit=crop" },
    { name:"Pistachio", price:"149", desc:"Exotic pistachio flavored premium ice cream", img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop" },
  ],
  Drinks: [
    { name:"300ml Soft Drink", price:"80", desc:"Chilled carbonated soft drink can", img:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=600&auto=format&fit=crop" },
    { name:"500ml Soft Drink", price:"120", desc:"Large chilled carbonated soft drink bottle", img:"https://images.unsplash.com/photo-1527960471264-932f39eb5846?q=80&w=600&auto=format&fit=crop" },
    { name:"1 Liter Drink", price:"180", desc:"Family size soft drink bottle", img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600&auto=format&fit=crop" },
    { name:"Fresh Juice", price:"199", desc:"Freshly squeezed seasonal fruit juice", img:"https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=600&auto=format&fit=crop" },
  ],
  "Sauce Dips": [
    { name:"Cheese Sauce", price:"80", desc:"Warm creamy melted cheese dipping sauce", img:"https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?q=80&w=600&auto=format&fit=crop" },
    { name:"Chipotle Sauce", price:"60", desc:"Rich creamy chipotle dip", img:"https://images.unsplash.com/photo-1563889958749-625da3d7e19c?q=80&w=600&auto=format&fit=crop" },
    { name:"Garlic / BBQ Sauce", price:"60", desc:"Classic garlic or smoky BBQ dip", img:"https://images.unsplash.com/photo-1558818498-28c1e002b655?q=80&w=600&auto=format&fit=crop" },
    { name:"Gen Z Special Sauce", price:"60", desc:"Our exclusive signature house dip", img:"https://images.unsplash.com/photo-1571197119738-c83e2b3b1ab7?q=80&w=600&auto=format&fit=crop" },
  ],
};

const deals = [
  { id:1, name:"Deal 1", price:"777", desc:"2 Zinger Burger + 500ml Drink", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop", items:["2x Zinger Burger","500ml Soft Drink"], weekend:false },
  { id:2, name:"Deal 2", price:"1777", desc:"2 Zinger Burger + 7\" Medium Pizza + 1ltr Drink", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop", items:["2x Zinger Burger","7\" Medium Pizza","1ltr Soft Drink"], weekend:false },
  { id:3, name:"Deal 3", price:"888", desc:"1 Wrap + 1 Sandwich + 500ml Drink", img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop", items:["1x Crispy Wrap","1x Club Sandwich","500ml Soft Drink"], weekend:false },
  { id:4, name:"Deal 4", price:"1777", desc:"4 Zinger Burger + 1 Small Pizza + 1ltr Drink", img:"https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop", items:["4x Zinger Burger","1x Small Pizza","1ltr Soft Drink"], weekend:false },
  { id:5, name:"Deal 5", price:"888", desc:"1 Small Pizza + 300ml Drink", img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop", items:["1x Small Pizza (any flavor)","300ml Soft Drink"], weekend:false },
  { id:6, name:"Deal 6", price:"888", desc:"2 Wraps (Any) + 500ml Drink", img:"https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=600&auto=format&fit=crop", items:["2x Wrap (any choice)","500ml Soft Drink"], weekend:false },
  { id:7, name:"Deal 7", price:"1999", desc:"Buy 2 Medium Pizza + 1 Small Pizza Free + 300ml Drink", img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop", items:["2x Medium Pizza","1x Small Pizza FREE","300ml Soft Drink"], weekend:true },
  { id:8, name:"Deal 8", price:"2999", desc:"Buy 2 Large Pizza + 1 Medium Pizza Free + 1ltr Drink", img:"https://images.unsplash.com/photo-1571407970349-bc81e71e5f02?q=80&w=600&auto=format&fit=crop", items:["2x Large Pizza","1x Medium Pizza FREE","1ltr Soft Drink"], weekend:true },
  { id:9, name:"Deal 9", price:"3999", desc:"Buy 2 Family Pizza + 1 Medium Pizza Free + 1ltr Drink", img:"https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=600&auto=format&fit=crop", items:["2x Family Pizza","1x Medium Pizza FREE","1ltr Soft Drink"], weekend:true },
];

const gallery = [
  { url:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop", cat:"Burgers", alt:"Juicy Zinger Burger" },
  { url:"https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop", cat:"Pizza", alt:"Fresh Baked Pizza" },
  { url:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop", cat:"Wraps", alt:"Crispy Chicken Wrap" },
  { url:"https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop", cat:"Chinese", alt:"Chicken Manchurian" },
  { url:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", cat:"Desserts", alt:"Ice Cream Dessert" },
  { url:"https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=600&auto=format&fit=crop", cat:"Burgers", alt:"Gourmet Burger Stack" },
  { url:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop", cat:"Pizza", alt:"Hot Pizza Slice" },
  { url:"https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=600&auto=format&fit=crop", cat:"Chinese", alt:"Chow Mein Noodles" },
  { url:"https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop", cat:"Burgers", alt:"Burger Combo Meal" },
  { url:"https://images.unsplash.com/photo-1571407970349-bc81e71e5f02?q=80&w=600&auto=format&fit=crop", cat:"Pizza", alt:"Family Size Pizza" },
  { url:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop", cat:"Pizza", alt:"Cheesy Pizza" },
  { url:"https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop", cat:"Wraps", alt:"Shawarma Wrap" },
];

const reviews = [
  { name:"Ali Raza", rating:5, text:"Best Zinger burger in Lahore! The crunch and flavor are absolutely unmatched. Coming here every week.", date:"Dec 2024" },
  { name:"Fatima Khan", rating:5, text:"Their Gen-Z special pizza is loaded and extremely delicious. The cheese pull is insane!", date:"Jan 2025" },
  { name:"Usman Tariq", rating:4, text:"Great ambiance and fast delivery. The Chinese food was surprisingly authentic. Chicken Manchurian is top-tier.", date:"Nov 2024" },
  { name:"Ayesha Malik", rating:5, text:"Love the Mexican wrap. Spicy, saucy and absolutely perfect. The sauce is incredible.", date:"Feb 2025" },
  { name:"Bilal Ahmed", rating:5, text:"Weekend deals are total value for money. Brought the whole family and everyone loved it!", date:"Mar 2025" },
  { name:"Zainab Shah", rating:4, text:"Good food but gets crowded on weekends. Quality is always consistent though. Worth the wait!", date:"Dec 2024" },
  { name:"Hassan Ali", rating:5, text:"The loaded fries are to die for! I crave them constantly. Great spot on Raiwind road.", date:"Jan 2025" },
  { name:"Sana Zafar", rating:5, text:"Chicken Manchurian was brilliant. Perfect balance of sweet and sour. Will definitely order again.", date:"Feb 2025" },
  { name:"Omar Sheikh", rating:5, text:"Very premium feel for a cafe. Food matches the aesthetics perfectly. A real gem in Dubai Town.", date:"Mar 2025" },
  { name:"Nadia Hussain", rating:4, text:"Tarragon steak is fantastic. Nice creamy sauce. The presentation is also very professional.", date:"Nov 2024" },
  { name:"Kamran Saeed", rating:5, text:"Best late-night food spot on Raiwind road. Always fresh, always hot. Never disappoints!", date:"Oct 2024" },
  { name:"Sadia Qureshi", rating:5, text:"Everything we tried was fresh and delicious. The BBQ sandwich is a hidden gem on the menu!", date:"Jan 2025" },
];

const GALLERY_CATS = ["All","Burgers","Pizza","Wraps","Chinese","Desserts"];
const avatarColors = ["#991b1b","#b45309","#c2410c","#9f1239","#ca8a04","#b91c1c","#a16207"];

function Stars({ n, size=14 }) {
  return (
    <span style={{ display:"inline-flex", gap:2 }}>
      {[1,2,3,4,5].map(s => (
        <svg key={s} width={size} height={size} viewBox="0 0 24 24" fill={s<=n?"#f59e0b":"rgba(255,255,255,0.15)"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </span>
  );
}

function Avatar({ name }) {
  const c = avatarColors[name.charCodeAt(0) % avatarColors.length];
  const initials = name.split(" ").map(n=>n[0]).slice(0,2).join("");
  return (
    <div style={{ width:44, height:44, borderRadius:"50%", background:c, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:16, flexShrink:0 }}>
      {initials}
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuCat, setMenuCat] = useState("Starters");
  const [galCat, setGalCat] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [reviewPage, setReviewPage] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [form, setForm] = useState({ name:"", phone:"", message:"" });
  const [sent, setSent] = useState(false);
  const perPage = 6;
  const totalPages = Math.ceil(reviews.length / perPage);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior:"smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`);
    window.open(`${WHATSAPP}?text=${msg}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const filteredGallery = galCat === "All" ? gallery : gallery.filter(g => g.cat === galCat);
  const visibleReviews = reviews.slice(reviewPage * perPage, (reviewPage+1) * perPage);
  const overallRating = (reviews.reduce((s,r)=>s+r.rating,0)/reviews.length).toFixed(1);

  const s = {
    root: { fontFamily:"'Inter', sans-serif", background:BG, color:"#f5f5f5", minHeight:"100vh", overflowX:"hidden" },
    serif: { fontFamily:"'Playfair Display', Georgia, serif" },
    nav: {
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      background: scrolled ? "rgba(24,18,16,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition:"all 0.3s",
      padding: scrolled ? "12px 0" : "20px 0",
    },
    container: { maxWidth:1200, margin:"0 auto", padding:"0 20px" },
    logo: { fontSize:26, fontWeight:700, color:PRIMARY, letterSpacing:"-0.5px", cursor:"pointer", ...{fontFamily:"'Playfair Display',serif"} },
    glass: { background:GLASS, backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", border:"1px solid rgba(255,255,255,0.08)" },
  };

  const navLinks = ["Home","About","Menu","Deals","Gallery","Reviews","Contact"];

  return (
    <div style={s.root}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={s.nav}>
        <div style={{ ...s.container, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div onClick={() => scrollTo("home")} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
            <span style={s.logo}>Gen·Z<sup style={{ fontSize:12, color:SECONDARY, fontStyle:"italic" }}>Feast</sup></span>
            <div style={{ borderLeft:"1px solid rgba(255,255,255,0.2)", paddingLeft:10, marginLeft:4, display:"none" }}>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.15em", color:"#f5f5f5" }}>CAFÉ</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)" }}>Chinese & Fast Food</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:28, alignItems:"center" }}>
            {navLinks.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.8)", fontSize:12, fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", padding:"4px 0" }}
                onMouseEnter={e => e.target.style.color=PRIMARY} onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.8)"}>
                {l}
              </button>
            ))}
          </div>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" style={{ display:"flex", alignItems:"center", gap:8, background:PRIMARY, color:"#fff", padding:"10px 20px", borderRadius:999, fontWeight:600, fontSize:13, textDecoration:"none", boxShadow:`0 0 16px rgba(220,38,38,0.4)` }}>
            📞 Order Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ position:"relative", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", paddingTop:80 }}>
        <div style={{ position:"absolute", inset:0, zIndex:0 }}>
          <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1800&auto=format&fit=crop" alt="Hero" style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.35 }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, rgba(24,18,16,0.7), rgba(24,18,16,0.4) 40%, rgba(24,18,16,1))" }} />
          <div style={{ position:"absolute", inset:0, background:"radial-gradient(circle at center, rgba(220,38,38,0.15) 0%, transparent 65%)" }} />
        </div>
        <div style={{ position:"relative", zIndex:1, textAlign:"center", maxWidth:800, padding:"0 20px" }}>
          <div style={{ display:"inline-block", border:`1px solid rgba(220,38,38,0.4)`, background:"rgba(220,38,38,0.1)", backdropFilter:"blur(6px)", padding:"6px 18px", borderRadius:999, color:PRIMARY, fontSize:12, fontWeight:600, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:24 }}>
            Chinese & Fast Food Excellence
          </div>
          <h1 style={{ ...s.serif, fontSize:"clamp(2.8rem,7vw,5rem)", fontWeight:700, color:"#fff", marginBottom:20, lineHeight:1.1 }}>
            Experience<br/><span style={{ background:`linear-gradient(90deg, ${PRIMARY}, ${SECONDARY}, ${PRIMARY})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>The Feast</span>
          </h1>
          <p style={{ fontSize:18, color:"rgba(255,255,255,0.75)", marginBottom:36, fontWeight:300 }}>
            Premium flavors. Bold tastes. Unforgettable moments at Gen-Z Cafe.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" style={{ background:PRIMARY, color:"#fff", padding:"14px 30px", borderRadius:999, fontWeight:700, fontSize:16, textDecoration:"none", boxShadow:`0 0 20px rgba(220,38,38,0.4)` }}>Order Now</a>
            <button onClick={() => scrollTo("menu")} style={{ ...s.glass, color:"#fff", padding:"14px 30px", borderRadius:999, fontWeight:700, fontSize:16, cursor:"pointer", border:"none" }}>View Menu</button>
            <button onClick={() => scrollTo("deals")} style={{ background:"transparent", border:`1px solid rgba(245,158,11,0.4)`, color:SECONDARY, padding:"14px 30px", borderRadius:999, fontWeight:700, fontSize:16, cursor:"pointer" }}>Explore Deals</button>
          </div>
          <div style={{ marginTop:52, display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            {[["📍","Raiwind Rd, Lahore"],["⏱","Fast Delivery"],["📞","0301-4313667"]].map(([icon,text]) => (
              <div key={text} style={{ ...s.glass, display:"flex", alignItems:"center", gap:8, padding:"8px 16px", borderRadius:999, fontSize:13, color:"rgba(255,255,255,0.6)" }}>
                <span style={{ fontSize:14 }}>{icon}</span>{text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding:"100px 0" }}>
        <div style={{ ...s.container, display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
          <div style={{ position:"relative" }}>
            <div style={{ position:"absolute", inset:0, background:`linear-gradient(135deg, ${PRIMARY}, ${SECONDARY})`, filter:"blur(80px)", opacity:0.15, borderRadius:"50%" }} />
            <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop" alt="Restaurant" style={{ position:"relative", zIndex:1, width:"100%", height:460, objectFit:"cover", borderRadius:20, boxShadow:"0 20px 60px rgba(0,0,0,0.5)" }} />
            <div style={{ position:"absolute", bottom:-24, right:-24, zIndex:2, ...s.glass, padding:24, borderRadius:16, border:`1px solid rgba(220,38,38,0.3)` }}>
              <div style={{ ...s.serif, fontSize:36, fontWeight:700, color:SECONDARY }}>50+</div>
              <div style={{ fontSize:11, fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase" }}>Premium Items</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize:12, fontWeight:700, color:PRIMARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Our Story</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,3.5vw,2.8rem)", fontWeight:700, marginBottom:20 }}>Bold Flavors for a Modern Generation</h3>
            <p style={{ color:"rgba(255,255,255,0.65)", fontSize:16, lineHeight:1.8, marginBottom:16 }}>
              Born from a passion for bold flavors, Gen-Z Cafe brings together the best of Chinese cuisine and fast food in one unforgettable experience. We believe street food culture deserves to be elevated.
            </p>
            <p style={{ color:"rgba(255,255,255,0.65)", fontSize:16, lineHeight:1.8, marginBottom:36 }}>
              Every dish is crafted with premium ingredients, confident seasoning, and a commitment to quality that you can taste in every bite.
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              {[["Fast Delivery","Hot & fresh to your door"],["Premium Quality","Only the best ingredients"],["Family Friendly","A vibe for everyone"],["Hygienic","Prepared with utmost care"]].map(([t,d]) => (
                <div key={t}>
                  <div style={{ width:40, height:3, background:PRIMARY, borderRadius:99, marginBottom:8 }} />
                  <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{t}</div>
                  <div style={{ fontSize:13, color:"rgba(255,255,255,0.45)" }}>{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ padding:"100px 0", background:CARD }}>
        <div style={s.container}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:12, fontWeight:700, color:SECONDARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Our Menu</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700 }}>Explore Our Full Menu</h3>
          </div>
          {/* Category Tabs */}
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center", marginBottom:40 }}>
            {menuCategories.map(cat => (
              <button key={cat} onClick={() => setMenuCat(cat)} style={{
                padding:"8px 18px", borderRadius:999, fontSize:13, fontWeight:500, cursor:"pointer", transition:"all 0.2s",
                background: menuCat===cat ? PRIMARY : "rgba(255,255,255,0.05)",
                color: menuCat===cat ? "#fff" : "rgba(255,255,255,0.65)",
                border: menuCat===cat ? "none" : "1px solid rgba(255,255,255,0.1)",
                boxShadow: menuCat===cat ? `0 0 14px rgba(220,38,38,0.3)` : "none",
              }}>{cat}</button>
            ))}
          </div>
          {/* Items Grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))", gap:20 }}>
            {(menuData[menuCat]||[]).map((item,i) => (
              <div key={i} style={{ ...s.glass, borderRadius:16, overflow:"hidden", display:"flex", flexDirection:"column", transition:"transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform="translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
                <div style={{ position:"relative", height:180, flexShrink:0 }}>
                  <img src={item.img} alt={item.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} loading="lazy" />
                  <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
                  {item.best && <div style={{ position:"absolute", top:10, right:10, background:SECONDARY, color:BG, fontSize:9, fontWeight:800, padding:"4px 10px", borderRadius:999, letterSpacing:"0.1em" }}>BEST SELLER</div>}
                  <div style={{ position:"absolute", bottom:10, right:10, background:PRIMARY, color:"#fff", fontWeight:700, fontSize:13, padding:"4px 12px", borderRadius:999 }}>Rs. {item.price}</div>
                </div>
                <div style={{ padding:"16px", flex:1, display:"flex", flexDirection:"column" }}>
                  <div style={{ ...s.serif, fontWeight:700, fontSize:15, marginBottom:6 }}>{item.name}</div>
                  <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:8, flex:1, lineHeight:1.5 }}>{item.desc}</div>
                  {item.sizes && <div style={{ fontSize:11, color:SECONDARY, fontWeight:600, background:"rgba(245,158,11,0.1)", padding:"6px 10px", borderRadius:8, marginBottom:10 }}>{item.sizes}</div>}
                  <a href={`${WHATSAPP}?text=I want to order: ${encodeURIComponent(item.name)}`} target="_blank" rel="noreferrer"
                    style={{ display:"block", textAlign:"center", padding:"10px", border:"1px solid rgba(255,255,255,0.1)", borderRadius:12, fontSize:12, fontWeight:600, color:"rgba(255,255,255,0.7)", textDecoration:"none", marginTop:"auto", transition:"all 0.2s" }}
                    onMouseEnter={e => { e.target.style.background=PRIMARY; e.target.style.color="#fff"; e.target.style.borderColor=PRIMARY; }}
                    onMouseLeave={e => { e.target.style.background="transparent"; e.target.style.color="rgba(255,255,255,0.7)"; e.target.style.borderColor="rgba(255,255,255,0.1)"; }}>
                    Add to Order →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEALS */}
      <section id="deals" style={{ padding:"100px 0", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1800&auto=format&fit=crop')", backgroundSize:"cover", backgroundAttachment:"fixed", opacity:0.08 }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, rgba(24,18,16,1) 0%, transparent 20%, transparent 80%, rgba(24,18,16,1) 100%)" }} />
        <div style={{ ...s.container, position:"relative", zIndex:1 }}>
          <div style={{ textAlign:"center", marginBottom:16 }}>
            <div style={{ fontSize:12, fontWeight:700, color:SECONDARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Value For Money</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700 }}>Exclusive Deals</h3>
          </div>
          <p style={{ textAlign:"center", color:"rgba(255,255,255,0.45)", marginBottom:56, fontSize:12, fontWeight:600, letterSpacing:"0.15em", textTransform:"uppercase" }}>
            New Rates — Huge Summer & Eid Discount
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:24 }}>
            {deals.map((deal) => (
              <div key={deal.id} style={{ background:`linear-gradient(135deg, ${CARD}, ${BG})`, border:`1px solid rgba(220,38,38,0.2)`, borderRadius:20, overflow:"hidden", boxShadow:"0 10px 30px rgba(0,0,0,0.5)", transition:"transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform="translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
                <div style={{ height:200, position:"relative" }}>
                  <img src={deal.img} alt={deal.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} loading="lazy" />
                  <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.15))" }} />
                  <div style={{ position:"absolute", bottom:14, left:14 }}>
                    <div style={{ ...s.serif, fontSize:22, fontWeight:800, color:"#fff" }}>{deal.name}</div>
                  </div>
                  <div style={{ position:"absolute", top:14, right:14, background:PRIMARY, color:"#fff", fontWeight:800, fontSize:14, padding:"6px 16px", borderRadius:999 }}>Rs. {deal.price}</div>
                  {deal.weekend && <div style={{ position:"absolute", top:14, left:14, background:SECONDARY, color:BG, fontSize:11, fontWeight:700, padding:"4px 12px", borderRadius:999 }}>WEEKEND ONLY</div>}
                </div>
                <div style={{ padding:22 }}>
                  <p style={{ color:"rgba(255,255,255,0.75)", fontWeight:500, marginBottom:12, fontSize:14 }}>{deal.desc}</p>
                  <ul style={{ marginBottom:20, paddingLeft:0, listStyle:"none" }}>
                    {deal.items.map((item,i) => (
                      <li key={i} style={{ fontSize:12, color:"rgba(255,255,255,0.45)", display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                        <span style={{ width:6, height:6, borderRadius:"50%", background:SECONDARY, flexShrink:0, display:"inline-block" }} />{item}
                      </li>
                    ))}
                  </ul>
                  <a href={`${WHATSAPP}?text=I want to order: ${encodeURIComponent(deal.name + " - Rs." + deal.price)}`} target="_blank" rel="noreferrer"
                    style={{ display:"block", textAlign:"center", padding:"12px", background:PRIMARY, color:"#fff", borderRadius:12, fontWeight:700, fontSize:14, textDecoration:"none" }}>
                    Claim Deal
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding:"100px 0", background:CARD }}>
        <div style={s.container}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:12, fontWeight:700, color:PRIMARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Visual Feast</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700 }}>Food Gallery</h3>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center", marginBottom:32 }}>
            {GALLERY_CATS.map(cat => (
              <button key={cat} onClick={() => setGalCat(cat)} style={{
                padding:"8px 20px", borderRadius:999, fontSize:13, fontWeight:500, cursor:"pointer",
                background: galCat===cat ? PRIMARY : "rgba(255,255,255,0.05)",
                color: galCat===cat ? "#fff" : "rgba(255,255,255,0.6)",
                border: galCat===cat ? "none" : "1px solid rgba(255,255,255,0.1)",
                boxShadow: galCat===cat ? "0 0 14px rgba(220,38,38,0.3)" : "none",
              }}>{cat}</button>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:12 }}>
            {filteredGallery.map((img,i) => (
              <div key={i} onClick={() => setLightbox(img.url)}
                style={{ gridColumn: i%5===0 ? "span 2" : "span 1", gridRow: i%5===0 ? "span 2" : "span 1", aspectRatio: i%5===0 ? "1/1" : "4/3", position:"relative", borderRadius:16, overflow:"hidden", cursor:"pointer" }}>
                <img src={img.url} alt={img.alt} style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.4s" }} loading="lazy"
                  onMouseEnter={e => e.target.style.transform="scale(1.08)"}
                  onMouseLeave={e => e.target.style.transform="scale(1)"} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position:"fixed", inset:0, zIndex:200, background:"rgba(0,0,0,0.9)", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <button onClick={() => setLightbox(null)} style={{ position:"absolute", top:20, right:20, background:"none", border:"none", color:"#fff", fontSize:28, cursor:"pointer" }}>✕</button>
          <img src={lightbox} alt="" style={{ maxWidth:"100%", maxHeight:"90vh", objectFit:"contain", borderRadius:16 }} onClick={e => e.stopPropagation()} />
        </div>
      )}

      {/* REVIEWS */}
      <section id="reviews" style={{ padding:"100px 0", position:"relative" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at top, rgba(220,38,38,0.07), transparent 55%)" }} />
        <div style={{ ...s.container, position:"relative", zIndex:1 }}>
          <div style={{ textAlign:"center", marginBottom:16 }}>
            <div style={{ fontSize:12, fontWeight:700, color:PRIMARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Customer Love</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700 }}>What Our Guests Say</h3>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginBottom:56, gap:12 }}>
            <div style={{ ...s.serif, fontSize:64, fontWeight:800, color:SECONDARY, lineHeight:1 }}>{overallRating}</div>
            <Stars n={5} size={22} />
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.45)" }}>{reviews.length} verified reviews</div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:20, marginBottom:40 }}>
            {visibleReviews.map((r,i) => (
              <div key={i} style={{ ...s.glass, padding:24, borderRadius:20, display:"flex", flexDirection:"column", gap:14, transition:"transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform="translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <Avatar name={r.name} />
                  <div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{r.name}</div>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)" }}>{r.date}</div>
                  </div>
                </div>
                <Stars n={r.rating} />
                <p style={{ fontSize:13, color:"rgba(255,255,255,0.65)", lineHeight:1.7, flex:1 }}>"{r.text}"</p>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:16 }}>
            <button onClick={() => setReviewPage(p => Math.max(0,p-1))} disabled={reviewPage===0}
              style={{ ...s.glass, width:44, height:44, borderRadius:"50%", border:"none", color:"#fff", cursor:"pointer", fontSize:18, opacity: reviewPage===0 ? 0.3 : 1 }}>‹</button>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              {Array.from({length:totalPages}).map((_,i) => (
                <button key={i} onClick={() => setReviewPage(i)}
                  style={{ height:8, width: i===reviewPage ? 24 : 8, borderRadius:999, background: i===reviewPage ? PRIMARY : "rgba(255,255,255,0.2)", border:"none", cursor:"pointer", transition:"all 0.2s" }} />
              ))}
            </div>
            <button onClick={() => setReviewPage(p => Math.min(totalPages-1,p+1))} disabled={reviewPage===totalPages-1}
              style={{ ...s.glass, width:44, height:44, borderRadius:"50%", border:"none", color:"#fff", cursor:"pointer", fontSize:18, opacity: reviewPage===totalPages-1 ? 0.3 : 1 }}>›</button>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section style={{ padding:"100px 0", background:CARD }}>
        <div style={s.container}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <div style={{ fontSize:12, fontWeight:700, color:PRIMARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Our Promise</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700 }}>Why Choose Gen-Z Cafe</h3>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:24 }}>
            {[
              ["🌿","Fresh Ingredients","Every dish is made with the freshest, highest quality ingredients sourced daily."],
              ["🚚","Fast Delivery","Free delivery within 1km. Hot and fresh at your doorstep in record time."],
              ["💰","Affordable Prices","Premium quality food at prices that make sense. Great value on every order."],
              ["👨‍👩‍👧","Family Friendly","A welcoming environment for the whole family — kids, parents, and everyone in between."],
              ["🛡️","Hygienic Preparation","Strict hygiene standards maintained at every step of food preparation."],
              ["🍽️","Wide Variety","Chinese, fast food, pizza, burgers, wraps — 50+ items so there's something for everyone."],
            ].map(([icon,title,desc],i) => (
              <div key={i} style={{ ...s.glass, padding:32, borderRadius:20, display:"flex", flexDirection:"column", gap:16, transition:"transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform="translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
                <div style={{ width:52, height:52, borderRadius:14, background:"rgba(220,38,38,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{icon}</div>
                <div style={{ ...s.serif, fontWeight:700, fontSize:18 }}>{title}</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.55)", lineHeight:1.7 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding:"100px 0" }}>
        <div style={s.container}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <div style={{ fontSize:12, fontWeight:700, color:PRIMARY, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:12 }}>Get In Touch</div>
            <h3 style={{ ...s.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700 }}>Find Us & Contact Us</h3>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                {[
                  ["📍","Address","Raiwind Rd, Near Dubai Town Signal, Opposite Soneri Bank, Lahore, 54000"],
                  ["📞","Phone","0301-4313667\n0344-6691874"],
                  ["🕐","Hours","Mon–Sun: 12:00 PM – 2:00 AM"],
                ].map(([icon,title,info]) => (
                  <div key={title} style={{ ...s.glass, padding:18, borderRadius:16, display:"flex", gap:14, alignItems:"flex-start" }}>
                    <div style={{ width:38, height:38, borderRadius:10, background:"rgba(220,38,38,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{icon}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:6 }}>{title}</div>
                      <div style={{ fontSize:12, color:"rgba(255,255,255,0.55)", whiteSpace:"pre-line" }}>{info}</div>
                    </div>
                  </div>
                ))}
                <a href="https://www.google.com/maps/dir/?api=1&destination=Gen+Z+Cafe+Raiwind+Road+Dubai+Town+Lahore" target="_blank" rel="noreferrer"
                  style={{ ...s.glass, padding:18, borderRadius:16, display:"flex", gap:14, alignItems:"center", border:`1px solid rgba(220,38,38,0.3)`, textDecoration:"none" }}>
                  <div style={{ width:38, height:38, borderRadius:10, background:"rgba(220,38,38,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>🗺️</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:"0.1em", color:PRIMARY, marginBottom:4 }}>Get Directions</div>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)" }}>Open in Google Maps</div>
                  </div>
                  <span style={{ color:PRIMARY, marginLeft:"auto", fontSize:18 }}>›</span>
                </a>
              </div>
              <div style={{ borderRadius:16, overflow:"hidden", border:"1px solid rgba(255,255,255,0.08)", height:260 }}>
                <iframe title="Map" src="https://maps.google.com/maps?q=Raiwind+Road+Dubai+Town+Lahore+Pakistan&output=embed&z=15"
                  width="100%" height="100%" style={{ border:0, filter:"invert(90%) hue-rotate(180deg) brightness(0.85)" }} allowFullScreen loading="lazy" />
              </div>
            </div>
            <div style={{ ...s.glass, padding:32, borderRadius:20 }}>
              <h4 style={{ ...s.serif, fontWeight:700, fontSize:24, marginBottom:8 }}>Send a Message</h4>
              <p style={{ fontSize:13, color:"rgba(255,255,255,0.45)", marginBottom:28 }}>Fill out the form and we'll reach out via WhatsApp.</p>
              <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:18 }}>
                {[["Your Name","name","text","e.g. Ali Raza"],["Phone Number","phone","tel","e.g. 03XX-XXXXXXX"]].map(([label,field,type,ph]) => (
                  <div key={field}>
                    <div style={{ fontSize:11, fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.45)", marginBottom:8 }}>{label}</div>
                    <input type={type} required placeholder={ph} value={form[field]} onChange={e => setForm(f=>({...f,[field]:e.target.value}))}
                      style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:12, padding:"12px 16px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }} />
                  </div>
                ))}
                <div>
                  <div style={{ fontSize:11, fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.45)", marginBottom:8 }}>Message</div>
                  <textarea required placeholder="Your order or inquiry..." rows={4} value={form.message} onChange={e => setForm(f=>({...f,message:e.target.value}))}
                    style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:12, padding:"12px 16px", color:"#fff", fontSize:14, outline:"none", resize:"none", boxSizing:"border-box" }} />
                </div>
                <button type="submit" style={{ padding:"14px", background: sent ? "#16a34a" : PRIMARY, color:"#fff", border:"none", borderRadius:12, fontWeight:700, fontSize:15, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, transition:"background 0.3s" }}>
                  {sent ? "✓ Message Sent!" : "📱 Send via WhatsApp"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"#0a0806", paddingTop:70, paddingBottom:32, borderTop:"1px solid rgba(255,255,255,0.07)" }}>
        <div style={s.container}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:40, marginBottom:56 }}>
            <div>
              <div style={{ ...s.serif, fontSize:26, fontWeight:700, color:PRIMARY, marginBottom:16 }}>Gen·Z<sup style={{ fontSize:11, color:SECONDARY, fontStyle:"italic" }}>Feast</sup></div>
              <p style={{ color:"rgba(255,255,255,0.5)", fontSize:14, lineHeight:1.8, maxWidth:340, marginBottom:20 }}>
                A bold, youthful, modern restaurant brand blending Chinese cuisine with classic fast food. Elevating street food culture to a premium experience.
              </p>
              <div style={{ display:"flex", gap:10 }}>
                {["FB","IG","TT"].map(s_ => (
                  <div key={s_} style={{ width:38, height:38, borderRadius:"50%", background:"rgba(255,255,255,0.05)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, cursor:"pointer", color:"rgba(255,255,255,0.6)" }}>{s_}</div>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ ...s.serif, fontWeight:700, fontSize:18, marginBottom:16 }}>Quick Links</h4>
              <ul style={{ listStyle:"none", padding:0, display:"flex", flexDirection:"column", gap:8 }}>
                {navLinks.map(l => (
                  <li key={l}><button onClick={() => scrollTo(l.toLowerCase())} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.5)", fontSize:14, cursor:"pointer", padding:0, transition:"color 0.2s" }}
                    onMouseEnter={e=>e.target.style.color=PRIMARY} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.5)"}>{l}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ ...s.serif, fontWeight:700, fontSize:18, marginBottom:16 }}>Contact Us</h4>
              <div style={{ display:"flex", flexDirection:"column", gap:14, fontSize:13, color:"rgba(255,255,255,0.5)" }}>
                <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                  <span style={{ color:PRIMARY, fontSize:16 }}>📍</span>
                  <span>Raiwind Rd, Near Dubai Town Signal, Opposite Soneri Bank, Lahore</span>
                </div>
                <div style={{ display:"flex", gap:10 }}>
                  <span style={{ color:PRIMARY, fontSize:16 }}>📞</span>
                  <span>0301-4313667<br/>0344-6691874</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:24, display:"flex", justifyContent:"space-between", fontSize:12, color:"rgba(255,255,255,0.3)" }}>
            <span>© 2025 Gen-Z Cafe. All rights reserved.</span>
            <span>Designed for Excellence.</span>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a href={WHATSAPP} target="_blank" rel="noreferrer"
        style={{ position:"fixed", bottom:24, right:24, width:54, height:54, background:"#25D366", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 20px rgba(37,211,102,0.4)", zIndex:150, textDecoration:"none", fontSize:26 }}>
        💬
      </a>

      {/* Back to top */}
      {showTop && (
        <button onClick={() => window.scrollTo({top:0,behavior:"smooth"})}
          style={{ position:"fixed", bottom:88, right:24, width:44, height:44, background:"rgba(220,38,38,0.8)", borderRadius:"50%", border:"none", color:"#fff", fontSize:18, cursor:"pointer", zIndex:150, backdropFilter:"blur(6px)" }}>
          ↑
        </button>
      )}
    </div>
  );
}
