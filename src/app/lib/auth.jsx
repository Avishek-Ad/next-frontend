
import { cookies } from "next/headers"

const ACCESS_TOKEN_NAME = "access-token"
const REFRESH_TOKEN_NAME = "refresh-token"
const TOKEN_MAX_AGE = 3600

export async function getAccessToken(){
    const cookieStore = await cookies()
    const accessToken = cookieStore.get(ACCESS_TOKEN_NAME)
    return accessToken?.value
}

export async function getRefreshToken(){
    const cookieStore = await cookies()
    const refreshToken = cookieStore.get(REFRESH_TOKEN_NAME)
    return refreshToken?.value
}

export async function setAccessToken(accessToken){
    const cookieStore = await cookies()
    return cookieStore.set({
        name: ACCESS_TOKEN_NAME,
        value: accessToken,
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV !== 'development',
        maxAge: TOKEN_MAX_AGE
    })
}

export async function setRefreshToken(refreshToken){
    const cookieStore = await cookies()
    return cookieStore.set({
        name: REFRESH_TOKEN_NAME,
        value: refreshToken,
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV !== 'development',
        maxAge: TOKEN_MAX_AGE
    })
}

export async function deleteTokens(){
    const cookieStore = await cookies()
    cookieStore.delete(REFRESH_TOKEN_NAME)
    return cookieStore.delete(ACCESS_TOKEN_NAME)
}
