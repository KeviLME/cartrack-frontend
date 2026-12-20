import Card from "./card"
import { useState } from "react"
import { brands as brandsData } from "../../../data/brands"
import { carTypes as carTypesData } from "../../../data/carTypes"
import { models as modelsData } from "../../../data/models"

export default function CardView(){

    const [selectedCarType, setSelectedCarType] = useState<number | null>(null)
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null)
    const [selectedModel, setSelectedModel] = useState<number | null>(null)
    const [currentPage, setCurrentPage] = useState(0)

    const brands = brandsData
    const carTypes = carTypesData
    const models = modelsData

    // Models that match the selected brand and car type.
    const filteredModels = []
    for (const model of models) {
        if (model.brand_id === selectedBrand && selectedCarType !== null && model.car_type_ids.includes(selectedCarType)) {
            filteredModels.push(model)
        }
    }

    // The selected car type, so model cards can use its image and color.
    let selectedType = null
    for (const carType of carTypes) {
        if (carType.id === selectedCarType) {
            selectedType = carType
        }
    }

    return (
        <>
        <div className="w-1/2 px-4">
            <div className="relative flex">
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-200" />
                <button
                    type="button"
                    onClick={() => setCurrentPage(0)}
                    className={`relative flex-1 cursor-pointer bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 0 ? "text-[#0b6bcb] border-transparent" : "text-[#17365d] border-[#3f8446]"}`}
                >
                    Brand
                </button>
                <button
                    type="button"
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage < 1}
                    className={`relative flex-1 cursor-pointer disabled:cursor-default bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 1 ? "text-[#0b6bcb] border-transparent" : currentPage > 1 ? "text-[#17365d] border-[#3f8446]" : "text-gray-400 border-transparent"}`}
                >
                    Type
                </button>
                <button
                    type="button"
                    onClick={() => setCurrentPage(2)}
                    disabled={currentPage < 2}
                    className={`relative flex-1 cursor-pointer disabled:cursor-default bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 2 ? "text-[#0b6bcb] border-transparent" : currentPage > 2 ? "text-[#17365d] border-[#3f8446]" : "text-gray-400 border-transparent"}`}
                >
                    Model
                </button>
                <button
                    type="button"
                    onClick={() => setCurrentPage(3)}
                    disabled={currentPage < 3}
                    className={`relative flex-1 cursor-pointer disabled:cursor-default bg-transparent hover:bg-transparent py-2 text-center border-b-4 ${currentPage === 3 ? "text-[#0b6bcb] border-transparent" : currentPage > 3 ? "text-[#17365d] border-[#3f8446]" : "text-gray-400 border-transparent"}`}
                >
                    Year
                </button>
                <div
                    className="absolute bottom-0 left-0 h-1 w-1/4 rounded bg-[#0b6bcb] transition-transform duration-300"
                    style={{ transform: `translateX(${Math.min(currentPage, 3) * 100}%)` }}
                />
            </div>
        </div>
        <div className="w-1/2 rounded-lg p-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
  
            {currentPage === 0 && (
                brands.map((brand) => (
                    <Card key={brand.id} brand={brand} setCurrentPage={setCurrentPage} currentPage={currentPage} onSelect={setSelectedBrand} />
                ))
            )}

            {currentPage === 1 && (
                carTypes.map((carType) => (
                    <Card key={carType.id} brand={carType} setCurrentPage={setCurrentPage} currentPage={currentPage} onSelect={setSelectedCarType} />
                ))
            )}



            {currentPage === 2 && (
                filteredModels.map((model) => (
                    <Card key={model.id} brand={{ id: model.id, name: model.name, image: selectedType?.image ?? "", background_color: selectedType?.background_color }} setCurrentPage={setCurrentPage} currentPage={currentPage} />
                ))
            )}
        </div>
        </>
    )
}