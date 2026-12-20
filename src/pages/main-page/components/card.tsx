

type carInfo = {
    id: number;
    name:string;
    image: string;
}


export default function Card({ brand }: { brand: carInfo }){
    return (
        <>
        <div className="h-48 w-32 rounded-lg border border-gray-300 p-4 transition-transform hover:-translate-y-1">
            <div>

            </div>

            <div>
                <h1 className="text-lg font-bold">{brand.name}</h1>
            </div>
        </div>
        </>
    )
}