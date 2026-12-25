
import { useNavigate } from "react-router-dom"

import Banner from "./components/banner"
import CardView from "./components/cardView"
import type { selectedCarInfo } from "./types/carInfoType"
import inspectionLabImage from "../../assets/Automated Car Inspection Lab.png"

export default function MainPage() {
  const navigate = useNavigate()
  const handleSelectedCar = (car: selectedCarInfo) => {
    navigate("/info", { state: car })
  }


  return (
    <div className="flex flex-col items-center gap-4">
        <Banner>

        </Banner>
            <h1 className="w-full px-4 text-center text-6xl font-bold sm:text-7xl mb-10">
              Free Safety Facts for You 
            </h1>

        <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl mb-10 shadow-md">
        <img className="h-auto w-full" src={inspectionLabImage} alt="Automated car inspection lab" />
          </div>

            <h1 className="w-full px-4 text-center text-6xl font-bold sm:text-7xl">
              Choose from the options below
            </h1>

        <CardView setSelectedCar={handleSelectedCar}></CardView>

    </div>
  )
}
