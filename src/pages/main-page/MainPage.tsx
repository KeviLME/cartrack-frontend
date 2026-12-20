
import { useEffect, useState } from "react"

import Banner from "./components/banner"
import CardView from "./components/cardView"
import Search from "./components/search"


type selectedCarInfo = {
    brand: string;
    model: string;
    year: string;
}


export default function MainPage() {
  const [selectedCar, setSelectedCar] = useState<selectedCarInfo | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [userSearchInput, setUserSearchInput] = useState('')


  useEffect(() => {
    try {
      setIsLoading(true)
      console.log("Selected Car Info:", selectedCar)
    }
    catch (error) {
      console.error("Error logging selected car info:", error)
    }finally {
      setIsLoading(false)
    }
  },[selectedCar])
  

  return (
    <div className="flex flex-col items-center gap-4">
      <Banner></Banner>

      {/* <div className="w-full ">
        <Search userSearchInput={userSearchInput} setUserSearchInput={setUserSearchInput} />
      </div> */}

        {!isLoading && !selectedCar && (
            <h1 className="text-2xl font-bold">
              Choose from below options
            </h1>
        )}

        {!isLoading && !selectedCar && (
          <CardView setSelectedCar={setSelectedCar}></CardView>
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
