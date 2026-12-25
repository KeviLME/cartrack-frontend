import Card from "./card"
import { Fragment, useState } from "react"
import { brands as brandsData } from "../../../data/brands"
import { carTypes as carTypesData } from "../../../data/carTypes"
import { models as modelsData } from "../../../data/models"


type selectedCarInfo = {
    brand: string;
    model: string;
    year: string;
}


export default function CardView({setSelectedCar}: { setSelectedCar: (carInfo: selectedCarInfo) => void }){

    const [selectedCarType, setSelectedCarType] = useState<number | null>(null)
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null)
    const [selectedModel, setSelectedModel] = useState<number | null>(null)
    const [selectedYear, setSelectedYear] = useState<number | null>(null)
    const [currentPage, setCurrentPage] = useState(0)

    const brands = brandsData
    const carTypes = carTypesData
    const models = modelsData


    const setSelectedCarinfoforMainPage = (year: number) =>{
        let selectedCarInfo: selectedCarInfo
        let brand = brands.find((brand) => brand.id === selectedBrand)
        let model = models.find((model) => model.id === selectedModel)
        if (brand && model) {
            selectedCarInfo = {
                brand: brand.name,
                model: model.name,
                year: year.toString()
            }
            setSelectedCar(selectedCarInfo)
        } else {
            console.log("selectedBrand:", selectedBrand)
            console.log("selectedModel:", selectedModel)
            console.log("selectedYear:", year)
            console.error("Error: Missing brand, model, or year information." )
        }

        return;
    }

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

    // The selected model, so the year step can use its year ranges.
    let selectedModelData = null
    for (const model of models) {
        if (model.id === selectedModel) {
            selectedModelData = model
        }
    }

    // Every year the selected model was sold, newest first.
    const modelYears = []
    if (selectedModelData) {
        for (let rangeIndex = selectedModelData.year_ranges.length - 1; rangeIndex >= 0; rangeIndex--) {
            const range = selectedModelData.year_ranges[rangeIndex]
            for (let year = range[1]; year >= range[0]; year--) {
                modelYears.push(year)
            }
        }
    }

    // Group the years by decade. Each decade gets its own card color.
    const decades = [
        { name: "2020s", firstYear: 2020, lastYear: 2029, background_color: "#dceef8" },
        { name: "2010s", firstYear: 2010, lastYear: 2019, background_color: "#e0f0dc" },
        { name: "2000s", firstYear: 2000, lastYear: 2009, background_color: "#fbe7d3" },
        { name: "1990s", firstYear: 1990, lastYear: 1999, background_color: "#e7e1f7" }
    ]

    const decadeGroups = []
    for (const decade of decades) {
        const yearsInDecade = []
        for (const year of modelYears) {
            if (year >= decade.firstYear && year <= decade.lastYear) {
                yearsInDecade.push(year)
            }
        }
        if (yearsInDecade.length > 0) {
            decadeGroups.push({
                name: decade.name,
                background_color: decade.background_color,
                years: yearsInDecade
            })
        }
    }

    return (
        <>
        <div className="mx-auto w-full max-w-3xl px-4 lg:max-w-5xl">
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
        <div className="hide-scrollbar mx-auto grid h-[calc(100vh-12rem)] w-full max-w-3xl content-start grid-cols-2 place-items-center gap-3 overflow-y-auto px-4 sm:grid-cols-3 lg:max-w-5xl lg:grid-cols-4">
  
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
                    <Card key={model.id} brand={{ id: model.id, name: model.name, image: selectedType?.image ?? "", background_color: selectedType?.background_color }} setCurrentPage={setCurrentPage} currentPage={currentPage} onSelect={setSelectedModel} />
                ))
            )}

            {currentPage === 3 && (
                decadeGroups.map((decadeGroup) => (
                    <Fragment key={decadeGroup.name}>
                        <h2 className="col-span-full text-lg font-bold text-[#17365d]">
                            {decadeGroup.name}
                        </h2>
                        {decadeGroup.years.map((year) => (
                            <button
                                key={year}
                                type="button"
                                aria-pressed={selectedYear === year}
                                onClick={() => {
                                    setSelectedYear(year)
                                    setSelectedCarinfoforMainPage(year)
                                }}
                                className="aspect-[4/3] w-full cursor-pointer rounded-lg p-4 text-lg font-bold text-[#17365d] shadow-md transition-transform hover:-translate-y-1"
                                style={{ backgroundColor: decadeGroup.background_color }}
                            >
                                {year}
                            </button>
                        ))}
                    </Fragment>
                ))
            )}
        </div>
        </>
    )
}