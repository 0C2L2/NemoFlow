import Cookies from 'js-cookie'

export const AuthService = {
    setToken: (token: string) => {
        Cookies.set('token', token, { expires: 1 }) // Expires in 1 day
    },

    getToken: () => {
        return Cookies.get('token')
    },

    setUser: (user: any) => {
        Cookies.set('user', JSON.stringify(user), { expires: 1 })
    },

    getUser: () => {
        const user = Cookies.get('user')
        return user ? JSON.parse(user) : null
    },

    logout: () => {
        Cookies.remove('token', { path: '/' })
        Cookies.remove('user', { path: '/' })
        window.location.href = '/login'
    },

    isAuthenticated: () => {
        return !!Cookies.get('token')
    },
}
