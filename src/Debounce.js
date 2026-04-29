import {useState, useEffect} from 'react'

function useDebounced(value, delay){
               const [debounced, setDebounced] = useState(value);

               useEffect(() => {
                              const timerId = setTimeout(() => {
                                             setDebounced(value);
                              }, delay)
                              return () => clearTimeout(timerId)
               }, [value , delay])

               return debounced;
}

export default useDebounced;