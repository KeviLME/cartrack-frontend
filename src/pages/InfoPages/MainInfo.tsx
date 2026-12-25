import type { selectedCarInfo } from "../main-page/types/carInfoType"
import type {RegularInfoType,AISummeryType } from "./types/apiStructs"
import sedanImage from "../../assets/car-types/sedan.svg"
import { useState } from "react"


export default function MainInfo({ selectedCar, RegularCarInfo, AISummery }: { selectedCar: selectedCarInfo | null, RegularCarInfo: RegularInfoType | null, AISummery: AISummeryType | null}) {

    const [currentComponent, setCurrentComponent] = useState(0);

    const totalComplaints = RegularCarInfo?.results.totalComplaints ?? 0
    const currentDeathPercentage = totalComplaints > 0
        ? Math.round(((RegularCarInfo?.results.totalDeaths ?? 0) / totalComplaints) * 100)
        : 0
    const currentInjuryPercentage = totalComplaints > 0
        ? Math.round(((RegularCarInfo?.results.totalInjuries ?? 0) / totalComplaints) * 100)
        : 0


    return (
        <>
        <div className="flex h-screen w-full flex-col bg-[#eef3f8] p-6">
            <div className="flex h-1/2 w-full items-center gap-4">

                {/* car image here */}
                <div className="flex h-full w-1/2 items-center justify-center rounded-lg bg-white shadow-lg">
                    <img
                        src={sedanImage}
                        alt="Sedan"
                        className="h-40 w-64 object-contain"
                    />
                </div>


                {/* side section with swappign components */}
                <div className="h-full w-1/2 rounded-lg bg-white shadow-lg p-4">
                    <div className="mb-2 flex items-center gap-2">
                        <button className="rounded-full bg-blue-100 px-2 py-1 text-base font-bold text-blue-700 transition hover:bg-blue-200">Top Issues</button>
                        <button className="rounded-full bg-blue-100 px-2 py-1 text-base font-bold text-blue-700 transition hover:bg-blue-200">Top Issues</button>
                        <button className="rounded-full bg-blue-100 px-2 py-1 text-base font-bold text-blue-700 transition hover:bg-blue-200">Top Issues</button>

                    </div>
                    
                    {currentComponent === 0  && (
                        <div className="flex h-full flex-col">
                            <div> 
                                <h1 className="text-2xl font-bold">What owners report</h1>
                                <p className="text-gray-600">{selectedCar?.year} {selectedCar?.brand} {selectedCar?.model} - {RegularCarInfo?.results.totalComplaints} complaints</p>
                            </div>

                            <div className="flex h-full flex-col gap-3 mt-4">
                                <div>
                                    <p className="font-bold">Crash: {Math.round(RegularCarInfo?.results.crashPercentage ?? 0)}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-blue-600"
                                            style={{ width: `${(RegularCarInfo?.results.crashPercentage) ?? 0}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <p className="font-bold">Fire: {Math.round(RegularCarInfo?.results.firePercentage ?? 0)}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-orange-600"
                                            style={{ width: `${RegularCarInfo?.results.firePercentage ?? 0}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <p className="font-bold">Injuries: {currentInjuryPercentage}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-yellow-600"
                                            style={{ width: `${currentInjuryPercentage}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <p className="font-bold">Deaths: {currentDeathPercentage}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-red-600"
                                            style={{ width: `${currentDeathPercentage}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

            </div>


            <div className="h-1/2 w-full mt-10 rounded-lg bg-white shadow-lg">
                <h1>{AISummery?.summary}</h1>

            </div>

        </div>
        </>
    )
}