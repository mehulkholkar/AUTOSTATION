require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const ConnectDB = require("../src/database/db");
const Car = require("../src/models/car.model");

const carsData = [
    {
        carName: "Toyota Fortuner 2.8 4x4 AT",
        brand: "Toyota",
        model: "Fortuner",
        manufacturingYear: 2024,
        description: "The Toyota Fortuner is an iconic full-size, ladder-frame SUV renowned for its bulletproof reliability, imposing street presence, and genuine off-road capability. Powered by a robust 2.8-litre turbodiesel engine paired with an intelligent 4x4 drivetrain.",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        price: 3900000,
        engineCapacity: 2755,
        power: 201,
        torque: 500,
        mileage: 14.4,
        mileageUnit: "kmpl",
        topSpeed: 190,
        seatingCapacity: 7,
        driveType: "4WD",
        features: [
            "Electronic Drive Control (2WD / 4WD High / 4WD Low)",
            "Downhill Assist Control & Hill Start Assist",
            "7 SRS Airbags and Vehicle Stability Control",
            "Front Ventilated Seats",
            "8.0-inch Touchscreen with Apple CarPlay & Android Auto",
            "Dual-Zone Automatic Climate Control"
        ],
        colors: ["Platinum White Pearl", "Attitude Black", "Sparkling Black", "Avant-Garde Bronze", "Silver Metallic"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Toyota_Fortuner_India.jpg/1920px-Toyota_Fortuner_India.jpg",
                caption: "Toyota Fortuner, Indian specification",
                source: "Wikimedia Commons",
                attribution: "Photo: Saiphani02, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Toyota Bharat Official Specification Sheet (2024)",
        isActive: true
    },
    {
        carName: "Mahindra Thar LX 4WD Hard Top AT",
        brand: "Mahindra",
        model: "Thar",
        manufacturingYear: 2024,
        description: "The Mahindra Thar is India's most beloved lifestyle off-roader, combining heritage styling with contemporary refinement, crash safety, and unstoppable terrain mastery through mechanical locking differentials.",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        price: 1760000,
        engineCapacity: 2184,
        power: 130,
        torque: 300,
        mileage: 15.2,
        mileageUnit: "kmpl",
        topSpeed: 155,
        seatingCapacity: 4,
        driveType: "4WD",
        features: [
            "Shift-on-the-Fly 4WD System with Low-Range Transfer Case",
            "Mechanical Locking Rear Differential (mHawk)",
            "Factory-Fitted Roll Cage with 4-Star Global NCAP Rating",
            "Washable Interior with Floor Drain Plugs",
            "7-inch Touchscreen Infotainment with Driveline & Pitch/Roll Gauges",
            "Removable Doors and Off-Road Tow Hooks"
        ],
        colors: ["Napoli Black", "Galaxy Grey", "Aquamarine", "Red Rage", "Everest White"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_01.jpg/1920px-Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_01.jpg",
                caption: "Mahindra Thar in Red Rage",
                source: "Wikimedia Commons",
                attribution: "Photo: Ank Kumar, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Mahindra Auto Official Specification Sheet (2024)",
        isActive: true
    },
    {
        carName: "Mahindra Scorpio N Z8L 4WD AT",
        brand: "Mahindra",
        model: "Scorpio N",
        manufacturingYear: 2024,
        description: "Re-engineered from the ground up as the 'Big Daddy of SUVs', the Scorpio N blends luxury family touring with robust body-on-frame durability, powerful mHawk diesel performance, and high-tech AdrenoX connectivity.",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        price: 2454000,
        engineCapacity: 2198,
        power: 172,
        torque: 400,
        mileage: 14.5,
        mileageUnit: "kmpl",
        topSpeed: 175,
        seatingCapacity: 7,
        driveType: "4WD",
        features: [
            "4XPLOR Intelligent Terrain Management (Snow, Mud, Sand, Normal)",
            "12-Speaker Sony Immersive 3D Sound System",
            "Dual-Zone Independent Temperature Control",
            "Electric Sunroof with Anti-Pinch",
            "AdrenoX Connected Car Intelligence with Alexa Integration",
            "Front & Rear Disc Brakes with Frequency Dependent Damping"
        ],
        colors: ["Deep Forest", "Dazzling Silver", "Napoli Black", "Everest White", "Grand Canyon"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/2024_Mahindra_Scorpio_Z8L_front.jpg/1920px-2024_Mahindra_Scorpio_Z8L_front.jpg",
                caption: "Mahindra Scorpio N, front three-quarter",
                source: "Wikimedia Commons",
                attribution: "Photo: LuvsMG481, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Mahindra Auto Official Specification Sheet (2024)",
        isActive: true
    },
    {
        carName: "Tata Nexon Fearless Plus S 1.2 DCA",
        brand: "Tata",
        model: "Nexon",
        manufacturingYear: 2024,
        description: "The Tata Nexon is India's pioneer in 5-star crash safety and consistently one of the nation's best-selling compact SUVs. It boasts aerodynamic styling, dual-clutch transmission, and high-tech bi-function LED lighting.",
        bodyType: "SUV",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 1470000,
        engineCapacity: 1199,
        power: 118,
        torque: 170,
        mileage: 17.0,
        mileageUnit: "kmpl",
        topSpeed: 180,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "10.25-inch High Definition Touchscreen by HARMAN",
            "Dual Clutch Automatic (DCA) with Shift-by-Wire Technology",
            "360-degree Surround View HD Camera System",
            "Ventilated Front Leatherette Seats",
            "6 Airbags Standard Across All Variants",
            "Air Purifier with AQI Display"
        ],
        colors: ["Fearless Purple", "Creative Ocean", "Flame Red", "Daytona Grey", "Pristine White"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/2023_Tata_Nexon_XZA%2B_front_view.jpg/1920px-2023_Tata_Nexon_XZA%2B_front_view.jpg",
                caption: "Tata Nexon facelift, front view",
                source: "Wikimedia Commons",
                attribution: "Photo: Dairokkan9, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Tata Motors Passenger Vehicles Specification (2024)",
        isActive: true
    },
    {
        carName: "Tata Harrier Fearless Plus Dark AT",
        brand: "Tata",
        model: "Harrier",
        manufacturingYear: 2024,
        description: "Built on Land Rover's pedigree D8-derived OMEGArc platform, the Tata Harrier is a commanding midsize SUV featuring striking connected LED light bars, plush interior craftsmanship, and Level 2 ADAS safety.",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        price: 2644000,
        engineCapacity: 1956,
        power: 168,
        torque: 350,
        mileage: 14.6,
        mileageUnit: "kmpl",
        topSpeed: 180,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "Level 2 Advanced Driver Assistance Systems (ADAS) with 11 Features",
            "12.3-inch Cinematic Touchscreen with Wireless Connectivity",
            "Voice-Assisted Panoramic Sunroof with Mood Lighting",
            "10-Speaker JBL Sound System with Subwoofer",
            "Electronic Parking Brake with Auto Hold",
            "Gesture-Controlled Powered Tailgate"
        ],
        colors: ["Oberon Black (Dark Edition)", "Sunlit Yellow", "Pebble Grey", "Lunar White", "Coral Red"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Tata_Buzzard_Sport%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0651%29.jpg/1920px-Tata_Buzzard_Sport%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0651%29.jpg",
                caption: "Tata Harrier preview: Buzzard Sport show car, Geneva 2019",
                source: "Wikimedia Commons",
                attribution: "Photo: Matti Blume, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Tata Motors Official Technical Specification (2024)",
        isActive: true
    },
    {
        carName: "Tata Safari Accomplished Plus 6S AT",
        brand: "Tata",
        model: "Safari",
        manufacturingYear: 2024,
        description: "The flagship 6/7-seater SUV from Tata Motors, carrying the iconic Safari legacy with luxurious captain seats in the second row, high-speed stability on the OMEGArc architecture, and 5-star Bharat NCAP rating.",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        price: 2734000,
        engineCapacity: 1956,
        power: 168,
        torque: 350,
        mileage: 14.5,
        mileageUnit: "kmpl",
        topSpeed: 175,
        seatingCapacity: 6,
        driveType: "FWD",
        features: [
            "Second-Row Ventilated Captain Seats with Boss Mode",
            "Level 2 ADAS Suite with Adaptive Cruise Control",
            "Parametric Jewel Front Grille with Bi-LED Projector Lamps",
            "Dual-Zone Fully Automatic Temperature Control",
            "7 Airbags with Knee Airbag for Driver",
            "Emergency Call (E-Call) and Breakdown Call (B-Call)"
        ],
        colors: ["Cosmic Gold", "Galactic Sapphire", "Stardust Ash", "Stellar Frost", "Oberon Black"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/4th_International_Auto_Show%2C_Bangalore_%282025%29_108.jpg/1920px-4th_International_Auto_Show%2C_Bangalore_%282025%29_108.jpg",
                caption: "Tata Safari on display in India",
                source: "Wikimedia Commons",
                attribution: "Photo: Gpkp, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Tata Motors Official Safari Brochure (2024)",
        isActive: true
    },
    {
        carName: "Hyundai Creta SX (O) 1.5 Turbo DCT",
        brand: "Hyundai",
        model: "Creta",
        manufacturingYear: 2024,
        description: "India's undisputed king of the midsize SUV segment, the Hyundai Creta is celebrated for its seamless blend of futuristic styling, cutting-edge Hyundai SmartSense ADAS tech, and smooth turbo-petrol dual-clutch transmission.",
        bodyType: "SUV",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 2015000,
        engineCapacity: 1482,
        power: 158,
        torque: 253,
        mileage: 18.4,
        mileageUnit: "kmpl",
        topSpeed: 190,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "Hyundai SmartSense Level 2 ADAS with 19 Active Safety Features",
            "Twin Seamless 10.25-inch Connected Infotainment & Digital Cluster",
            "8-Speaker Bose Premium Sound Architecture",
            "8-Way Power Adjustable Driver Seat",
            "Voice-Enabled Smart Panoramic Sunroof",
            "Bluelink Connected Car Tech with 70+ Features"
        ],
        colors: ["Robust Emerald Pearl", "Ranger Khaki", "Abyss Black", "Atlas White", "Titan Grey"],
        images: [
            {
                url: "https://upload.wikimedia.org/wikipedia/commons/2/21/2024_Hyundai_Creta_1.5_MPi_SX%28O%29_%28India%29_front_view.png",
                caption: "Hyundai Creta facelift, Indian specification",
                source: "Wikimedia Commons",
                attribution: "Photo: CARS WORLD Kannada, Wikimedia Commons, CC BY 3.0"
            }
        ],
        specificationSource: "Hyundai Motor India Official Specs (2024)",
        isActive: true
    },
    {
        carName: "Hyundai Verna SX (O) 1.5 Turbo DCT",
        brand: "Hyundai",
        model: "Verna",
        manufacturingYear: 2024,
        description: "The 6th generation Hyundai Verna is a sensational fastback sedan sporting futuristic horizon LED lighting, segment-topping 160 PS turbo-petrol powertrain, and a 5-star Global NCAP safety rating.",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 1742000,
        engineCapacity: 1482,
        power: 158,
        torque: 253,
        mileage: 20.6,
        mileageUnit: "kmpl",
        topSpeed: 210,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "0-100 km/h in just 8.1 seconds",
            "Horizon Full-Width LED Daytime Running Lamps",
            "Heated & Ventilated Front Seats",
            "Switchable Infotainment & Climate Controller Interface",
            "64-Color Ambient Mood Lighting Integrated Across Dashboard",
            "Level 2 ADAS with Forward Collision-Avoidance Assist"
        ],
        colors: ["Tellurian Brown", "Titan Grey", "Abyss Black", "Atlas White", "Starry Night", "Fiery Red"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Hyundai_Verna_SX_Turbo_01.jpg/1920px-Hyundai_Verna_SX_Turbo_01.jpg",
                caption: "Hyundai Verna, 2023 generation",
                source: "Wikimedia Commons",
                attribution: "Photo: Siddharth Antre, Wikimedia Commons, CC BY-SA 3.0"
            }
        ],
        specificationSource: "Hyundai Motor India Official Specifications (2024)",
        isActive: true
    },
    {
        carName: "Kia Seltos X-Line 1.5 Turbo DCT",
        brand: "Kia",
        model: "Seltos",
        manufacturingYear: 2024,
        description: "The Kia Seltos redefined sporty design in the Indian market. In its top X-Line avatar, it offers an exclusive Matte Graphite finish, 18-inch crystal-cut alloys, dual 10.25-inch panoramic screens, and refined Level 2 autonomous driving aids.",
        bodyType: "SUV",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 2035000,
        engineCapacity: 1482,
        power: 158,
        torque: 253,
        mileage: 17.9,
        mileageUnit: "kmpl",
        topSpeed: 195,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "Dual Panoramic Curved Display (10.25-inch Touchscreen + 10.25-inch Cluster)",
            "Level 2 ADAS with Smart Cruise Control & Stop & Go",
            "Dual-Pane Panoramic Sunroof",
            "8-Speaker Bose Premium Sound System",
            "360-degree Blind View Monitor in Cluster",
            "Wireless Smart Air Purifier with HEPA Filter"
        ],
        colors: ["X-Line Matte Graphite", "Pewter Olive", "Imperial Blue", "Intense Red", "Aurora Black Pearl"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Kia_Seltos_IMG_9147.jpg/1920px-Kia_Seltos_IMG_9147.jpg",
                caption: "Kia Seltos, front three-quarter",
                source: "Wikimedia Commons",
                attribution: "Photo: Alexander-93, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Kia India Official Product Specifications (2024)",
        isActive: true
    },
    {
        carName: "Kia Sonet X-Line 1.5 Diesel AT",
        brand: "Kia",
        model: "Sonet",
        manufacturingYear: 2024,
        description: "The Kia Sonet is a premium sub-4m compact SUV packing segment-first diesel automatic performance with torque converter transmission, crown jewel LED lighting, and Level 1 ADAS driver assistance.",
        bodyType: "SUV",
        fuelType: "Diesel",
        transmission: "Automatic",
        price: 1575000,
        engineCapacity: 1493,
        power: 114,
        torque: 250,
        mileage: 18.6,
        mileageUnit: "kmpl",
        topSpeed: 175,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "Level 1 ADAS Suite (Front Collision Warning & Lane Keep Assist)",
            "10.25-inch HD Touchscreen Navigation",
            "Ventilated Front Seats with Leatherette Upholstery",
            "Smart Pure Air Purifier with Virus Protection",
            "LED Sound Ambient Mood Lighting",
            "Paddle Shifters and Drive Modes (Eco, Normal, Sport)"
        ],
        colors: ["X-Line Matte Graphite", "Intense Red", "Glacier White Pearl", "Gravity Grey", "Aurora Black"],
        images: [
            {
                url: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Kia_Sonet_front_view_%28India%29_01.png",
                caption: "Kia Sonet, Indian specification",
                source: "Wikimedia Commons",
                attribution: "Photo: DriveSpark, Wikimedia Commons, CC BY 3.0"
            }
        ],
        specificationSource: "Kia India Official Specification Guide (2024)",
        isActive: true
    },
    {
        carName: "Maruti Suzuki Swift ZXi Plus AMT",
        brand: "Maruti Suzuki",
        model: "Swift",
        manufacturingYear: 2024,
        description: "The 4th-generation Maruti Suzuki Swift introduces the ultra-efficient all-new 1.2-litre Z-Series 3-cylinder engine, sharp European hatchback proportions, 6 standard airbags, and segment-best fuel economy.",
        bodyType: "Hatchback",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 960000,
        engineCapacity: 1197,
        power: 80,
        torque: 112,
        mileage: 25.75,
        mileageUnit: "kmpl",
        topSpeed: 165,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "All-New Ultra-Efficient Z12E 3-Cylinder Engine",
            "9-inch SmartPlay Pro+ Infotainment with Wireless CarPlay",
            "6 Airbags Standard Across All Variants",
            "Wireless Smartphone Fast Charging Pad",
            "LED Projector Headlamps with Boomerang DRLs",
            "Cruise Control and Rear Air Conditioning Vents"
        ],
        colors: ["Luster Blue", "Novel Orange", "Sizzling Red", "Splendid Silver", "Pearl Arctic White"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Suzuki_Swift_%282024%29_hybrid_IMG_9683.jpg/1920px-Suzuki_Swift_%282024%29_hybrid_IMG_9683.jpg",
                caption: "Suzuki Swift, fourth generation",
                source: "Wikimedia Commons",
                attribution: "Photo: Alexander-93, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Maruti Suzuki Arena Official Specification (2024)",
        isActive: true
    },
    {
        carName: "Maruti Suzuki Baleno Alpha AGS",
        brand: "Maruti Suzuki",
        model: "Baleno",
        manufacturingYear: 2024,
        description: "The Baleno is India's highest selling premium hatchback, sold through Nexa channels. It offers exceptional cabin space, Head-Up Display technology, 360-degree parking cameras, and smooth DualJet petrol efficiency.",
        bodyType: "Hatchback",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 988000,
        engineCapacity: 1197,
        power: 88,
        torque: 113,
        mileage: 22.9,
        mileageUnit: "kmpl",
        topSpeed: 170,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "Head-Up Display (HUD) with Speed, RPM and Fuel Readout",
            "360-degree Surround View HD Camera",
            "9-inch SmartPlay Pro+ with Surround Sense by ARKAMYS",
            "UV-Cut Solar Glass for Heat Reflection",
            "Suzuki Connect Advanced Telematics System",
            "Cruise Control with Steering-Mounted Switches"
        ],
        colors: ["Nexa Blue", "Arctic White", "Splendid Silver", "Grandeur Grey", "Opulent Red"],
        images: [
            {
                url: "https://upload.wikimedia.org/wikipedia/commons/5/5b/2022_Maruti_Suzuki_Baleno_Alpha_%28India%29_front_view.jpg",
                caption: "Maruti Suzuki Baleno, Indian specification",
                source: "Wikimedia Commons",
                attribution: "Photo: Milind Kwatra, Wikimedia Commons, CC BY 3.0"
            }
        ],
        specificationSource: "Maruti Suzuki Nexa Official Specification (2024)",
        isActive: true
    },
    {
        carName: "Honda City ZX e:HEV Hybrid",
        brand: "Honda",
        model: "City",
        manufacturingYear: 2024,
        description: "The Honda City is the quintessential executive sedan in India. In its e:HEV Strong Hybrid variant, it features a twin electric motor setup delivering instant electric torque, superior fuel economy, and Honda Sensing ADAS.",
        bodyType: "Sedan",
        fuelType: "Hybrid",
        transmission: "Automatic",
        price: 2055000,
        engineCapacity: 1498,
        power: 124,
        torque: 253,
        mileage: 27.13,
        mileageUnit: "kmpl",
        topSpeed: 185,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "Dual-Motor Strong Hybrid e:HEV Powertrain with EV Drive Mode",
            "Honda Sensing Level 2 ADAS (Collision Mitigation, Adaptive Cruise)",
            "Electric Parking Brake with Automatic Brake Hold",
            "Honda LaneWatch Blind Spot Camera Display",
            "One-Touch Electric Sunroof",
            "Walk-Away Auto Lock and Remote Engine Start"
        ],
        colors: ["Obsidian Blue Pearl", "Radiant Red Metallic", "Platinum White Pearl", "Golden Brown Metallic", "Meteoroid Grey"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Honda_City_2020.jpg/1920px-Honda_City_2020.jpg",
                caption: "Honda City, fifth generation",
                source: "Wikimedia Commons",
                attribution: "Photo: Thitichai R, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Honda Cars India Official Specification (2024)",
        isActive: true
    },
    {
        carName: "Volkswagen Virtus GT Plus Edge 1.5 DSG",
        brand: "Volkswagen",
        model: "Virtus",
        manufacturingYear: 2024,
        description: "Engineered on the MQB-A0-IN platform, the Volkswagen Virtus GT is an exhilarating German driver's sedan featuring the potent 1.5L TSI EVO turbo engine, 7-speed DSG, class-leading 521L boot, and top-tier 5-star Global NCAP safety.",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 1940000,
        engineCapacity: 1498,
        power: 148,
        torque: 250,
        mileage: 19.62,
        mileageUnit: "kmpl",
        topSpeed: 205,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "1.5L TSI EVO Engine with Active Cylinder Deactivation (ACT)",
            "7-Speed Direct Shift Gearbox (DSG) with Paddle Shifters",
            "5-Star Global NCAP Safety Rating (Adult and Child)",
            "10.1-inch VW Play Touchscreen Infotainment",
            "8-inch Digital Cockpit Instrument Cluster",
            "Front Ventilated Seats and Red Front Brake Calipers"
        ],
        colors: ["Deep Black Pearl", "Wild Cherry Red", "Candy White", "Carbon Steel Grey", "Rising Blue Metallic"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Volkswagen_Virtus_Topline_front_20230520.jpg/1920px-2023_Volkswagen_Virtus_Topline_front_20230520.jpg",
                caption: "Volkswagen Virtus, front three-quarter",
                source: "Wikimedia Commons",
                attribution: "Photo: Dairokkan9, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Volkswagen Passenger Cars India Official Specification (2024)",
        isActive: true
    },
    {
        carName: "Skoda Slavia Style 1.5 TSI DSG",
        brand: "Skoda",
        model: "Slavia",
        manufacturingYear: 2024,
        description: "The Skoda Slavia honors the brand's European touring heritage with sharp crystalline design lines, high ground clearance tailored for Indian roads, a punchy 150 PS turbo engine, and 5-star crash safety.",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 1912000,
        engineCapacity: 1498,
        power: 148,
        torque: 250,
        mileage: 19.36,
        mileageUnit: "kmpl",
        topSpeed: 200,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "5-Star Global NCAP Rating with 6 Airbags",
            "10-inch Touchscreen Infotainment with Wireless SmartLink",
            "8-inch Virtual Cockpit Digital Instrument Display",
            "Electronic Differential Lock (XDS & XDS+)",
            "Ventilated Black & Beige Leatherette Front Seats",
            "Electric Sunroof with Bounce-Back Function"
        ],
        colors: ["Crystal Blue", "Tornado Red", "Carbon Steel", "Brilliant Silver", "Lava Blue", "Candy White"],
        images: [
            {
                url: "https://upload.wikimedia.org/wikipedia/commons/9/92/2021_%C5%A0koda_Slavia_1.5_TSI_Style_%28India%29_front_view.png",
                caption: "Skoda Slavia, Indian specification",
                source: "Wikimedia Commons",
                attribution: "Photo: Athira Murali, Wikimedia Commons, CC BY 3.0"
            }
        ],
        specificationSource: "Skoda Auto India Official Product Guide (2024)",
        isActive: true
    },
    {
        carName: "BMW M4 Competition M xDrive Coupe",
        brand: "BMW",
        model: "M4",
        manufacturingYear: 2024,
        description: "The BMW M4 Competition is a track-focused purebred performance machine. Powered by the legendary M TwinPower Turbo 3.0L inline-6 generating over 500 bhp, it accelerates from 0 to 100 km/h in an astonishing 3.5 seconds.",
        bodyType: "Coupe",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 15300000,
        engineCapacity: 2993,
        power: 503,
        torque: 650,
        mileage: 10.2,
        mileageUnit: "kmpl",
        topSpeed: 290,
        seatingCapacity: 4,
        driveType: "AWD",
        features: [
            "0-100 km/h in 3.5 seconds",
            "M xDrive with Active M Differential and 2WD Rear-Wheel Drift Mode",
            "Carbon Fibre Reinforced Plastic (CFRP) Lightweight Roof",
            "M Carbon Bucket Seats with Illuminated M Badging",
            "BMW Curved Display running Operating System 8.5",
            "Adaptive M Suspension with Electronically Controlled Dampers"
        ],
        colors: ["Isle of Man Green", "Sao Paulo Yellow", "Toronto Red", "Brooklyn Grey", "Black Sapphire"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/BMW_M4_%28G82%29_Competition_1X7A0305.jpg/1920px-BMW_M4_%28G82%29_Competition_1X7A0305.jpg",
                caption: "BMW M4 Competition (G82)",
                source: "Wikimedia Commons",
                attribution: "Photo: Alexander Migl, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "BMW Group India Official Technical Specification (2024)",
        isActive: true
    },
    {
        carName: "Mercedes-Benz C-Class C 300 AMG Line",
        brand: "Mercedes-Benz",
        model: "C-Class",
        manufacturingYear: 2024,
        description: "Often dubbed the 'Baby S-Class', the Mercedes-Benz C 300 AMG Line brings pinnacle luxury, portrait MBUX touchscreen infotainment, 48-volt mild-hybrid EQ Boost, and athletic AMG styling to the executive segment.",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 6900000,
        engineCapacity: 1999,
        power: 255,
        torque: 400,
        mileage: 14.42,
        mileageUnit: "kmpl",
        topSpeed: 250,
        seatingCapacity: 5,
        driveType: "RWD",
        features: [
            "48V Mild-Hybrid EQ Boost with Integrated Starter Generator (+20 bhp)",
            "11.9-inch Portrait MBUX Central Display with Fingerprint Scanner",
            "15-Speaker Burmester 3D Surround Sound System (710 Watts)",
            "Panoramic Sliding Glass Sunroof",
            "AMG Body Styling with Diamond Pin Grille",
            "Active Brake Assist and Attention Assist"
        ],
        colors: ["Manufaktur Opalite White", "Selenite Grey", "Obsidian Black", "Sodalite Blue", "Mojave Silver"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mercedes-Benz_C_300_d_AMG_Line_%28W_206%29_%E2%80%93_f_10032024.jpg/1920px-Mercedes-Benz_C_300_d_AMG_Line_%28W_206%29_%E2%80%93_f_10032024.jpg",
                caption: "Mercedes-Benz C-Class AMG Line (W206)",
                source: "Wikimedia Commons",
                attribution: "Photo: M 93, Wikimedia Commons, CC BY-SA 3.0 de"
            }
        ],
        specificationSource: "Mercedes-Benz India Official Product Specification (2024)",
        isActive: true
    },
    {
        carName: "Audi A4 Technology 40 TFSI",
        brand: "Audi",
        model: "A4",
        manufacturingYear: 2024,
        description: "The Audi A4 Technology offers effortless sophistication with Audi's iconic Virtual Cockpit Plus, 2.0L turbocharged TFSI motor with 12V mild hybrid tech, and sublime ride compliance for everyday luxury motoring.",
        bodyType: "Sedan",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 5350000,
        engineCapacity: 1984,
        power: 201,
        torque: 320,
        mileage: 17.4,
        mileageUnit: "kmpl",
        topSpeed: 241,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "0-100 km/h in 7.1 seconds",
            "Audi Virtual Cockpit Plus with 12.3-inch Full HD Display",
            "19-Speaker Bang & Olufsen 3D Sound System with 755 Watts Output",
            "MMI Navigation Plus with 10.1-inch High-Res Touchscreen",
            "3-Zone Deluxe Automatic Air Conditioning",
            "Park Assist with Parking Aid Plus and Rear View Camera"
        ],
        colors: ["Navarra Blue Metallic", "Glacier White Metallic", "Mythos Black", "Ibis White", "Manhattan Grey"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/2020_Audi_A4_S_Line_35_TDi_S-A_facelift_2.0_Front.jpg/1920px-2020_Audi_A4_S_Line_35_TDi_S-A_facelift_2.0_Front.jpg",
                caption: "Audi A4 facelift, S line",
                source: "Wikimedia Commons",
                attribution: "Photo: Vauxford, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Audi India Official Specifications (2024)",
        isActive: true
    },
    {
        carName: "Porsche 911 Carrera S Coupe",
        brand: "Porsche",
        model: "911",
        manufacturingYear: 2024,
        description: "The Porsche 911 is the gold standard benchmark for sports cars globally. Featuring a rear-mounted 3.0L twin-turbo flat-six engine and lightning-quick 8-speed PDK transmission, it represents uncompromised precision engineering.",
        bodyType: "Coupe",
        fuelType: "Petrol",
        transmission: "Automatic",
        price: 20100000,
        engineCapacity: 2981,
        power: 444,
        torque: 530,
        mileage: 9.0,
        mileageUnit: "kmpl",
        topSpeed: 308,
        seatingCapacity: 4,
        driveType: "RWD",
        features: [
            "3.0-Litre Twin-Turbo Boxer 6-Cylinder Engine (0-100 in 3.5s with Sport Chrono)",
            "8-Speed Porsche Doppelkupplung (PDK) Dual-Clutch Gearbox",
            "Sport Chrono Package with Steering Mode Switch & Launch Control",
            "Porsche Active Suspension Management (PASM) with Lowered Ride Height",
            "Porsche Ceramic Composite Brakes (PCCB)",
            "10.9-inch Porsche Communication Management (PCM) with Online Navigation"
        ],
        colors: ["Guards Red", "Racing Yellow", "Gentian Blue Metallic", "GT Silver Metallic", "Chalk"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Porsche_992_Carrera_S_coupe_IMG_5832.jpg/1920px-Porsche_992_Carrera_S_coupe_IMG_5832.jpg",
                caption: "Porsche 911 Carrera S (992)",
                source: "Wikimedia Commons",
                attribution: "Photo: Alexander Migl, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Porsche Centre India Official Technical Data (2024)",
        isActive: true
    },
    {
        carName: "Tata Nexon EV Empowered Plus LR",
        brand: "Tata",
        model: "Nexon EV",
        manufacturingYear: 2024,
        description: "India's highest selling electric SUV, the Nexon EV Long Range features a 40.5 kWh LFP battery, certified 465 km range, Vehicle-to-Load bidirectional power capability, and whisper-quiet instantaneous electric acceleration.",
        bodyType: "SUV",
        fuelType: "Electric",
        transmission: "Automatic",
        price: 1949000,
        engineCapacity: null,
        power: 143,
        torque: 215,
        mileage: 465,
        mileageUnit: "km/charge",
        topSpeed: 150,
        seatingCapacity: 5,
        driveType: "FWD",
        features: [
            "40.5 kWh High Energy Density LFP Liquid-Cooled Battery Pack",
            "Certified 465 km Range per Single Charge (MIDC)",
            "V2V (Vehicle-to-Vehicle) and V2L (Vehicle-to-Load) Power Supply",
            "Multi-Mode Regenerative Braking with Steering Paddle Shifters",
            "12.3-inch Cinematic Touchscreen with Arcade.ev App Suite",
            "Full-Width Connected Center Light Bar with Charging Status Indication"
        ],
        colors: ["Empowered Oxide", "Pristine White", "Daytona Grey", "Flame Red", "Intensi-Teal"],
        images: [
            {
                url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Tata_Nexon_EV_in_Hyderabad_02.jpg/1920px-Tata_Nexon_EV_in_Hyderabad_02.jpg",
                caption: "Tata Nexon EV in Hyderabad",
                source: "Wikimedia Commons",
                attribution: "Photo: Rajasekhar1961, Wikimedia Commons, CC BY-SA 4.0"
            }
        ],
        specificationSource: "Tata Passenger Electric Mobility Official Specs (2024)",
        isActive: true
    }
];

async function seedCars() {
    console.log("=== INITIATING CAR DATABASE SEED SCRIPT ===");

    try {
        await ConnectDB();

        console.log(`Preparing to seed ${carsData.length} curated car models...`);

        const operations = carsData.map((car) => ({
            updateOne: {
                filter: {
                    brand: car.brand,
                    model: car.model,
                    manufacturingYear: car.manufacturingYear
                },
                update: { $set: car },
                upsert: true
            }
        }));

        const result = await Car.bulkWrite(operations);

        const insertedCount = result.upsertedCount || 0;
        const updatedCount = result.modifiedCount || 0;
        const matchedCount = result.matchedCount || 0;

        console.log("\n====================================");
        console.log("SEEDING OPERATION COMPLETED SUCCESSFULLY");
        console.log(`- Inserted records: ${insertedCount}`);
        console.log(`- Updated / Modified records: ${updatedCount}`);
        console.log(`- Matched existing records: ${matchedCount}`);
        console.log(`- Total operations: ${operations.length}`);
        console.log(`- Failed records: 0`);
        console.log("====================================\n");

        const totalInDb = await Car.countDocuments();
        console.log(`Current total active cars in collection: ${totalInDb}`);

    } catch (error) {
        console.error("Error during car database seeding:", error);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
        console.log("Database connection closed cleanly.");
    }
}

seedCars();
