
import { useState } from "react"

import Banner from "./components/banner"
import CardView from "./components/cardView"
import Search from "./components/search"

export default function MainPage() {

  const [userSearchInput, setUserSearchInput] = useState('')

  return (
    <div className="flex flex-col items-center gap-4">
      <Banner></Banner>

      {/* <div className="w-full ">
        <Search userSearchInput={userSearchInput} setUserSearchInput={setUserSearchInput} />
      </div> */}

        <h1 className="text-2xl font-bold">
          Or Choose from below options
        </h1>

        <CardView></CardView>
    </div>
  )
}
