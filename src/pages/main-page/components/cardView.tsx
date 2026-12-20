import Card from "./card"
import { useState } from "react"


export default function CardView(){

    const [selectedCarType, setSelectedCarType] = useState<number | null>(null)
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null)



    const brands = [
        { id: 1, name: "Toyota" },
        { id: 2, name: "Honda" },
        { id: 3, name: "Ford" },
        { id: 4, name: "BMW" },
        { id: 5, name: "Mercedes-Benz" },
        { id: 6, name: "Tesla" },
        { id: 7, name: "Chevrolet" },
        { id: 8, name: "Nissan" },
        { id: 9, name: "Hyundai" }
    ]


    const carTypes = [
        { id: 1, name: "Sedan" },
        { id: 2, name: "SUV" },
        { id: 3, name: "Truck" }
    ]
    return (
        <>
        <div className="w-1/2 rounded-lg p-4 grid grid-cols-3 gap-4 xl:grid-cols-4">
            {carTypes.map((carType) => (
                <Card key={carType.id} brand={carType} />
            ))}
        </div>
        </>
    )
}