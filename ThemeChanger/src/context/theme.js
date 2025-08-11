import { useContext , createContext } from "react";



export const themeContext = createContext({
    themeMode : "Light",
    lightMode :()=>{},
    darkMode : () =>{}

})

export const ThemeProvider = themeContext.Provider

export default function useTheme(){
    return useContext(themeContext)
}