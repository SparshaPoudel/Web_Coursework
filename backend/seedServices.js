const sequelize = require('./sequelize');
require('dotenv').config();
const Service = require('./models/Service');

const beautyServices = [
  // Hair Services
  {
    name: "Basic Haircut",
    description: "Professional haircut with styling. Includes consultation, wash, cut, and basic styling to enhance your natural beauty.",
    price: 650.00,
    category: "Hair Services",
    duration: 45,
    is_popular: true,
    image: "hair-cut.jpg"
  },
  {
    name: "Hair Styling & Blowdry",
    description: "Professional hair styling with blowdry for any occasion. Perfect for parties, events, or everyday glamour.",
    price: 800.00,
    category: "Hair Services",
    duration: 60,
    is_popular: true,
    image: "hair-styling.jpg"
  },
  {
    name: "Hair Coloring - Full",
    description: "Complete hair coloring service with premium quality colors. Includes color consultation and aftercare advice.",
    price: 3500.00,
    category: "Hair Services",
    duration: 180,
    is_popular: false,
    image: "hair-coloring.jpg"
  },
  {
    name: "Highlights & Lowlights",
    description: "Professional highlighting and lowlighting service to add dimension and depth to your hair color.",
    price: 4500.00,
    category: "Hair Services",
    duration: 210,
    is_popular: false,
    image: "highlights.jpg"
  },
  {
    name: "Hair Spa Treatment",
    description: "Luxurious hair spa treatment with deep conditioning, scalp massage, and nourishing hair mask.",
    price: 2000.00,
    category: "Hair Services",
    duration: 90,
    is_popular: true,
    image: "hair-spa.jpg"
  },
  {
    name: "Keratin Treatment",
    description: "Professional keratin treatment for smooth, frizz-free, and manageable hair. Lasts 3-4 months.",
    price: 6000.00,
    category: "Hair Services",
    duration: 240,
    is_popular: false,
    image: "keratin.jpg"
  },
  {
    name: "Hair Straightening",
    description: "Chemical hair straightening service for permanently straight and smooth hair.",
    price: 4500.00,
    category: "Hair Services",
    duration: 180,
    is_popular: false,
    image: "straightening.jpg"
  },
  {
    name: "Hair Perming",
    description: "Professional hair perming service to create beautiful curls and waves that last for months.",
    price: 3000.00,
    category: "Hair Services",
    duration: 150,
    is_popular: false,
    image: "perming.jpg"
  },
  {
    name: "Scalp Treatment",
    description: "Therapeutic scalp treatment for dandruff, dryness, and hair fall. Includes scalp analysis and massage.",
    price: 1500.00,
    category: "Hair Services",
    duration: 75,
    is_popular: false,
    image: "scalp-treatment.jpg"
  },
  {
    name: "Hair Extensions",
    description: "Premium quality hair extensions for length and volume. Available in various colors and textures.",
    price: 5000.00,
    category: "Hair Services",
    duration: 120,
    is_popular: false,
    image: "extensions.jpg"
  },

  // Facial & Skincare
  {
    name: "Basic Cleanup Facial",
    description: "Essential facial cleanup with cleansing, exfoliation, extraction, and moisturizing for healthy glowing skin.",
    price: 1000.00,
    category: "Facial & Skincare",
    duration: 60,
    is_popular: true,
    image: "basic-facial.jpg"
  },
  {
    name: "Deep Cleansing Facial",
    description: "Intensive deep cleansing facial with steam, extraction, and purifying mask for oily and acne-prone skin.",
    price: 1500.00,
    category: "Facial & Skincare",
    duration: 75,
    is_popular: true,
    image: "deep-cleansing.jpg"
  },
  {
    name: "Anti-Aging Facial",
    description: "Advanced anti-aging facial with collagen mask, vitamin C serum, and lifting massage to reduce fine lines.",
    price: 2500.00,
    category: "Facial & Skincare",
    duration: 90,
    is_popular: true,
    image: "anti-aging.jpg"
  },
  {
    name: "Gold Facial",
    description: "Luxurious gold facial with 24k gold mask to brighten skin, reduce wrinkles, and add natural glow.",
    price: 3500.00,
    category: "Facial & Skincare",
    duration: 90,
    is_popular: false,
    image: "gold-facial.jpg"
  },
  {
    name: "Diamond Facial",
    description: "Premium diamond facial with diamond dust exfoliation for instant radiance and smooth texture.",
    price: 4000.00,
    category: "Facial & Skincare",
    duration: 90,
    is_popular: false,
    image: "diamond-facial.jpg"
  },
  {
    name: "Hydrating Facial",
    description: "Intensive hydrating facial with hyaluronic acid and moisture-rich masks for dry and dehydrated skin.",
    price: 1800.00,
    category: "Facial & Skincare",
    duration: 75,
    is_popular: true,
    image: "hydrating-facial.jpg"
  },
  {
    name: "Acne Treatment Facial",
    description: "Specialized acne treatment facial with salicylic acid, blue light therapy, and antibacterial mask.",
    price: 2200.00,
    category: "Facial & Skincare",
    duration: 90,
    is_popular: false,
    image: "acne-treatment.jpg"
  },
  {
    name: "Brightening Facial",
    description: "Vitamin C brightening facial to reduce pigmentation, dark spots, and achieve even skin tone.",
    price: 2000.00,
    category: "Facial & Skincare",
    duration: 80,
    is_popular: true,
    image: "brightening-facial.jpg"
  },
  {
    name: "Sensitive Skin Facial",
    description: "Gentle facial designed for sensitive skin with soothing ingredients and minimal irritation.",
    price: 1600.00,
    category: "Facial & Skincare",
    duration: 70,
    is_popular: false,
    image: "sensitive-facial.jpg"
  },
  {
    name: "Oxygen Facial",
    description: "Revitalizing oxygen facial that infuses pure oxygen and vitamins for instant skin rejuvenation.",
    price: 2800.00,
    category: "Facial & Skincare",
    duration: 85,
    is_popular: false,
    image: "oxygen-facial.jpg"
  },
  {
    name: "Chemical Peel - Light",
    description: "Light chemical peel with glycolic acid to improve skin texture, reduce fine lines, and brighten complexion.",
    price: 2500.00,
    category: "Facial & Skincare",
    duration: 60,
    is_popular: false,
    image: "chemical-peel.jpg"
  },
  {
    name: "Microdermabrasion",
    description: "Professional microdermabrasion treatment to exfoliate dead skin cells and reveal smoother, younger-looking skin.",
    price: 2200.00,
    category: "Facial & Skincare",
    duration: 75,
    is_popular: false,
    image: "microdermabrasion.jpg"
  },

  // Nail Care
  {
    name: "Basic Manicure",
    description: "Complete manicure with nail shaping, cuticle care, hand massage, and regular polish application.",
    price: 500.00,
    category: "Nail Care",
    duration: 45,
    is_popular: true,
    image: "basic-manicure.jpg"
  },
  {
    name: "Gel Manicure",
    description: "Long-lasting gel manicure with UV curing for chip-free nails that last up to 2 weeks.",
    price: 1000.00,
    category: "Nail Care",
    duration: 60,
    is_popular: true,
    image: "gel-manicure.jpg"
  },
  {
    name: "Basic Pedicure",
    description: "Relaxing pedicure with foot soak, nail care, callus removal, and polish application.",
    price: 600.00,
    category: "Nail Care",
    duration: 60,
    is_popular: true,
    image: "basic-pedicure.jpg"
  },
  {
    name: "Spa Pedicure",
    description: "Luxurious spa pedicure with extended foot massage, exfoliation, mask, and premium polish.",
    price: 1200.00,
    category: "Nail Care",
    duration: 90,
    is_popular: true,
    image: "spa-pedicure.jpg"
  },
  {
    name: "Nail Art - Simple",
    description: "Creative nail art with simple designs, patterns, and decorative elements per nail.",
    price: 100.00,
    category: "Nail Care",
    duration: 15,
    is_popular: false,
    image: "nail-art-simple.jpg"
  },
  {
    name: "Nail Art - Complex",
    description: "Intricate nail art with detailed designs, 3D elements, and premium decorations per nail.",
    price: 300.00,
    category: "Nail Care",
    duration: 30,
    is_popular: false,
    image: "nail-art-complex.jpg"
  },
  {
    name: "Nail Extensions - Acrylic",
    description: "Durable acrylic nail extensions for length and strength with shaping and polish.",
    price: 2000.00,
    category: "Nail Care",
    duration: 120,
    is_popular: false,
    image: "acrylic-extensions.jpg"
  },
  {
    name: "Nail Extensions - Gel",
    description: "Natural-looking gel nail extensions with flexible finish and glossy appearance.",
    price: 2500.00,
    category: "Nail Care",
    duration: 135,
    is_popular: false,
    image: "gel-extensions.jpg"
  },
  {
    name: "French Manicure",
    description: "Classic French manicure with white tips and nude base for an elegant, timeless look.",
    price: 700.00,
    category: "Nail Care",
    duration: 50,
    is_popular: true,
    image: "french-manicure.jpg"
  },
  {
    name: "Nail Repair",
    description: "Professional nail repair service for broken, cracked, or damaged nails.",
    price: 300.00,
    category: "Nail Care",
    duration: 30,
    is_popular: false,
    image: "nail-repair.jpg"
  },

  // Makeup & Styling
  {
    name: "Party Makeup",
    description: "Glamorous party makeup with bold eyes, contouring, and long-lasting finish for special occasions.",
    price: 2500.00,
    category: "Makeup & Styling",
    duration: 90,
    is_popular: true,
    image: "party-makeup.jpg"
  },
  {
    name: "Bridal Makeup",
    description: "Complete bridal makeup package with trial, premium products, and touch-up kit for your special day.",
    price: 12000.00,
    category: "Makeup & Styling",
    duration: 180,
    is_popular: true,
    image: "bridal-makeup.jpg"
  },
  {
    name: "Engagement Makeup",
    description: "Elegant engagement makeup with sophisticated look, perfect for photography and celebrations.",
    price: 5500.00,
    category: "Makeup & Styling",
    duration: 120,
    is_popular: true,
    image: "engagement-makeup.jpg"
  },
  {
    name: "Professional Makeup",
    description: "Corporate and professional makeup for business meetings, interviews, and formal events.",
    price: 3000.00,
    category: "Makeup & Styling",
    duration: 75,
    is_popular: false,
    image: "professional-makeup.jpg"
  },
  {
    name: "Evening Makeup",
    description: "Sophisticated evening makeup with dramatic eyes and elegant finish for dinner dates and events.",
    price: 2800.00,
    category: "Makeup & Styling",
    duration: 85,
    is_popular: false,
    image: "evening-makeup.jpg"
  },
  {
    name: "Natural Day Makeup",
    description: "Fresh, natural makeup look perfect for daytime events and casual occasions.",
    price: 1800.00,
    category: "Makeup & Styling",
    duration: 60,
    is_popular: true,
    image: "day-makeup.jpg"
  },
  {
    name: "Hair Styling for Events",
    description: "Professional hair styling for weddings, parties, and special occasions with long-lasting hold.",
    price: 2200.00,
    category: "Makeup & Styling",
    duration: 90,
    is_popular: true,
    image: "event-hairstyling.jpg"
  },
  {
    name: "Bridal Hair Styling",
    description: "Elaborate bridal hair styling with accessories, extensions if needed, and trial session.",
    price: 4500.00,
    category: "Makeup & Styling",
    duration: 120,
    is_popular: true,
    image: "bridal-hairstyling.jpg"
  },
  {
    name: "Makeup Trial",
    description: "Pre-event makeup trial to finalize your look and ensure perfect results on your special day.",
    price: 1500.00,
    category: "Makeup & Styling",
    duration: 90,
    is_popular: false,
    image: "makeup-trial.jpg"
  },

  // Spa & Wellness
  {
    name: "Full Body Massage",
    description: "Relaxing full body massage with aromatic oils to relieve stress, tension, and muscle pain.",
    price: 2800.00,
    category: "Spa & Wellness",
    duration: 90,
    is_popular: true,
    image: "body-massage.jpg"
  },
  {
    name: "Head & Shoulder Massage",
    description: "Therapeutic head and shoulder massage to relieve tension, headaches, and promote relaxation.",
    price: 1000.00,
    category: "Spa & Wellness",
    duration: 45,
    is_popular: true,
    image: "head-massage.jpg"
  },
  {
    name: "Aromatherapy Session",
    description: "Holistic aromatherapy treatment with essential oils for mental relaxation and emotional balance.",
    price: 3200.00,
    category: "Spa & Wellness",
    duration: 75,
    is_popular: false,
    image: "aromatherapy.jpg"
  },
  {
    name: "Body Scrub & Polish",
    description: "Exfoliating body scrub followed by moisturizing polish for smooth, soft, and glowing skin.",
    price: 2300.00,
    category: "Spa & Wellness",
    duration: 75,
    is_popular: true,
    image: "body-scrub.jpg"
  },
  {
    name: "Hot Stone Massage",
    description: "Therapeutic hot stone massage using heated stones to penetrate deep into muscles for ultimate relaxation.",
    price: 3500.00,
    category: "Spa & Wellness",
    duration: 90,
    is_popular: false,
    image: "hot-stone.jpg"
  },
  {
    name: "Foot Reflexology",
    description: "Traditional foot reflexology massage targeting pressure points to promote overall health and wellness.",
    price: 1200.00,
    category: "Spa & Wellness",
    duration: 60,
    is_popular: false,
    image: "reflexology.jpg"
  },
  {
    name: "Body Wrap Treatment",
    description: "Detoxifying body wrap with natural ingredients to tone, tighten, and nourish the skin.",
    price: 2800.00,
    category: "Spa & Wellness",
    duration: 90,
    is_popular: false,
    image: "body-wrap.jpg"
  },

  // Specialized Treatments
  {
    name: "Eyebrow Threading",
    description: "Precise eyebrow shaping using traditional threading technique for perfectly defined brows.",
    price: 300.00,
    category: "Specialized Treatments",
    duration: 20,
    is_popular: true,
    image: "eyebrow-threading.jpg"
  },
  {
    name: "Eyebrow Tinting",
    description: "Professional eyebrow tinting to enhance color and definition for fuller-looking brows.",
    price: 500.00,
    category: "Specialized Treatments",
    duration: 30,
    is_popular: false,
    image: "eyebrow-tinting.jpg"
  },
  {
    name: "Eyelash Extensions",
    description: "Individual eyelash extensions for longer, fuller lashes that last 2-3 weeks.",
    price: 2500.00,
    category: "Specialized Treatments",
    duration: 120,
    is_popular: true,
    image: "lash-extensions.jpg"
  },
  {
    name: "Eyelash Tinting",
    description: "Eyelash tinting service to darken and define natural lashes without daily mascara.",
    price: 600.00,
    category: "Specialized Treatments",
    duration: 30,
    is_popular: false,
    image: "lash-tinting.jpg"
  },
  {
    name: "Upper Lip Threading",
    description: "Gentle upper lip hair removal using threading technique for smooth, hair-free skin.",
    price: 200.00,
    category: "Specialized Treatments",
    duration: 15,
    is_popular: true,
    image: "lip-threading.jpg"
  },
  {
    name: "Full Face Threading",
    description: "Complete facial hair removal using threading for forehead, cheeks, chin, and upper lip.",
    price: 800.00,
    category: "Specialized Treatments",
    duration: 45,
    is_popular: false,
    image: "face-threading.jpg"
  },
  {
    name: "Waxing - Arms",
    description: "Professional arm waxing service for smooth, hair-free arms lasting 3-4 weeks.",
    price: 800.00,
    category: "Specialized Treatments",
    duration: 30,
    is_popular: true,
    image: "arm-waxing.jpg"
  },
  {
    name: "Waxing - Legs",
    description: "Complete leg waxing service from thigh to ankle for silky smooth legs.",
    price: 1200.00,
    category: "Specialized Treatments",
    duration: 45,
    is_popular: true,
    image: "leg-waxing.jpg"
  },
  {
    name: "Waxing - Underarms",
    description: "Quick and efficient underarm waxing for clean, smooth underarms.",
    price: 400.00,
    category: "Specialized Treatments",
    duration: 15,
    is_popular: true,
    image: "underarm-waxing.jpg"
  },
  {
    name: "Bikini Waxing",
    description: "Professional bikini area waxing with hygienic practices and soothing aftercare.",
    price: 1000.00,
    category: "Specialized Treatments",
    duration: 30,
    is_popular: false,
    image: "bikini-waxing.jpg"
  }
];

async function seedServices() {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync database
    await sequelize.sync({ alter: true });
    console.log('✅ Database synchronized successfully.');

    // Clear existing services (optional - remove this if you want to keep existing services)
    // await Service.destroy({ where: {} });
    // console.log('🗑️ Existing services cleared.');

    // Insert new services
    const createdServices = await Service.bulkCreate(beautyServices, {
      ignoreDuplicates: true // This will ignore services that already exist
    });

    console.log(`✅ Successfully seeded ${createdServices.length} beauty salon services!`);
    
    // Display summary by category
    const categories = [...new Set(beautyServices.map(s => s.category))];
    console.log('\n📊 Services by Category:');
    
    for (const category of categories) {
      const count = beautyServices.filter(s => s.category === category).length;
      console.log(`   ${category}: ${count} services`);
    }

    console.log('\n🎉 Database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

// Run the seeding function
seedServices();