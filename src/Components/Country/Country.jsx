
import { useState } from 'react';
import './country.css'
const Country = ({ country,handleVisitedCountry,handleVisitedFlags }) => {
    console.log(country);
    const { name, flags, population, area, cca3 } = country
    const [visited, setVisited] = useState(false)
    const handleVisited = () => {
        setVisited(!visited)
    }
    console.log(handleVisitedCountry);
    console.log(handleVisitedFlags);
    return (
        <div className={`country ${visited ? 'visited' : 'non-visited'}`}>
            <h3 style={{color:visited?'purple':'tomato'}}>Name:{name.common}</h3>
            <img src={flags.flags.png} alt="" />
            <p>Population: {population.population}</p>
            <p>Area: {area.area}</p>
            <p>Code:{cca3.cca3}</p>
            <button onClick={()=>handleVisitedCountry(country)}>Mark As visited</button>
            <button onClick={()=>{handleVisitedFlags(flags.flags.png)}}>Mark-as-flag</button>
            <button onClick={handleVisited}>{visited ? 'visited' : 'Not-visited'}</button>
            {
                visited ? 'I visit this country' : 'I will visit this country'
            }
        </div>
    );
};

export default Country;