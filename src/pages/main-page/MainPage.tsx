import Banner from "./components/banner"
import Search from "./components/search"

export default function MainPage() {
  return (
    <div className="flex flex-col items-center">
      <Banner></Banner>

      <div>
        <Search></Search>
      </div>
    </div>
  )
}
