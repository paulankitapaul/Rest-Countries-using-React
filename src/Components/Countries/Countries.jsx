import { useEffect, useState } from "react";
import Country from "../Country/Country";
import './country.css'


const Countries = () => {
    const [countries, setCountries] = useState([])
    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    useEffect(() => {
        fetch('https://openapi.programming-hero.com/api/all')
            .then(res => res.json())
            .then(data => setCountries(data))
    }

        , [])
    const handleVisitedCountry = (country) => {
        console.log(country);
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries)
    }
    const handleVisitedFlags = (flag) => {
        const newVisitedFlags = [...visitedFlags, flag]
        setVisitedFlags(newVisitedFlags);
    }
    return (
        <div>
            <h3>Hi,From Countries Component</h3>
            <h1>Countries Length: {countries.length}</h1>
            <div>
                <h3>Mark as Visited:{visitedCountries.length}</h3>
                <ul className="visited-container">

                    {
                        visitedCountries.map(country =>
                            <li key={country.cca3}>
                                <p>{country.name.common}</p>

                            </li>
                        )
                    }
                </ul>
                <ul>
                    {
                        visitedFlags.map((flag) => <li><img src={flag}/></li>)
                    }
                </ul>
                <hr className="section-divider" />
            </div>
            <div className="country-container">
                {
                    countries.map(country => <Country country={country} key={country.cca3} handleVisitedCountry={handleVisitedCountry} handleVisitedFlags={handleVisitedFlags}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;