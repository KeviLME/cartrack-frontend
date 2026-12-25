
import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import MainInfo from "./MainInfo"
import type { selectedCarInfo } from "../main-page/types/carInfoType"
import type { AISummeryType, RegularInfoType } from "./types/apiStructs"

const currentversion = "6f33d9b9"

export default function InfoPage() {
  const location = useLocation()
  const selectedCar = location.state as selectedCarInfo | null

  const [AISummery, SetAISummery] = useState<AISummeryType | null>(null)
  const [RegularCarInfo, setRegularCarInfo] = useState<RegularInfoType | null>(null)

  const [isAILoading, setIsAILoading] = useState(true);
  const [isRegularLoading, setIsRegularLoading] = useState(true)

  const [error, setError] = useState<string | null>(null)

  const getAISum = async (selectedCar:selectedCarInfo, version: String) =>{
    try{
      const { brand, model, year } = selectedCar
    const url =
      `https://${version}-cartrack-backend.kevinlookup.workers.dev/get_car_ai_summary?` +
      `car_brand=${encodeURIComponent(brand)}&` +
      `car_model=${encodeURIComponent(model)}&` +
      `car_year=${encodeURIComponent(year)}`
      const response = await fetch(url)
      const data: AISummeryType = await response.json();
      SetAISummery(data);
    } catch(err){
      console.log(`AT error: ${err}`)
    } finally{
      setIsAILoading(true)
    }
  }


  const getRegularCarInfo = async (selectedCar:selectedCarInfo, version: String) =>{
    try{
      const { brand, model, year } = selectedCar
    const url =
      `https://${version}-cartrack-backend.kevinlookup.workers.dev/get_car_info?` +
      `car_brand=${encodeURIComponent(brand)}&` +
      `car_model=${encodeURIComponent(model)}&` +
      `car_year=${encodeURIComponent(year)}`
      const response = await fetch(url)
      const data: RegularInfoType = await response.json();
      setRegularCarInfo(data);
    } catch(err){
      console.log(`Regualr Err: ${err}`)
    } finally{
      setIsRegularLoading(true)
    }
  }

  useEffect(() => {
    if (!selectedCar) return

    getAISum(selectedCar, currentversion);
    getRegularCarInfo(selectedCar, currentversion);
    
  }, [selectedCar])


  return (
    <main className="flex flex-col items-center gap-4 p-6">

      {!selectedCar && (
        <h1>bruh it not here chill</h1>
      )}

      {selectedCar && (
        <MainInfo selectedCar={selectedCar} RegularCarInfo={RegularCarInfo} AISummery={AISummery}></MainInfo>
      )}
    </main>
  )
}