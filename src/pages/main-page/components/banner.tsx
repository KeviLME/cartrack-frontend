import cartrackLogo from '../../../assets/cartrack-logo.svg'

export default function Banner(){
    return (
        <>
        <div className="w-full border-b border-gray-200 shadow-sm px-4 py-3">
            <div className="flex items-center justify-start">
                <img src={cartrackLogo} alt="CarTrack" className="h-10 w-auto" />
            </div>
        </div>
        </>
    )
}
