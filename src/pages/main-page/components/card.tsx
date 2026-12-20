

type carInfo = {
    id: number;
    name: string;
    image: string;
    background_color?: string;
}


export default function Card({ brand, setCurrentPage, currentPage, onSelect }: { brand: carInfo; setCurrentPage: (page: number) => void; currentPage: number; onSelect?: (id: number) => void }){

    const handleClick = () => {
        if (onSelect) {
            onSelect(brand.id)
        }
        setCurrentPage(currentPage + 1)
    }

    return (
        <>
        <div className="h-48 w-32 cursor-pointer rounded-lg p-4 shadow-md transition-transform hover:-translate-y-1" style={{ backgroundColor: brand.background_color ?? '#ffffff' }} onClick={handleClick} >
            <div>
                <img src={brand.image} alt={brand.name} className="h-24 w-full object-contain" />
            </div>

            <div className="flex justify-center">
                <h1 className="text-lg font-bold">{brand.name}</h1>
            </div>
        </div>
        </>
    )
}
