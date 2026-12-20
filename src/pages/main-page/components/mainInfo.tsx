import type { selectedCarInfo } from "../types/carInfoType"


export default function MainInfo({ selectedCar }: { selectedCar: selectedCarInfo | null }) {
    return (
        <>
        <div className="outline outline-1 outline-gray-300">
            <div>
                <div>

                </div>

                <div>
                    <h1> Car Complaint categories </h1>
                    <div>
                        <p>sd</p>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                            <div
                            className="h-full bg-blue-600"
                            style={{ width: `${10}%` }}
                            />
                        </div>
                    </div>
                </div>

            </div>


            <div>


            </div>

        </div>
        </>
    )
}