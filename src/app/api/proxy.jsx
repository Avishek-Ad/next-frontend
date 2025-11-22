import { getAccessToken } from "../lib/auth";

export default class ApiProxy{

    static async getHeaders(requiredAuth){
        const accessToken = await getAccessToken();
          const headers = {
            "Content-Type": "application/json",
            Accept: "application/json",
          };
          if (accessToken && requiredAuth) {
            headers["Authorization"] = `Bearer ${accessToken}`;
          }
          return headers
    }

    static async handleFetch(endpoint, requestOptions){
        let data = {}
        let status = 500
        try {
            const response = await fetch(endpoint, requestOptions);
            data = await response.json()
            status = response.status
        } catch (error) {
            data = {message:"Cannot reach the server", error:error}
            status = 500
        }
        return {data, status}
    }

    static async put(endpoint, object, requireAuth) {
        const jsonData = JSON.stringify(object)
        const headers = await ApiProxy.getHeaders(requireAuth)
        const requestOptions = {
            method: "PUT",
            headers: headers,
            body: jsonData
        }
        return await ApiProxy.handleFetch(endpoint, requestOptions)
    }

    static async delete(endpoint, requireAuth) {
        const headers = await ApiProxy.getHeaders(requireAuth)
        const requestOptions = {
            method: "DELETE",
            headers: headers,
        }
        return await ApiProxy.handleFetch(endpoint, requestOptions)
    }

    static async post(endpoint, object, requiredAuth){
          const jsonData = JSON.stringify(object);
          const headers = await ApiProxy.getHeaders(requiredAuth)
          const requestOptions = {
            method: "POST",
            headers: headers,
            body: jsonData,
          };
          return await ApiProxy.handleFetch(endpoint, requestOptions);
    }

    static async get(endpoint, requiredAuth){
          const headers = await ApiProxy.getHeaders(requiredAuth)
          const requestOptions = {
            method: "GET",
            headers: headers,
          };
          return await ApiProxy.handleFetch(endpoint, requestOptions);
    }
}