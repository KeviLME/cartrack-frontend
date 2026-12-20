import Card from "./card"
import { useState } from "react"
import sedanImage from "../../../assets/car-types/sedan.svg"
import suvImage from "../../../assets/car-types/suv.svg"
import truckImage from "../../../assets/car-types/truck.svg"
import coupeImage from "../../../assets/car-types/coupe.svg"
import hatchbackImage from "../../../assets/car-types/hatchback.svg"
import wagonImage from "../../../assets/car-types/wagon.svg"
import convertibleImage from "../../../assets/car-types/convertible.svg"
import vanImage from "../../../assets/car-types/van.svg"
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
        { id: 1, name: "Sedan", image: sedanImage, background_color: "#dceef8" },
        { id: 2, name: "SUV", image: suvImage, background_color: "#e0f0dc" },
        { id: 3, name: "Truck", image: truckImage, background_color: "#fbe7d3" },
        { id: 4, name: "Coupe", image: coupeImage, background_color: "#e7e1f7" },
        { id: 5, name: "Hatchback", image: hatchbackImage, background_color: "#d9f0ee" },
        { id: 6, name: "Wagon", image: wagonImage, background_color: "#f7ecd2" },
        { id: 7, name: "Convertible", image: convertibleImage, background_color: "#fbe0e6" },
        { id: 8, name: "Van", image: vanImage, background_color: "#dfe7f0" }
    ]
    return (
        <>
        <div className="w-1/2 px-4">
            <div className="relative flex">
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-200" />
                <button
                    type="button"
                    onClick={() => setCurrentPage(0)}
                    className={`relative flex-1 bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 0 ? "text-[#0b6bcb] border-transparent" : "text-[#17365d] border-[#3f8446]"}`}
                >
                    Type
                </button>
                <button
                    type="button"
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage < 1}
                    className={`relative flex-1 bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 1 ? "text-[#0b6bcb] border-transparent" : currentPage > 1 ? "text-[#17365d] border-[#3f8446]" : "text-gray-400 border-transparent"}`}
                >
                    Brand
                </button>
                <button
                    type="button"
                    onClick={() => setCurrentPage(2)}
                    disabled={currentPage < 2}
                    className={`relative flex-1 bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 2 ? "text-[#0b6bcb] border-transparent" : currentPage > 2 ? "text-[#17365d] border-[#3f8446]" : "text-gray-400 border-transparent"}`}
                >
                    Model
                </button>
                <div
                    className="absolute bottom-0 left-0 h-1 w-1/3 rounded bg-[#0b6bcb] transition-transform duration-300"
                    style={{ transform: `translateX(${Math.min(currentPage, 2) * 100}%)` }}
                />
            </div>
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