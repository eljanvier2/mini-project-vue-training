export function useApi() { 
    const baseUrl = 'https://api.escuelajs.co/api/v1/'

    async function apiCall(url: string, options: RequestInit) {
        try {
            const response = await fetch(baseUrl + url, options)
            return response.json()
        } catch (error) {
            console.error(error)
            throw error
        }
    }

    async function getApi(url: string) {
        const response = await fetch(baseUrl + url)
        return response.json()
    }

    async function postApi(url: string, body: any) {
        const response = await fetch(baseUrl + url, {
            method: "POST",
            body: JSON.stringify(body),
            headers: { "Content-Type": "application/json" }
        })
        return response.json()
    }

    return {
        apiCall,
        getApi,
        postApi
    }
}