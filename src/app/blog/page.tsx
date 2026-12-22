"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Calendar,
  Clock,
  ArrowRight,
  Search,
  BookOpen,
  User,
  Sparkles,
  ChevronRight,
  Share2,
} from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "guide" | "wildlife" | "culture" | "surf" | "food" | "cost" | "itinerary";
  categoryLabel: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
  "id": "tipping-private-driver-sri-lanka-etiquette",
  "title": "Tipping a Private Driver in Sri Lanka: Etiquette & Guide",
  "excerpt": "Confused about tipping a private driver in Sri Lanka? Learn fair local etiquette, when to tip, driver accommodation rules, and how multi-day fees work.",
  "category": "cost",
  "categoryLabel": "Costs & Etiquette",
  "image": "/images/hire-driver-in-sri-lanka.jpg",
  "date": "December 2026",
  "readTime": "7 min read",
  "author": "Kasun Perera",
  "featured": false
},
  {
  "id": "solo-female-travel-sri-lanka-safety-guide",
  "title": "Solo Female Travel in Sri Lanka: Honest Local Safety Guide",
  "excerpt": "Planning a solo female trip to Sri Lanka? Honest local safety tips, cultural etiquette, best regions, and how vetted private transport keeps travel stress-free.",
  "category": "guide",
  "categoryLabel": "Safety & Travel Tips",
  "image": "/images/exp-local.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "colombo-airport-arrival-guide-visa-sim-currency",
  "title": "Colombo Airport Arrival Guide (2027): Visa, SIM & Currency",
  "excerpt": "Stress-free arrival guide for Bandaranaike International Airport (CMB): Sri Lanka ETA visa tips, best tourist SIM cards, ATMs, currency exchange, and pickup.",
  "category": "guide",
  "categoryLabel": "Travel Essentials",
  "image": "/images/colombo-airport-taxi-vs-private-driver.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Kasun Perera",
  "featured": false
},
  {
  "id": "mirissa-vs-weligama-vs-hiriketiya-beach-guide",
  "title": "Mirissa vs Weligama vs Hiriketiya: Best South Coast Beach",
  "excerpt": "Compare Mirissa, Weligama, and Hiriketiya on Sri Lanka's South Coast. Find the best town for beginner surfing, swimming, cafes, families, or nightlife.",
  "category": "surf",
  "categoryLabel": "Beaches & Surf",
  "image": "/images/exp-beach.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Pradeep Wickramasinghe",
  "featured": false
},
  {
  "id": "yala-vs-udawalawe-vs-wilpattu-safari-guide",
  "title": "Yala vs Udawalawe vs Wilpattu: Best Sri Lanka Safari Guide",
  "excerpt": "Compare Yala, Udawalawe, and Wilpattu National Parks in Sri Lanka. Wildlife sightings, jeep crowd levels, best seasons, and which park fits your route.",
  "category": "wildlife",
  "categoryLabel": "Wildlife & Safaris",
  "image": "/images/tour-yala.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "sigiriya-vs-pidurangala-rock-climb-guide",
  "title": "Sigiriya vs Pidurangala Rock: Which Should You Climb?",
  "excerpt": "Trying to decide between Sigiriya Lion Rock and Pidurangala Rock? Compare views, difficulty, sunrise crowds, history, and how to climb both in one trip.",
  "category": "culture",
  "categoryLabel": "Culture & Heritage",
  "image": "/images/hero-sigiriya.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "kandy-to-sigiriya-dambulla-day-trip",
  "title": "Kandy to Sigiriya & Dambulla Day Trip with Private Driver",
  "excerpt": "Explore UNESCO Sigiriya Lion Rock and Dambulla Cave Temple on a private day trip from Kandy. Hour-by-hour timing, route tips, and what to wear.",
  "category": "itinerary",
  "categoryLabel": "Day Trips & Tours",
  "image": "/images/tour-sigiriya.jpg",
  "date": "December 2026",
  "readTime": "7 min read",
  "author": "Pradeep Wickramasinghe",
  "featured": false
},
  {
  "id": "east-coast-sri-lanka-itinerary-may-september",
  "title": "East Coast Sri Lanka Itinerary (May–Sept): Trinco & Arugam",
  "excerpt": "Visiting Sri Lanka in May–September? Follow this sunny East Coast itinerary covering Sigiriya, Trincomalee, Nilaveli, Pasikudah, and Arugam Bay.",
  "category": "itinerary",
  "categoryLabel": "East Coast Travel",
  "image": "/images/tour-arugam.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "sri-lanka-14-day-grand-island-itinerary",
  "title": "Sri Lanka 14-Day Itinerary: Culture, Hills, Safari & Coast",
  "excerpt": "Explore Sri Lanka at an unhurried pace with this 2-week private driver itinerary covering Negombo, Sigiriya, Polonnaruwa, Kandy, Ella, Yala, and the coast.",
  "category": "itinerary",
  "categoryLabel": "Itineraries & Routes",
  "image": "/images/pkg-luxury.jpg",
  "date": "December 2026",
  "readTime": "10 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "sri-lanka-7-day-itinerary-private-driver",
  "title": "Sri Lanka 7-Day Itinerary with a Private Driver (2027 Guide)",
  "excerpt": "Make the most of one week in Sri Lanka with this day-by-day 7-day private driver itinerary covering Sigiriya, Kandy, Ella's scenic train, safari, and coast.",
  "category": "itinerary",
  "categoryLabel": "Itineraries & Routes",
  "image": "/images/exp-multiday.jpg",
  "date": "December 2026",
  "readTime": "9 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "colombo-airport-to-trincomalee-private-transfer",
  "title": "Colombo Airport to Trincomalee Transfer: East Coast Guide",
  "excerpt": "Plan your Colombo Airport (CMB) to Trincomalee & Nilaveli private transfer for May–September. Route time, Habarana stops, vehicle tips, and East Coast advice.",
  "category": "guide",
  "categoryLabel": "East Coast Travel",
  "image": "/images/dest-trinco.jpg",
  "date": "December 2026",
  "readTime": "7 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "ella-to-mirissa-yala-private-transfer",
  "title": "Ella to Mirissa & Yala Private Transfer: Route & Safari Stop",
  "excerpt": "Travel seamlessly from Ella to Mirissa, Weligama, or Hiriketiya by private car. Compare direct drive times vs. adding an Udawalawe or Yala safari en route.",
  "category": "cost",
  "categoryLabel": "Transfer & Route Guide",
  "image": "/images/dest-mirissa.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Kasun Perera",
  "featured": false
},
  {
  "id": "colombo-airport-to-bentota-private-transfer",
  "title": "Colombo Airport to Bentota Transfer: Highway Time & Guide",
  "excerpt": "Fastest Colombo Airport (CMB) to Bentota private transfer guide for 2027. Learn Southern Expressway times, vehicle options, resort drop-offs, and tips.",
  "category": "cost",
  "categoryLabel": "Transfer & Route Guide",
  "image": "/images/exp-beach.jpg",
  "date": "December 2026",
  "readTime": "7 min read",
  "author": "Pradeep Wickramasinghe",
  "featured": false
},
  {
  "id": "colombo-airport-to-kandy-private-taxi",
  "title": "Colombo Airport to Kandy Private Taxi: 2027 Route & Stops",
  "excerpt": "Everything you need to know about booking a Colombo Airport (CMB) to Kandy private taxi in 2027: travel time, Central Expressway route, stops, and tips.",
  "category": "cost",
  "categoryLabel": "Transfer & Route Guide",
  "image": "/images/exp-culture.jpg",
  "date": "December 2026",
  "readTime": "7 min read",
  "author": "Kasun Perera",
  "featured": false
},
  {
  "id": "colombo-airport-to-ella-private-transfer",
  "title": "Colombo Airport to Ella Private Transfer: 2027 Cost & Route",
  "excerpt": "Plan your Colombo Airport (CMB) to Ella private transfer. Compare 2027 route times, scenic stops, vehicle options, and booking tips for a smooth hill drive.",
  "category": "cost",
  "categoryLabel": "Transfer & Route Guide",
  "image": "/images/tour-ella.jpg",
  "date": "December 2026",
  "readTime": "8 min read",
  "author": "Kasun Perera",
  "featured": false
},
  {
  "id": "sri-lanka-family-holiday-private-driver",
  "title": "Sri Lanka with Kids: Private Family Van & Safe Safari Itinerary",
  "excerpt": "Stress-free Sri Lanka family holidays with a private driver. Child car seats, spacious Toyota KDH vans, kid-safe safaris, and family resorts.",
  "category": "guide",
  "categoryLabel": "Family Travel",
  "image": "/images/pkg-family.jpg",
  "date": "November 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "colombo-to-galle-day-trip-private-driver",
  "title": "Colombo to Galle Day Trip: Fort Walk, Turtle Hatchery & River Safari",
  "excerpt": "Explore Galle Dutch Fort, Madu River boat safari, turtle conservation, and stilt fishermen on a direct air-conditioned day trip from Colombo.",
  "category": "itinerary",
  "categoryLabel": "Day Trips & Tours",
  "image": "/images/pkg-adventure.jpg",
  "date": "November 2026",
  "readTime": "7 min read",
  "author": "Pradeep Wickramasinghe",
  "featured": false
},
  {
  "id": "sri-lanka-honeymoon-private-driver-guide",
  "title": "Sri Lanka Honeymoon with a Private Driver (2027 Luxury Guide)",
  "excerpt": "Plan your dream Sri Lanka honeymoon: luxury boutique tea villas, secluded southern beaches, private safari jeeps, and seamless chauffeur travel.",
  "category": "guide",
  "categoryLabel": "Romance & Honeymoons",
  "image": "/images/pkg-luxury.jpg",
  "date": "November 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
    id: "colombo-airport-to-mirissa-transfer-cost",
    title: "Colombo Airport to Mirissa Transfer (2027 Cost & Route)",
    excerpt: "Colombo airport to Mirissa private transfer rates, Southern Expressway travel time, night pickups, and vehicle options. Book your 2027 chauffeur transfer.",
    category: "cost",
    categoryLabel: "Airport Transfers",
    image: "/images/dest-mirissa.jpg",
    date: "November 2026",
    readTime: "8 min read",
    author: "Pradeep Wickramasinghe",
    featured: false,
  },
  {
    id: "south-coast-sri-lanka-best-towns-to-stay",
    title: "South Coast Sri Lanka Season: Best Towns to Stay (2027 Guide)",
    excerpt: "Planning your South Coast Sri Lanka holiday? Compare Galle, Weligama, Mirissa, Hiriketiya, and Tangalle for weather, beaches, surfing, and private driver travel.",
    category: "guide",
    categoryLabel: "South Coast Season",
    image: "/images/exp-beach.jpg",
    date: "November 2026",
    readTime: "9 min read",
    author: "Malik Fernando",
    featured: false,
  },
  {
    id: "colombo-airport-to-galle-private-taxi",
    title: "Colombo Airport to Galle Private Taxi (2027 Price Guide)",
    excerpt: "Fastest way from Colombo Airport to Galle Fort via Southern Expressway (E01). Fixed rates, tolls included, flight tracking, and private chauffeur perks.",
    category: "cost",
    categoryLabel: "Airport & Transport",
    image: "/images/colombo-airport-taxi-vs-private-driver.jpg",
    date: "November 2026",
    readTime: "7 min read",
    author: "Pradeep Wickramasinghe",
    featured: false,
  },
  {
    id: "colombo-to-hiriketiya-private-transfer-cost",
    title: "Colombo to Hiriketiya Private Transfer (2027 Travel Time)",
    excerpt: "Traveling from Colombo or the airport to Hiriketiya Bay? Private chauffeur transfer rates, Southern Expressway extension to Beliatta, and scenic stops.",
    category: "guide",
    categoryLabel: "Transport & Surf",
    image: "/images/pkg-luxury.jpg",
    date: "November 2026",
    readTime: "8 min read",
    author: "Ruwan Senanayake",
    featured: false,
  },
  {
    id: "south-coast-sri-lanka-private-driver-day-trips",
    title: "South Coast Sri Lanka Day Trips with Driver (2027 Guide)",
    excerpt: "Best day trips from Galle, Mirissa & Weligama with a private chauffeur: Udawalawe elephant safari, Sinharaja rainforest, Madu River & Galle Fort.",
    category: "itinerary",
    categoryLabel: "Day Trips & Tours",
    image: "/images/pkg-adventure.jpg",
    date: "November 2026",
    readTime: "8 min read",
    author: "Malik Fernando",
    featured: false,
  },
  {
  "id": "colombo-airport-to-sigiriya-private-transfer",
  "title": "Colombo Airport to Sigiriya Private Transfer (2027 Guide)",
  "excerpt": "Colombo airport to Sigiriya private transfer rates, highway travel time, night pickups, and scenic stops. Book your direct 2027 chauffeur transfer.",
  "category": "guide",
  "categoryLabel": "Airport Transfers",
  "image": "/images/colombo-airport-to-sigiriya-private-transfer.jpg",
  "date": "November 2026",
  "readTime": "7 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
  "id": "colombo-airport-taxi-vs-private-driver",
  "title": "Colombo Airport Taxi vs Private Driver (10-Day Cost)",
  "excerpt": "Colombo airport taxi vs private driver: compare real costs, arrival scams, vehicle comfort, and luggage limits. Complete 2027 traveler guide.",
  "category": "cost",
  "categoryLabel": "Airport & Transport",
  "image": "/images/colombo-airport-taxi-vs-private-driver.jpg",
  "date": "November 2026",
  "readTime": "8 min read",
  "author": "Pradeep Wickramasinghe",
  "featured": false
},
  {
  "id": "private-car-with-driver-vs-self-drive-sri-lanka",
  "title": "Private Car with Driver vs Self-Drive Sri Lanka (2027)",
  "excerpt": "Planning a trip? Compare private car with driver vs self-drive in Sri Lanka. Fuel, mountain roads, traffic scams, and real costs in our 2027 guide.",
  "category": "cost",
  "categoryLabel": "Transport & Cost",
  "image": "/images/private-car-with-driver-vs-self-drive-sri-lanka.jpg",
  "date": "November 2026",
  "readTime": "8 min read",
  "author": "Ruwan Senanayake",
  "featured": false
},
  {
    id: "hire-driver-in-sri-lanka",
    title: "Hire Driver in Sri Lanka: 7 Mistakes (Avoid Scams)",
    excerpt:
      "Planning to hire a driver in Sri Lanka? Avoid these 7 costly mistakes, commission scams, and hidden fees. Read our 2027 guide to book with peace of mind.",
    category: "guide",
    categoryLabel: "Driver & Transport",
    image: "/images/hire-driver-in-sri-lanka.jpg",
    date: "November 2026",
    readTime: "8 min read",
    author: "Malik Fernando",
    featured: true,
  },
  {
    id: "sri-lanka-10-day-itinerary-private-driver",
    title: "Sri Lanka 10-Day Private Tour Itinerary with Driver (2027 Complete Guide)",
    excerpt:
      "The ultimate 10-day Sri Lanka itinerary covering Sigiriya, Kandy, Ella scenic train, Yala safari, and Galle with an English-speaking private driver.",
    category: "guide",
    categoryLabel: "Tour Itinerary",
    image: "/images/hero-sigiriya.jpg",
    date: "November 2026",
    readTime: "9 min read",
    author: "Edgeway Holidays and Tours Specialist",
    featured: false,
  },
  {
    id: "cost-of-private-driver-sri-lanka",
    title: "Cost of Private Driver in Sri Lanka (2027 Price Guide & Hidden Fees)",
    excerpt:
      "How much does a private driver in Sri Lanka really cost? Transparent breakdown of daily rates, vehicle types, tolls, tips, and avoiding hidden charges.",
    category: "guide",
    categoryLabel: "Cost & Budget",
    image: "/images/tour-ella.jpg",
    date: "November 2026",
    readTime: "7 min read",
    author: "Pradeep Wickramasinghe",
    featured: false,
  },
  {
    id: "scenic-train-kandy-ella",
    title: "The Complete Guide to the Scenic Blue Train from Kandy to Ella",
    excerpt:
      "Everything you need to know about booking 1st vs 2nd class reserved seats, timetable schedules, crossing the iconic 1921 Nine Arch Bridge, and baggage transfers.",
    category: "guide",
    categoryLabel: "Train Journeys",
    image: "/images/tour-ella.jpg",
    date: "October 2026",
    readTime: "6 min read",
    author: "Ruwan Senanayake",
    featured: false,
  },
  {
    id: "best-time-weather-guide",
    title: "Best Time to Visit Sri Lanka: Month-by-Month Weather Breakdown",
    excerpt:
      "Navigating Sri Lanka's unique dual monsoon system. Learn why there is always a sunny beach waiting on either the southern coast or the eastern coast no matter what month you arrive.",
    category: "guide",
    categoryLabel: "Travel Planning",
    image: "/images/hero-sigiriya.jpg",
    date: "October 18, 2024",
    readTime: "8 min read",
    author: "Malik Fernando",
    featured: false,
  },
  {
    id: "wildlife-safaris-beyond-yala",
    title: "Top 7 Wildlife Safaris in Sri Lanka: Beyond Just Yala",
    excerpt:
      "From the world-famous Minneriya elephant gathering to the quiet leopard trails of Wilpattu and blue whale pods off Mirissa, explore Sri Lanka's biodiversity beyond the crowded tracks.",
    category: "wildlife",
    categoryLabel: "Wildlife & Safari",
    image: "/images/tour-yala.jpg",
    date: "October 12, 2024",
    readTime: "7 min read",
    author: "Ruwan Senanayake",
    featured: false,
  },
  {
    id: "arugam-bay-surf-guide",
    title: "A Surfer's Guide to Arugam Bay & The Southern Coast",
    excerpt:
      "World-class right-hand point breaks, laid-back beach cafes, sunset lagoon boat rides, and season-by-season swell breakdowns for beginner to advanced wave riders.",
    category: "surf",
    categoryLabel: "Surfing & Ocean",
    image: "/images/tour-arugam.jpg",
    date: "October 05, 2024",
    readTime: "5 min read",
    author: "Malik Fernando",
    featured: false,
  },
  {
    id: "temple-etiquette-clothing",
    title: "What to Wear at Sri Lankan Temples: Respectful Traveler's Guide",
    excerpt:
      "Essential cultural etiquette for visiting Sigiriya, Dambulla Cave Temple, and the sacred Temple of the Tooth in Kandy. Dress codes, shoe removal, and photography ethics explained.",
    category: "culture",
    categoryLabel: "Culture & Etiquette",
    image: "/images/exp-culture.jpg",
    date: "September 28, 2024",
    readTime: "4 min read",
    author: "Pradeep Wickramasinghe",
    featured: false,
  },
  {
    id: "authentic-sri-lankan-food",
    title: "10 Authentic Sri Lankan Dishes You Must Try Beyond Rice & Curry",
    excerpt:
      "Crispy egg hoppers, spicy coconut pol sambol, sizzling street kottu roti, and clay-pot sour fish ambul thiyal: embark on an unforgettable culinary journey across the island.",
    category: "food",
    categoryLabel: "Food & Culinary",
    image: "/images/exp-local.jpg",
    date: "September 20, 2024",
    readTime: "6 min read",
    author: "Pradeep Wickramasinghe",
    featured: false,
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Header Hero */}
        <section className="relative bg-[#063D34] text-white py-16 lg:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-radial from-emerald-600/10 via-transparent to-transparent pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-xs">
                <BookOpen className="w-3.5 h-3.5" />
                <span>The Edgeway Journal</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-serif text-white leading-tight">
                Sri Lanka Travel Stories, <br />
                <span className="text-amber-400">Guides & Local Insights</span>
              </h1>
              <p className="mt-4 text-base text-emerald-100/90 leading-relaxed">
                Expert tips, curated travel stories, and practical advice from our native guides to help you experience Sri Lanka to the fullest.
              </p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="mt-8 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                {[
                  { id: "all", label: "All Stories" },
                  { id: "guide", label: "Travel Guides" },
                  { id: "wildlife", label: "Wildlife" },
                  { id: "culture", label: "Culture" },
                  { id: "surf", label: "Surf & Beach" },
                  { id: "food", label: "Food & Culinary" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === tab.id
                        ? "bg-amber-400 text-slate-900 shadow-sm font-bold"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Editorial Banner */}
        {selectedCategory === "all" && !searchQuery && featuredPost && (
          <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 sm:h-80 lg:h-auto min-h-[280px]">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#063D34] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Featured Story
                </div>
              </div>

              <div className="p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      {featuredPost.categoryLabel}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.date}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0A3B32] hover:text-[#063D34] leading-tight">
                    {featuredPost.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
                      RS
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-900">{featuredPost.author}</span>
                      <span className="text-[10px] text-slate-400">Lead Wildlife Naturalist</span>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#063D34] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Article Grid */}
        <section className="py-10 lg:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#0A3B32]">
                {selectedCategory === "all" ? "Latest Travel Stories" : `${selectedCategory.toUpperCase()} Articles`}
              </h3>
              <span className="text-xs text-slate-500">
                {filteredPosts.length} article{filteredPosts.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[#0A3B32] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {post.categoryLabel}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h4 className="text-base font-bold font-serif text-slate-900 group-hover:text-[#063D34] transition-colors leading-snug">
                        {post.title}
                      </h4>

                      <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">By {post.author}</span>
                      <Link
                        href={`/blog/${post.id}`}
                        className="font-bold text-[#0A3B32] hover:underline inline-flex items-center gap-1"
                      >
                        Read More <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Subscription Box */}
        <section className="bg-emerald-950 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Stay Inspired
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-serif mt-2">
              Get Sri Lanka Travel Secret Guides in Your Inbox
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/90 mt-2">
              Monthly seasonal updates, insider restaurant finds, and newly opened boutique eco-lodges. No spam, ever.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing to Edgeway Holidays and Tours travel stories!");
              }}
              className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-full text-xs text-slate-900 bg-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-xs shadow-md transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
