
import { useEffect, useState } from "react"

import Banner from "./components/banner"
import CardView from "./components/cardView"
import Search from "./components/search"
import type { selectedCarInfo } from "./types/carInfoType"
import MainInfo from "./components/mainInfo"
import inspectionLabImage from "../../assets/Automated Car Inspection Lab.png"

export default function MainPage() {
  const [selectedCar, setSelectedCar] = useState<selectedCarInfo | null>(null)
  const [currentCarInfoFromApi, setCurrentCarInfoFromApi] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [userSearchInput, setUserSearchInput] = useState('')


useEffect(() => {
  if (selectedCar === null) {
    return
  }

  const fetchCarDataFromApi = async () => {
    setIsLoading(true)

    try {
      const { brand, model, year } = selectedCar
      const url =
        "https://api.nhtsa.gov/complaints/complaintsByVehicle?" +
        `make=${encodeURIComponent(brand)}&` +
        `model=${encodeURIComponent(model)}&` +
        `modelYear=${encodeURIComponent(year)}`

      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }

      const data = await response.json()
      setCurrentCarInfoFromApi(data)
      console.log(data)
    } catch (error) {
      console.error("Error fetching complaints:", error)
    } finally {
      setIsLoading(false)
    }
  }

  fetchCarDataFromApi()
}, [selectedCar])
  

  return (
    <div className="flex flex-col items-center gap-4">
        {!isLoading && !selectedCar && (
            <h1 className="w-full px-4 text-center text-6xl font-bold sm:text-7xl mb-10">
              Free Safety Facts for You 
            </h1>
        )}

      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl mb-10 shadow-md">
        <img className="h-auto w-full" src={inspectionLabImage} alt="Automated car inspection lab" />
      </div>

        {!isLoading && !selectedCar && (
            <h1 className="w-full px-4 text-center text-6xl font-bold sm:text-7xl">
              Choose from the options below
            </h1>
        )}

        {!isLoading && !selectedCar && (
          <CardView setSelectedCar={setSelectedCar}></CardView>
        )}

        {!isLoading && selectedCar && currentCarInfoFromApi && (
          <MainInfo selectedCar={selectedCar} />
        )}

        {isLoading && (
          <div className="fixed inset-0 flex items-center justify-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
            <h1 className="text-2xl font-bold">
              Loading...
            </h1>
          </div>
        )}

    </div>
  )
}
