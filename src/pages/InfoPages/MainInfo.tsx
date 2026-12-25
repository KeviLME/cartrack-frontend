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
        <div className="flex h-screen w-full flex-col outline outline-1 outline-gray-300">
            <div className="flex h-1/2 w-full items-center">

                {/* car image here */}
                <div className="flex w-1/2 items-center justify-center">
                    <img
                        src={sedanImage}
                        alt="Sedan"
                        className="h-40 w-64 object-contain"
                    />
                </div>


                {/* side section with swappign components */}
                <div className="h-full w-1/2 outline outline-1 outline-gray-300">
                    {currentComponent === 0  && (
                        <div className="flex h-full flex-col gap-4 p-4">
                            <h1 className="text-2xl font-bold">Total Complaints {RegularCarInfo?.results.totalComplaints}</h1>
                            <div className="flex h-full flex-col justify-evenly">
                                <div>
                                    <p>Crash: {Math.round(RegularCarInfo?.results.crashPercentage ?? 0)}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-blue-600"
                                            style={{ width: `${(RegularCarInfo?.results.crashPercentage) ?? 0}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <p>Fire: {Math.round(RegularCarInfo?.results.firePercentage ?? 0)}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-orange-600"
                                            style={{ width: `${RegularCarInfo?.results.firePercentage ?? 0}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <p>Injuries: {currentInjuryPercentage}%</p>
                                    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                            className="h-full bg-yellow-600"
                                            style={{ width: `${currentInjuryPercentage}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <p>Deaths: {currentDeathPercentage}%</p>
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


            <div className="h-1/2 w-full">
                <h1>{AISummery?.summary}</h1>

            </div>

        </div>
        </>
    )
}