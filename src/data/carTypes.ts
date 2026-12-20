// The car types shown on the first step.
// Each row is one car type: id, name, image, and the card background color.

import sedanImage from "../assets/car-types/sedan.svg"
import suvImage from "../assets/car-types/suv.svg"
import truckImage from "../assets/car-types/truck.svg"
import coupeImage from "../assets/car-types/coupe.svg"
import hatchbackImage from "../assets/car-types/hatchback.svg"
import wagonImage from "../assets/car-types/wagon.svg"
import convertibleImage from "../assets/car-types/convertible.svg"
import vanImage from "../assets/car-types/van.svg"

export const carTypes = [
    { id: 1, name: "Sedan", image: sedanImage, background_color: "#dceef8" },
    { id: 2, name: "SUV", image: suvImage, background_color: "#e0f0dc" },
    { id: 3, name: "Truck", image: truckImage, background_color: "#fbe7d3" },
    { id: 4, name: "Coupe", image: coupeImage, background_color: "#e7e1f7" },
    { id: 5, name: "Hatchback", image: hatchbackImage, background_color: "#d9f0ee" },
    { id: 6, name: "Wagon", image: wagonImage, background_color: "#f7ecd2" },
    { id: 7, name: "Convertible", image: convertibleImage, background_color: "#fbe0e6" },
    { id: 8, name: "Van", image: vanImage, background_color: "#dfe7f0" }
]
