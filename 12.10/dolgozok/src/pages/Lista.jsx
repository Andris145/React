import {useState, useEffect } from "react"

import "./Lista.css"

export default function Lista({adatok}) {
    const BASE_URL="http://localhost:3000/dolgozok";
    const [dolgozok, setDolgozok] = useState([])
    
        useEffect(() => {
    
            try {
    
                const fetchDolgozok = async () => {
                    const response = await fetch(BASE_URL).then((response)=>response.json()).catch((error)=>console.log(error));
                    setDolgozok(response)
                }
                fetchDolgozok();
            } 
            catch (error) {
                console.log(error)
            }

        }, []);
    return(
        <div className="container-my4">
            <h1>Dolgozók listája</h1>
             <div className="table-responsive">
                <table className="table table-hover table-striped mb-0" id="employeeTable">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Név</th>
                            <th>Email</th>
                            <th>Telefon</th>
                            <th>Postai cím</th>
                            <th>Beosztás</th>
                            <th>Részleg</th>
                            <th className="text-end">Fizetés (Ft)</th>
                            <th className="text-center">Aktív</th>
                            <th className="text-center">Módosítás</th>
                            <th className="text-center">Törlés</th>
                        </tr>
                    </thead>
                    <tbody id="tableBody">
                        {dolgozok.map((dolgozo,index)=>(
                            <tr key={dolgozo.id}>
                                <td>{index + 1}</td>
                                <td>{dolgozo.nev}</td>
                                <td>{dolgozo.email}</td>
                                <td>{dolgozo.telefon}</td>
                                <td>{dolgozo.postai_cim}</td>
                                <td>{dolgozo.beosztas}</td>
                                <td>{dolgozo.reszleg}</td>
                                <td className="text-end">{dolgozo.fizetes.toLocaleString()} Ft</td>
                                <td className="text-center">
                                    <span className={`badge ${dolgozo.aktiv ? 'bg-success' : 'bg-danger'}`}>
                                        {dolgozo.aktiv ? 'Igen' : 'Nem'}
                                    </span>
                                </td>
                                 <td className="text-center">
                                    <button className="btn btn-sm btn-outline-primary">
                                        <i class="bi bi-pencil-square"></i>
                                    </button>
                                </td>
                                <td className="text-center">
                                    <button className="btn btn-sm btn-outline-danger">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}