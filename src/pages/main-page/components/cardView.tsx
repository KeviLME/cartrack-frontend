import Card from "./card"
import { useState } from "react"
import sedanImage from "../../../assets/car-types/sedan.svg"
import suvImage from "../../../assets/car-types/suv.svg"
import truckImage from "../../../assets/car-types/truck.svg"
import toyotaImage from "../../../assets/brands/toyota.svg"
import hondaImage from "../../../assets/brands/honda.svg"
import fordImage from "../../../assets/brands/ford.svg"
import bmwImage from "../../../assets/brands/bmw.svg"
import mercedesBenzImage from "../../../assets/brands/mercedes-benz.svg"
import teslaImage from "../../../assets/brands/tesla.svg"
import chevroletImage from "../../../assets/brands/chevrolet.svg"
import nissanImage from "../../../assets/brands/nissan.svg"
import hyundaiImage from "../../../assets/brands/hyundai.svg"


export default function CardView(){

    const [selectedCarType, setSelectedCarType] = useState<number | null>(null)
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null)
    const [currentPage, setCurrentPage] = useState(0)



    const brands = [
        { id: 1, name: "Toyota", image: toyotaImage },
        { id: 2, name: "Honda", image: hondaImage },
        { id: 3, name: "Ford", image: fordImage },
        { id: 4, name: "BMW", image: bmwImage },
        { id: 5, name: "Mercedes-Benz", image: mercedesBenzImage },
        { id: 6, name: "Tesla", image: teslaImage },
        { id: 7, name: "Chevrolet", image: chevroletImage },
        { id: 8, name: "Nissan", image: nissanImage },
        { id: 9, name: "Hyundai", image: hyundaiImage }
    ]


    const carTypes = [
        { id: 1, name: "Sedan", image: sedanImage },
        { id: 2, name: "SUV", image: suvImage },
        { id: 3, name: "Truck", image: truckImage }
    ]
    return (
        <>
        {/* somthign here so the user can see adn mayeb go back think in a bit */}
        <div> 
                
        </div>
        <div className="w-1/2 rounded-lg p-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
  

            {currentPage === 0 && (
                carTypes.map((carType) => (
                    <Card key={carType.id} brand={carType} setCurrentPage={setCurrentPage} currentPage={currentPage} />
                ))
            )}

            {currentPage === 1 && (
                brands.map((brand) => (
                    <Card key={brand.id} brand={brand} setCurrentPage={setCurrentPage} currentPage={currentPage} />
                ))
            )}
        </div>
        </>
    )
}