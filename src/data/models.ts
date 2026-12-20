// Hardcoded models for the current US lineup (2026/2027 model years).
// Last updated Dec 2026. Update this file every once in a while
// as brands add or drop models.
//
// Each row is one model, like a row in a database table:
//   id           - unique id for this model
//   name         - model name
//   brand_id     - matches an id in brands.ts
//   car_type_ids - matches ids in carTypes.ts; more than one when a
//                  model comes in multiple body styles
//                  (1 Sedan, 2 SUV, 3 Truck, 4 Coupe, 5 Hatchback,
//                   6 Wagon, 7 Convertible, 8 Van)

export const models = [
    // Toyota
    { id: 1, name: "Corolla", brand_id: 1, car_type_ids: [1, 5] },
    { id: 2, name: "Camry", brand_id: 1, car_type_ids: [1] },
    { id: 3, name: "Crown", brand_id: 1, car_type_ids: [1] },
    { id: 4, name: "Mirai", brand_id: 1, car_type_ids: [1] },
    { id: 5, name: "Corolla Cross", brand_id: 1, car_type_ids: [2] },
    { id: 6, name: "RAV4", brand_id: 1, car_type_ids: [2] },
    { id: 7, name: "bZ", brand_id: 1, car_type_ids: [2] },
    { id: 8, name: "bZ Woodland", brand_id: 1, car_type_ids: [2] },
    { id: 9, name: "C-HR", brand_id: 1, car_type_ids: [2] },
    { id: 10, name: "Crown Signia", brand_id: 1, car_type_ids: [2, 6] },
    { id: 11, name: "Highlander", brand_id: 1, car_type_ids: [2] },
    { id: 12, name: "Grand Highlander", brand_id: 1, car_type_ids: [2] },
    { id: 13, name: "4Runner", brand_id: 1, car_type_ids: [2] },
    { id: 14, name: "Land Cruiser", brand_id: 1, car_type_ids: [2] },
    { id: 15, name: "Sequoia", brand_id: 1, car_type_ids: [2] },
    { id: 16, name: "Tacoma", brand_id: 1, car_type_ids: [3] },
    { id: 17, name: "Tundra", brand_id: 1, car_type_ids: [3] },
    { id: 18, name: "GR86", brand_id: 1, car_type_ids: [4] },
    { id: 19, name: "GR Supra", brand_id: 1, car_type_ids: [4] },
    { id: 20, name: "Prius", brand_id: 1, car_type_ids: [5] },
    { id: 21, name: "GR Corolla", brand_id: 1, car_type_ids: [5] },
    { id: 22, name: "Sienna", brand_id: 1, car_type_ids: [8] },

    // Honda
    { id: 23, name: "Civic", brand_id: 2, car_type_ids: [1, 5] },
    { id: 24, name: "Accord", brand_id: 2, car_type_ids: [1] },
    { id: 25, name: "HR-V", brand_id: 2, car_type_ids: [2] },
    { id: 26, name: "CR-V", brand_id: 2, car_type_ids: [2] },
    { id: 27, name: "Passport", brand_id: 2, car_type_ids: [2] },
    { id: 28, name: "Pilot", brand_id: 2, car_type_ids: [2] },
    { id: 29, name: "Prologue", brand_id: 2, car_type_ids: [2] },
    { id: 30, name: "Ridgeline", brand_id: 2, car_type_ids: [3] },
    { id: 31, name: "Prelude", brand_id: 2, car_type_ids: [4] },
    { id: 32, name: "Odyssey", brand_id: 2, car_type_ids: [8] },

    // Ford
    { id: 33, name: "Bronco Sport", brand_id: 3, car_type_ids: [2] },
    { id: 34, name: "Mustang Mach-E", brand_id: 3, car_type_ids: [2] },
    { id: 35, name: "Bronco", brand_id: 3, car_type_ids: [2] },
    { id: 36, name: "Explorer", brand_id: 3, car_type_ids: [2] },
    { id: 37, name: "Expedition", brand_id: 3, car_type_ids: [2] },
    { id: 38, name: "Maverick", brand_id: 3, car_type_ids: [3] },
    { id: 39, name: "Ranger", brand_id: 3, car_type_ids: [3] },
    { id: 40, name: "F-150", brand_id: 3, car_type_ids: [3] },
    { id: 41, name: "Super Duty", brand_id: 3, car_type_ids: [3] },
    { id: 42, name: "Mustang", brand_id: 3, car_type_ids: [4, 7] },
    { id: 43, name: "Transit", brand_id: 3, car_type_ids: [8] },

    // BMW
    { id: 44, name: "2 Series Gran Coupe", brand_id: 4, car_type_ids: [1] },
    { id: 45, name: "3 Series", brand_id: 4, car_type_ids: [1] },
    { id: 46, name: "4 Series Gran Coupe", brand_id: 4, car_type_ids: [1] },
    { id: 47, name: "5 Series", brand_id: 4, car_type_ids: [1] },
    { id: 48, name: "7 Series", brand_id: 4, car_type_ids: [1] },
    { id: 49, name: "i3", brand_id: 4, car_type_ids: [1] },
    { id: 50, name: "i4", brand_id: 4, car_type_ids: [1, 5] },
    { id: 51, name: "i5", brand_id: 4, car_type_ids: [1] },
    { id: 52, name: "i7", brand_id: 4, car_type_ids: [1] },
    { id: 53, name: "X1", brand_id: 4, car_type_ids: [2] },
    { id: 54, name: "X2", brand_id: 4, car_type_ids: [2] },
    { id: 55, name: "X3", brand_id: 4, car_type_ids: [2] },
    { id: 56, name: "X5", brand_id: 4, car_type_ids: [2] },
    { id: 57, name: "X6", brand_id: 4, car_type_ids: [2] },
    { id: 58, name: "X7", brand_id: 4, car_type_ids: [2] },
    { id: 59, name: "XM", brand_id: 4, car_type_ids: [2] },
    { id: 60, name: "iX3", brand_id: 4, car_type_ids: [2] },
    { id: 61, name: "2 Series", brand_id: 4, car_type_ids: [4] },
    { id: 62, name: "4 Series", brand_id: 4, car_type_ids: [4, 7] },

    // Mercedes-Benz
    { id: 63, name: "CLA", brand_id: 5, car_type_ids: [1] },
    { id: 64, name: "C-Class", brand_id: 5, car_type_ids: [1] },
    { id: 65, name: "E-Class", brand_id: 5, car_type_ids: [1, 6] },
    { id: 66, name: "S-Class", brand_id: 5, car_type_ids: [1] },
    { id: 67, name: "EQE", brand_id: 5, car_type_ids: [1] },
    { id: 68, name: "EQS", brand_id: 5, car_type_ids: [1] },
    { id: 69, name: "AMG GT", brand_id: 5, car_type_ids: [1, 4] },
    { id: 70, name: "GLA", brand_id: 5, car_type_ids: [2] },
    { id: 71, name: "GLB", brand_id: 5, car_type_ids: [2] },
    { id: 72, name: "GLC", brand_id: 5, car_type_ids: [2] },
    { id: 73, name: "GLE", brand_id: 5, car_type_ids: [2] },
    { id: 74, name: "GLS", brand_id: 5, car_type_ids: [2] },
    { id: 75, name: "G-Class", brand_id: 5, car_type_ids: [2] },
    { id: 76, name: "EQE SUV", brand_id: 5, car_type_ids: [2] },
    { id: 77, name: "EQS SUV", brand_id: 5, car_type_ids: [2] },
    { id: 78, name: "CLE", brand_id: 5, car_type_ids: [4, 7] },
    { id: 79, name: "SL", brand_id: 5, car_type_ids: [7] },
    { id: 80, name: "Sprinter", brand_id: 5, car_type_ids: [8] },

    // Tesla
    { id: 81, name: "Model 3", brand_id: 6, car_type_ids: [1] },
    { id: 82, name: "Model Y", brand_id: 6, car_type_ids: [2] },
    { id: 83, name: "Cybertruck", brand_id: 6, car_type_ids: [3] },

    // Chevrolet
    { id: 84, name: "Trax", brand_id: 7, car_type_ids: [2] },
    { id: 85, name: "Trailblazer", brand_id: 7, car_type_ids: [2] },
    { id: 86, name: "Equinox", brand_id: 7, car_type_ids: [2] },
    { id: 87, name: "Equinox EV", brand_id: 7, car_type_ids: [2] },
    { id: 88, name: "Blazer", brand_id: 7, car_type_ids: [2] },
    { id: 89, name: "Blazer EV", brand_id: 7, car_type_ids: [2] },
    { id: 90, name: "Traverse", brand_id: 7, car_type_ids: [2] },
    { id: 91, name: "Tahoe", brand_id: 7, car_type_ids: [2] },
    { id: 92, name: "Suburban", brand_id: 7, car_type_ids: [2] },
    { id: 93, name: "Colorado", brand_id: 7, car_type_ids: [3] },
    { id: 94, name: "Silverado 1500", brand_id: 7, car_type_ids: [3] },
    { id: 95, name: "Silverado HD", brand_id: 7, car_type_ids: [3] },
    { id: 96, name: "Silverado EV", brand_id: 7, car_type_ids: [3] },
    { id: 97, name: "Corvette", brand_id: 7, car_type_ids: [4, 7] },
    { id: 98, name: "Bolt", brand_id: 7, car_type_ids: [5] },
    { id: 99, name: "Express", brand_id: 7, car_type_ids: [8] },

    // Nissan
    { id: 100, name: "Sentra", brand_id: 8, car_type_ids: [1] },
    { id: 101, name: "Altima", brand_id: 8, car_type_ids: [1] },
    { id: 102, name: "Kicks", brand_id: 8, car_type_ids: [2] },
    { id: 103, name: "Rogue", brand_id: 8, car_type_ids: [2] },
    { id: 104, name: "Murano", brand_id: 8, car_type_ids: [2] },
    { id: 105, name: "Pathfinder", brand_id: 8, car_type_ids: [2] },
    { id: 106, name: "Armada", brand_id: 8, car_type_ids: [2] },
    { id: 107, name: "Leaf", brand_id: 8, car_type_ids: [2] },
    { id: 108, name: "Frontier", brand_id: 8, car_type_ids: [3] },
    { id: 109, name: "Z", brand_id: 8, car_type_ids: [4] },

    // Hyundai
    { id: 110, name: "Elantra", brand_id: 9, car_type_ids: [1] },
    { id: 111, name: "Sonata", brand_id: 9, car_type_ids: [1] },
    { id: 112, name: "Venue", brand_id: 9, car_type_ids: [2] },
    { id: 113, name: "Kona", brand_id: 9, car_type_ids: [2] },
    { id: 114, name: "Tucson", brand_id: 9, car_type_ids: [2] },
    { id: 115, name: "Santa Fe", brand_id: 9, car_type_ids: [2] },
    { id: 116, name: "Palisade", brand_id: 9, car_type_ids: [2] },
    { id: 117, name: "IONIQ 5", brand_id: 9, car_type_ids: [2] },
    { id: 118, name: "IONIQ 9", brand_id: 9, car_type_ids: [2] },
    { id: 119, name: "Nexo", brand_id: 9, car_type_ids: [2] },
    { id: 120, name: "Santa Cruz", brand_id: 9, car_type_ids: [3] },
]
