import metallicEpoxyImg from "@assets/metalic_1771958042522.webp";
import flakeEpoxyImg from "@assets/flake_1771958116552.webp";
import afterEpoxyImg from "@assets/after_1778003343959.webp";
import featuredBedroomEpoxyImg from "@assets/r0_1778003720353.webp";

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  quotes?: string[];
  stats?: { value: string; label: string }[];
  cards?: { icon: string; text: string }[];
  pills?: string[];
  tags?: string[];
  mission?: string;
};

export type BlogPost = {
  slug: string;
  category: string;
  tag: string;
  date: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  readingTime: string;
  image: string;
  imageAlt?: string;
  heroLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  statValue: string;
  statLabel: string;
  trendLabel: string;
  trendText: string;
  intro: string[];
  introDialogue?: string;
  sections: BlogSection[];
  finalThought: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "kolkata-homes-switching-to-epoxy",
    category: "Epoxy Flooring",
    tag: "Kolkata Homes",
    date: "May 2026",
    title:
      "From Ordinary Cement Floors to Luxury Shine — Why Kolkata Homes Are Switching to Epoxy Flooring",
    shortTitle: "Why Kolkata homes are switching to epoxy",
    excerpt:
      "A story-led look at how Bengal homeowners are upgrading dull cement floors into glossy, durable surfaces with long-term value.",
    readingTime: "6 min read",
    image: featuredBedroomEpoxyImg,
    imageAlt:
      "Luxury bedroom with a high-gloss burgundy epoxy floor, mirror-like reflections, and fine gold border detailing around the room.",
    heroLabel: "Featured Article",
    heroTitle: "Your floor deserves more than just tiles.",
    heroSubtitle:
      "From middle-class homes in Kolkata to modern interiors across Bengal, epoxy is becoming the clean, glossy, practical finish people actually feel proud to show guests.",
    statValue: "500+",
    statLabel: "Homes transformed across West Bengal",
    trendLabel: "Trending in Kolkata",
    trendText: "Metallic and high-gloss epoxy floors are becoming the new luxury move for 2BHK and 3BHK homes.",
    intro: [
      "Ramesh Babu lives in a modest 2BHK home in Kolkata. Like so many middle-class families, he spent years building it step by step. The walls were fresh, the furniture was carefully chosen, but the floor always felt unfinished.",
      "It was clean, but dull. Cemented, but never refined. Every time guests visited, someone would admire the home and then quietly notice that the floor lacked the same sense of care as everything else.",
    ],
    introDialogue:
      '"Sob bhalo, kintu floor ta ektu weak lagche..." — সব ভালো, কিন্তু floor টা একটু weak লাগছে...',
    sections: [
      {
        heading: "The discovery",
        paragraphs: [
          "One day, while scrolling through his phone, Ramesh saw a glossy, mirror-like floor in a short video. Water slid across it. Light reflected beautifully. The surface looked like marble, but smoother and easier to maintain.",
          "That was his first introduction to epoxy flooring — not as an industrial material, but as a polished finish that could completely elevate an ordinary home.",
        ],
      },
      {
        heading: "The doubt — typical middle-class thinking",
        paragraphs: [
          "Like every sensible Kolkata homeowner, his first reaction was not excitement. It was caution. Would it last? Would it cost too much? Would maintenance become another headache later?",
        ],
        quotes: [
          "Eta ki durable? এটা কি really টিকবে?",
          "Cost beshi hobe na? খরচ বেশি হবে না?",
          "Maintenance ki rokom? পরে ঝামেলা হবে না তো?",
        ],
      },
      {
        heading: "The reality — numbers that change the conversation",
        paragraphs: [
          "Once he understood the actual performance of a properly installed epoxy system, the value became much clearer. The decision was no longer about shine alone. It was about longevity, water resistance, easier cleaning, and the visual upgrade the whole house would benefit from.",
        ],
        stats: [
          { value: "10–15", label: "Years of lifespan with the right prep and system" },
          { value: "100%", label: "Water-resistant and easy-to-clean surface" },
          { value: "Zero", label: "Grout lines collecting dirt and stains" },
          { value: "+30%", label: "Perceived home value boost through finish quality" },
        ],
      },
      {
        heading: "The transformation",
        paragraphs: [
          "After installation, the home felt brighter, cleaner, and more complete. The floor started reflecting light, the rooms looked larger, and even simple furniture suddenly felt more premium.",
        ],
        cards: [
          { icon: "✨", text: "Living areas feel brighter because the glossy finish reflects light beautifully." },
          { icon: "🏠", text: "The whole home looks more premium without changing the walls or furniture." },
          { icon: "💬", text: "Guests begin asking if it is marble — but it is more practical than marble." },
        ],
      },
      {
        heading: "Why Kolkata homes are choosing epoxy",
        paragraphs: [
          "Kolkata homes face humidity, monsoon moisture, budget limits, and the need for materials that stay good-looking without constant upkeep. Epoxy fits that reality surprisingly well.",
          "It is not just a decorative choice. It is a long-term finish that supports the way homes in West Bengal actually get used every day.",
        ],
        pills: [
          "High humidity in Kolkata",
          "Monsoon water exposure",
          "Budget-conscious renovation planning",
          "Suitable for Howrah, Haldia, Durgapur, and beyond",
        ],
      },
      {
        heading: "The Bengal Epoxy mindset",
        mission:
          "At Bengal Epoxy, we understand one thing — a middle-class home is built with emotion, not just money. We do not just install floors. We transform how a home feels every single day.",
      },
      {
        heading: "If you are already searching for answers",
        paragraphs: [
          "If phrases like these sound familiar, you are already thinking in the right direction. Most homeowners first discover the upgrade by asking practical questions, not design questions.",
        ],
        tags: [
          "best epoxy flooring expert in Kolkata",
          "affordable epoxy flooring near me",
          "waterproof flooring solutions West Bengal",
          "epoxy flooring price Kolkata",
          "durable flooring for Indian homes",
          "metallic epoxy floor Kolkata",
        ],
      },
    ],
    finalThought:
      "Your home is not just a place. It is your story. And your floor is the foundation of how that story feels every day.",
  },
  {
    slug: "industrial-epoxy-for-haldia-factories",
    category: "Industrial Epoxy",
    tag: "Factories & Workshops",
    date: "May 2026",
    title:
      "Why Factories in Haldia Are Switching to Industrial Epoxy Coating",
    shortTitle: "Why Haldia factories are choosing industrial epoxy",
    excerpt:
      "A practical guide to why warehouses, workshops, and production units are moving toward industrial epoxy for safety and durability.",
    readingTime: "5 min read",
    image: flakeEpoxyImg,
    heroLabel: "Operations Guide",
    heroTitle: "Cleaner floors. Safer movement. Stronger daily performance.",
    heroSubtitle:
      "Industrial epoxy is not about decoration. It is about durability, safety markings, dust reduction, and surfaces that support heavy daily work without breaking down fast.",
    statValue: "24/7",
    statLabel: "Suitable for busy operational environments",
    trendLabel: "What operations teams want",
    trendText: "Less dust, clearer zoning, easier maintenance, and longer service life under load.",
    intro: [
      "In industrial spaces, flooring problems rarely stay small. Dust affects cleanliness, uneven surfaces slow movement, and cracked coatings start becoming a maintenance cost that keeps returning.",
      "That is why more factories in Haldia, Howrah, and surrounding industrial belts are moving toward properly specified industrial epoxy systems.",
    ],
    sections: [
      {
        heading: "What makes industrial epoxy different",
        paragraphs: [
          "Industrial epoxy systems are designed for use under forklifts, trolleys, oil exposure, and repeated cleaning cycles. The focus is not on decorative shine. It is on structural reliability and controlled performance.",
        ],
      },
      {
        heading: "Why it works for active work zones",
        stats: [
          { value: "Low", label: "Dust generation after proper sealing" },
          { value: "High", label: "Resistance to oils and light chemicals" },
          { value: "Clear", label: "Zone marking for safer movement paths" },
          { value: "Fast", label: "Daily cleaning and washdown routine" },
        ],
      },
      {
        heading: "Where factories feel the improvement first",
        cards: [
          { icon: "🦺", text: "Safety lines and loading zones become more visible and professional." },
          { icon: "🧹", text: "Cleaning becomes faster because dust and dirt sit on the surface, not inside it." },
          { icon: "🏭", text: "Production areas feel more organized and easier to maintain over time." },
        ],
      },
      {
        heading: "Before installing, check these first",
        quotes: [
          "How much cracking or repair does the slab already need?",
          "Will forklifts, pallets, or machine movement affect the coating thickness?",
          "Do you need anti-slip texture, line marking, or chemical resistance?",
        ],
      },
      {
        heading: "Best fit environments",
        pills: [
          "Factories",
          "Warehouses",
          "Loading areas",
          "Workshops",
          "Food-safe prep zones with the right spec",
        ],
      },
    ],
    finalThought:
      "Industrial flooring should support work, not create maintenance drama. A well-built epoxy system earns its value through every cleaner, safer, smoother day on site.",
  },
  {
    slug: "metallic-vs-solid-epoxy-guide",
    category: "Design Guide",
    tag: "Home Finish Selection",
    date: "May 2026",
    title:
      "Metallic vs. Solid Epoxy — Which Finish Is Right for Your Kolkata Home?",
    shortTitle: "Metallic vs solid epoxy for Kolkata homes",
    excerpt:
      "A simple design guide for choosing between bold premium metallic finishes and calm, clean solid epoxy surfaces.",
    readingTime: "4 min read",
    image: metallicEpoxyImg,
    heroLabel: "Design Guide",
    heroTitle: "Pick the finish that matches your room, not just the trend.",
    heroSubtitle:
      "Some spaces need drama. Some need quiet elegance. This guide helps homeowners choose between metallic flow patterns and solid epoxy finishes without guessing.",
    statValue: "2",
    statLabel: "Main finish directions most homeowners compare first",
    trendLabel: "Most common decision",
    trendText: "Metallic for statement spaces, solid epoxy for clean and timeless practicality.",
    intro: [
      "When homeowners first explore epoxy, they often fall in love with metallic visuals. The shine, the movement, the depth — it feels luxurious instantly.",
      "But not every room needs the same level of visual energy. In many homes, a quieter solid finish is the smarter long-term choice.",
    ],
    sections: [
      {
        heading: "Choose metallic epoxy if you want",
        cards: [
          { icon: "🌊", text: "A fluid, marble-like surface with movement and luxury character." },
          { icon: "🛋️", text: "A hero finish for living rooms, studios, boutiques, or showrooms." },
          { icon: "✨", text: "A high-gloss statement that instantly feels premium and custom." },
        ],
      },
      {
        heading: "Choose solid epoxy if you want",
        cards: [
          { icon: "🧼", text: "A cleaner, calmer, more minimal look that is easy to style around." },
          { icon: "🏡", text: "A finish that suits kitchens, corridors, utility rooms, and rental upgrades." },
          { icon: "📐", text: "A more uniform visual appearance with simpler maintenance expectations." },
        ],
      },
      {
        heading: "Quick comparison",
        stats: [
          { value: "Bold", label: "Metallic visual impact" },
          { value: "Calm", label: "Solid finish visual feel" },
          { value: "Higher", label: "Metallic customization cost band" },
          { value: "Faster", label: "Solid finish decision-making process" },
        ],
      },
      {
        heading: "Best room matches",
        pills: [
          "Metallic: living room, showroom, reception, studio",
          "Solid: kitchen, corridor, utility space, office",
          "Both: bedroom, boutique retail, modern apartment with the right palette",
        ],
      },
    ],
    finalThought:
      "The best epoxy finish is not the most dramatic one. It is the one that makes your room feel complete, intentional, and easy to live with every day.",
  },
  {
    slug: "before-and-after-epoxy-transformations",
    category: "Before & After",
    tag: "Real Transformations",
    date: "May 2026",
    title:
      "5 Real Transformations — Kolkata Homes Before and After Epoxy",
    shortTitle: "5 real epoxy transformations in Kolkata",
    excerpt:
      "A snapshot of how everyday homes changed visually and practically after switching from basic cement or tile to epoxy finishes.",
    readingTime: "4 min read",
    image: afterEpoxyImg,
    imageAlt:
      "Sunlit vintage bedroom interior with a glossy light-grey epoxy floor reflecting the bed, furniture, and warm natural light.",
    heroLabel: "Before & After",
    heroTitle: "The biggest upgrade is how the whole room starts to feel.",
    heroSubtitle:
      "Most floor renovations are judged in photos. The real win is how much brighter, cleaner, and more finished a space feels when you walk into it.",
    statValue: "5",
    statLabel: "Transformation patterns customers mention again and again",
    trendLabel: "Common reaction after install",
    trendText: "The floor changed first — then the entire room started looking more expensive.",
    intro: [
      "People often think flooring changes only the surface. In reality, it changes how light behaves, how the room feels, and how much maintenance you notice every day.",
      "These are the kinds of shifts Bengal Epoxy clients describe most often after a project is completed.",
    ],
    sections: [
      {
        heading: "What improves first",
        cards: [
          { icon: "💡", text: "Rooms feel brighter because a smooth finish reflects light better." },
          { icon: "🧽", text: "Cleaning becomes simpler with fewer joints, edges, and stain traps." },
          { icon: "📸", text: "Photos of the space immediately start looking cleaner and more premium." },
        ],
      },
      {
        heading: "What homeowners usually compare",
        quotes: [
          "Before: dusty, patchy, or tired-looking cement",
          "After: sealed, glossy, and visually complete",
          "Before: tiles with joints and maintenance issues",
          "After: one continuous, modern-looking surface",
        ],
      },
      {
        heading: "Why the change feels larger than expected",
        paragraphs: [
          "A floor occupies a huge visual area in any room. When it improves, the entire space feels upgraded even if the walls and furniture stay the same.",
        ],
        stats: [
          { value: "More", label: "Light bounce in living areas" },
          { value: "Less", label: "Visual clutter from broken patterns and stains" },
          { value: "Better", label: "First impression during visits" },
          { value: "Longer", label: "Satisfaction before the next renovation cycle" },
        ],
      },
    ],
    finalThought:
      "The best before-and-after result is not just a prettier floor. It is a home that feels cleaner, prouder, and more complete the moment you step inside.",
  },
];

export const featuredBlogPost = blogPosts[0];
