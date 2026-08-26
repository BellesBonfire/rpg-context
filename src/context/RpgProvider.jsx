import {createContext, useState} from 'react';
 
//add antonions API here

     const baseUrl = https://flvossdasqaixdzuphke.supabase.com
     const token = process.env.REACT_APP_SUPABASE_KEY
export const rpgContext = createContext();

export default function RpgProvider(props){

        const [player, setPlayer] = useState({})

        

        return(<rpgContext.Provider value={{player, setPlayer}}>
            {props.children}
        </rpgContext.Provider>)
}

export function useRpgContext(){
    const context = useContext(rpgContext)
    if(!context){
        throw new Error('useRpgContext must be used within a RpgProvider')
    }
    return context;
}