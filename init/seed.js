const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
require("dotenv").config();

const sampleListings = [

    // =========================
    // TRENDING
    // =========================

    {
        title: "Sunset Villa",
        description: "A beautiful modern villa with peaceful surroundings, warm interiors, and stunning sunset views.",
        price: 8500,
        location: "Goa",
        country: "India",
        category: "Trending",
        image: {
            filename: "sunset-villa",
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [74.1240, 15.2993]
        }
    },

    {
        title: "Glass House Retreat",
        description: "A stylish glass house surrounded by nature, perfect for a peaceful weekend escape.",
        price: 7200,
        location: "Manali",
        country: "India",
        category: "Trending",
        image: {
            filename: "glass-house-retreat",
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [77.1892, 32.2396]
        }
    },

    {
        title: "The Blue Haven",
        description: "A contemporary vacation home featuring elegant interiors, a private garden, and beautiful views.",
        price: 9500,
        location: "Udaipur",
        country: "India",
        category: "Trending",
        image: {
            filename: "blue-haven",
            url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.7125, 24.5854]
        }
    },


    // =========================
    // ICONIC CITIES
    // =========================

    {
        title: "Downtown Loft",
        description: "A modern loft in the heart of the city with stylish interiors and easy access to major attractions.",
        price: 6200,
        location: "Mumbai",
        country: "India",
        category: "Iconic Cities",
        image: {
            filename: "downtown-loft",
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [72.8777, 19.0760]
        }
    },

    {
        title: "City View Apartment",
        description: "A comfortable apartment offering beautiful city views and a convenient location for exploring Delhi.",
        price: 4800,
        location: "New Delhi",
        country: "India",
        category: "Iconic Cities",
        image: {
            filename: "city-view-apartment",
            url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [77.2090, 28.6139]
        }
    },

    {
        title: "Urban Luxury Suite",
        description: "A sophisticated city stay with modern furniture, spacious rooms, and excellent connectivity.",
        price: 7800,
        location: "Bengaluru",
        country: "India",
        category: "Iconic Cities",
        image: {
            filename: "urban-luxury-suite",
            url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [77.5946, 12.9716]
        }
    },


    // =========================
    // HOMES
    // =========================

    {
        title: "Cozy Family Home",
        description: "A warm and comfortable home with spacious rooms, a relaxing living area, and a peaceful neighborhood.",
        price: 4200,
        location: "Chandigarh",
        country: "India",
        category: "Homes",
        image: {
            filename: "cozy-family-home",
            url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [76.7794, 30.7333]
        }
    },

    {
        title: "Modern Country House",
        description: "A peaceful countryside home surrounded by greenery, ideal for families and long weekend stays.",
        price: 3900,
        location: "Dehradun",
        country: "India",
        category: "Homes",
        image: {
            filename: "modern-country-house",
            url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [78.0322, 30.3165]
        }
    },

    {
        title: "Peaceful Garden House",
        description: "A charming home with a private garden, comfortable bedrooms, and a calm atmosphere.",
        price: 4500,
        location: "Amritsar",
        country: "India",
        category: "Homes",
        image: {
            filename: "peaceful-garden-house",
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [74.8723, 31.6340]
        }
    },


    // =========================
    // MOUNTAINS
    // =========================

    {
        title: "Himalayan Cabin",
        description: "A cozy wooden cabin surrounded by mountains and pine forests, perfect for a quiet escape.",
        price: 5600,
        location: "Kasol",
        country: "India",
        category: "Mountains",
        image: {
            filename: "himalayan-cabin",
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [77.3150, 32.0098]
        }
    },

    {
        title: "Mountain Retreat",
        description: "A peaceful mountain retreat with panoramic views, wooden interiors, and fresh mountain air.",
        price: 6800,
        location: "Shimla",
        country: "India",
        category: "Mountains",
        image: {
            filename: "mountain-retreat",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [77.1734, 31.1048]
        }
    },

    {
        title: "Snowy Peak Lodge",
        description: "A comfortable lodge near the mountains with breathtaking views and a cozy fireplace.",
        price: 7500,
        location: "Gulmarg",
        country: "India",
        category: "Mountains",
        image: {
            filename: "snowy-peak-lodge",
            url: "https://images.unsplash.com/photo-1517825738774-7de9363ef735?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [74.3800, 34.0484]
        }
    },


    // =========================
    // CASTLES
    // =========================

    {
        title: "Royal Heritage Palace",
        description: "Experience a royal stay in a beautifully preserved heritage property filled with traditional architecture.",
        price: 12000,
        location: "Jaipur",
        country: "India",
        category: "Castles",
        image: {
            filename: "royal-heritage-palace",
            url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [75.7873, 26.9124]
        }
    },

    {
        title: "Historic Castle Estate",
        description: "A grand heritage stay featuring traditional architecture, elegant rooms, and beautiful gardens.",
        price: 14500,
        location: "Jodhpur",
        country: "India",
        category: "Castles",
        image: {
            filename: "historic-castle-estate",
            url: "https://images.unsplash.com/photo-1449452198679-05c7fd30f416?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        geometry: {
            type: "Point",
            coordinates: [73.0243, 26.2389]
        }
    },

    {
        title: "Hilltop Fort Residence",
        description: "A unique heritage residence overlooking the city, combining historic charm with modern comfort.",
        price: 11000,
        location: "Udaipur",
        country: "India",
        category: "Castles",
        image: {
            filename: "hilltop-fort-residence",
            url: "https://images.unsplash.com/photo-1582972236019-ea9e9f5f1bca?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.7125, 24.5854]
        }
    },


    // =========================
    // FARMS
    // =========================

    {
        title: "Green Valley Farmhouse",
        description: "A relaxing farmhouse surrounded by fields and greenery, perfect for families seeking a peaceful getaway.",
        price: 3800,
        location: "Punjab",
        country: "India",
        category: "Farms",
        image: {
            filename: "green-valley-farmhouse",
            url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [75.3412, 31.1471]
        }
    },

    {
        title: "Countryside Farm Stay",
        description: "Enjoy a quiet rural experience with open fields, fresh air, and comfortable traditional accommodation.",
        price: 3200,
        location: "Nashik",
        country: "India",
        category: "Farms",
        image: {
            filename: "countryside-farm-stay",
            url: "https://images.unsplash.com/photo-1500076656116-558758c991c1?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.7898, 19.9975]
        }
    },

    {
        title: "Orchard House",
        description: "A charming farmhouse surrounded by fruit trees, gardens, and peaceful countryside views.",
        price: 4100,
        location: "Himachal Pradesh",
        country: "India",
        category: "Farms",
        image: {
            filename: "orchard-house",
            url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [77.1734, 31.1048]
        }
    },


    // =========================
    // BEACH
    // =========================

    {
        title: "Beachfront Cottage",
        description: "Wake up to the sound of waves in this charming cottage located just steps from the beach.",
        price: 6500,
        location: "Goa",
        country: "India",
        category: "Beach",
        image: {
            filename: "beachfront-cottage",
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.7550, 15.2993]
        }
    },

    {
        title: "Ocean View Villa",
        description: "A spacious villa with beautiful ocean views, a relaxing outdoor area, and modern amenities.",
        price: 9800,
        location: "Alibaug",
        country: "India",
        category: "Beach",
        image: {
            filename: "ocean-view-villa",
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [72.8727, 18.6414]
        }
    },

    {
        title: "Palm Beach Escape",
        description: "A tropical stay surrounded by palm trees and peaceful coastal scenery, ideal for a relaxing holiday.",
        price: 7200,
        location: "Varkala",
        country: "India",
        category: "Beach",
        image: {
            filename: "palm-beach-escape",
            url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [76.7163, 8.7379]
        }
    },


    // =========================
    // AMAZING POOLS
    // =========================

    {
        title: "Infinity Pool Villa",
        description: "A luxurious villa featuring a stunning infinity pool overlooking beautiful natural surroundings.",
        price: 14000,
        location: "Lonavala",
        country: "India",
        category: "Amazing Pools",
        image: {
            filename: "infinity-pool-villa",
            url: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.4050, 18.7546]
        }
    },

    {
        title: "Luxury Pool House",
        description: "A stylish private villa with a spacious pool, modern interiors, and a peaceful outdoor lounge.",
        price: 11500,
        location: "Panchgani",
        country: "India",
        category: "Amazing Pools",
        image: {
            filename: "luxury-pool-house",
            url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.8097, 17.9236]
        }
    },

    {
        title: "Poolside Paradise",
        description: "Relax beside a beautiful private pool surrounded by greenery and elegant outdoor spaces.",
        price: 10200,
        location: "Alibaug",
        country: "India",
        category: "Amazing Pools",
        image: {
            filename: "poolside-paradise",
            url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [72.8727, 18.6414]
        }
    },


    // =========================
    // CAMPING
    // =========================

    {
        title: "Forest Camp",
        description: "A comfortable camping experience surrounded by forests, fresh air, and beautiful natural scenery.",
        price: 2800,
        location: "Rishikesh",
        country: "India",
        category: "Camping",
        image: {
            filename: "forest-camp",
            url: "https://images.unsplash.com/photo-1478827536114-da961b7c4b4e?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [78.2676, 30.0869]
        }
    },

    {
        title: "Lakeside Glamping",
        description: "Enjoy the outdoors without giving up comfort in this beautiful lakeside glamping retreat.",
        price: 3500,
        location: "Nainital",
        country: "India",
        category: "Camping",
        image: {
            filename: "lakeside-glamping",
            url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [79.4542, 29.3919]
        }
    },

    {
        title: "Mountain Camp Retreat",
        description: "A peaceful mountain camping experience with cozy tents, bonfires, and spectacular views.",
        price: 3000,
        location: "Bir",
        country: "India",
        category: "Camping",
        image: {
            filename: "mountain-camp-retreat",
            url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [76.7248, 31.8827]
        }
    },


    // =========================
    // ARCTIC
    // =========================

    {
        title: "Arctic Glass Cabin",
        description: "Stay warm inside a beautiful glass cabin while enjoying breathtaking snowy landscapes.",
        price: 18000,
        location: "Lapland",
        country: "Finland",
        category: "Arctic",
        image: {
            filename: "arctic-glass-cabin",
            url: "https://images.unsplash.com/photo-1517825738774-7de9363ef735?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [25.7482, 66.5039]
        }
    },

    {
        title: "Snow Valley Lodge",
        description: "A cozy winter lodge surrounded by snow-covered forests and peaceful Arctic landscapes.",
        price: 15500,
        location: "Tromso",
        country: "Norway",
        category: "Arctic",
        image: {
            filename: "snow-valley-lodge",
            url: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [18.9553, 69.6492]
        }
    },

    {
        title: "Northern Lights Cabin",
        description: "A secluded cabin designed for unforgettable winter nights beneath the Northern Lights.",
        price: 19500,
        location: "Kiruna",
        country: "Sweden",
        category: "Arctic",
        image: {
            filename: "northern-lights-cabin",
            url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [20.2253, 67.8558]
        }
    },


    // =========================
    // DESERT
    // =========================

    {
        title: "Desert Camp Retreat",
        description: "Experience peaceful desert nights, traditional hospitality, and beautiful golden sand dunes.",
        price: 5200,
        location: "Jaisalmer",
        country: "India",
        category: "Desert",
        image: {
            filename: "desert-camp-retreat",
            url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [70.9083, 26.9157]
        }
    },

    {
        title: "Golden Sand Villa",
        description: "A beautiful desert-inspired stay with traditional architecture, modern comfort, and peaceful surroundings.",
        price: 6800,
        location: "Jodhpur",
        country: "India",
        category: "Desert",
        image: {
            filename: "golden-sand-villa",
            url: "https://images.unsplash.com/photo-1470214304380-aadaedcfff1b?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [73.0243, 26.2389]
        }
    },

    {
        title: "Desert Sunset Retreat",
        description: "A peaceful desert retreat offering spectacular sunsets, comfortable rooms, and a unique travel experience.",
        price: 5900,
        location: "Pushkar",
        country: "India",
        category: "Desert",
        image: {
            filename: "desert-sunset-retreat",
            url: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=1200&auto=format&fit=crop"
        },
        geometry: {
            type: "Point",
            coordinates: [74.5511, 26.4899]
        }
    }
];


const initDB = async () => {

    try {

        await mongoose.connect(process.env.ATLASDB_URL);

        console.log("Connected to MongoDB");

        // Delete old dummy reviews first
        await Review.deleteMany({});

        // Delete all old dummy listings
        await Listing.deleteMany({});

        // Insert new listings
        await Listing.insertMany(sampleListings);

        console.log(`${sampleListings.length} listings added successfully`);

        await mongoose.connection.close();

        console.log("Database connection closed");

    } catch (err) {

        console.log("Error:", err);

        await mongoose.connection.close();

    }
};

initDB();