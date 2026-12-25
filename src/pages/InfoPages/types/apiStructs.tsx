


export type AISummeryType = {
    summary: string
}


export type RegularInfoType = {
    results: {
        totalComplaints: number
        crashPercentage: number
        firePercentage: number
        totalInjuries: number
        totalDeaths: number
        componentCounts: Record<string, number>
    }
}   

