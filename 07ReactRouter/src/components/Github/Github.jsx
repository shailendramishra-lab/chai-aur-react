import React, { use } from 'react'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

function GitHub() {
  const data = useLoaderData();
  /*  const [data, setdata] = React.useState(null);
    useEffect(() => {
        fetch('https://api.github.com/users/shailendramishra-lab')
            .then(response => response.json())
            .then(data => 
                // console.log(data)
                setdata(data))
            .catch(error => {
                console.error('Error fetching data:', error)
            })              
},[])*/
    
    return(
        <div className='bg-green-500 text-center m-4 text-white text-2xl p-4'>
        GitHub followers:{data?.followers}
        </div>
    )
}

export default GitHub

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/shailendramishra-lab');
    const data = await response.json();
    return data;
};