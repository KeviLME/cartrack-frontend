


export default function Search({ userSearchInput, setUserSearchInput }: { userSearchInput: string, setUserSearchInput: (value: string) => void }) {
    return (
        <>
        <div className="w-full px-4">
            <input 
                className="w-full rounded-full outline outline-1 outline-gray-300" 
                type="text" 
                placeholder="Search..." 
                value={userSearchInput}
                onChange={(e) => setUserSearchInput(e.target.value)}
            />
        </div>
        </>
    )
}