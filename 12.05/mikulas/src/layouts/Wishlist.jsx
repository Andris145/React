import {useState} from 'react'
export default function Wishlist() {

    const [formData, setFormData]=useState(
        {
            nev:'',
            ajandek:'',
            jatek:'',
            jovolte:false
    })

    const handleChange=(e)=>{
    const {name, value, type, checked} = e.target
        setFormData(prevState=>({
            ...prevState,
            [name]:type ==='checkbox'? checked:value
        }))
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(formData)
    }

    return(
        <div className="mt-3">
            
            <header className="wl-header rounded-3 shadow-sm p-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                    <h4 className="mb-1 fw-bold text-white">MIKULÁS DIGITÁLIS KÍVÁNSÁGLISTÁJA</h4>
                    <div className="wl-countdown">
                        Élő visszaszámláló: -- nap : -- óra : -- perc : -- mp
                    </div>
                </div>
                <button className="wl-btn wl-btn-dark">Havazás: BE</button>
            </header>

            <div className="row g-3 mt-1">

                <div className="col-12 col-lg-4">

                    <div className="wl-panel rounded-3 p-3 mb-3">
                        <h6 className="fw-bold wl-dark mb-3">Új kívánság hozzáadása</h6>

                        <input type="text" className="form-control mb-2" placeholder="Gyermek neve: pl. Kiss Anna" name="nev" onChange={handleChange}/>
                        <input type="text" className="form-control mb-2" placeholder="Kívánt ajándék: pl. LEGO készlet" name="ajandek"  onChange={handleChange}/>

                        <select className="form-select mb-2" name="jatek" onChange={handleChange}>
                            <option onChange={handleChange}>Játék</option>
                            <option onChange={handleChange}>Könyv</option>
                            <option onChange={handleChange}>Édesség</option>
                            <option onChange={handleChange}>Elektronika</option>
                            <option onChange={handleChange}>Egyéb</option>
                        </select>

                        <div className="form-check mb-3">
                            <input className="form-check-input" type="checkbox" id="isGood" name='jovolte' onChange={handleChange}/>
                            <label className="form-check-label small" htmlFor="isGood">
                                Jó gyerek volt idén
                            </label>
                        </div>

                        <button className="wl-btn wl-btn-green w-100 py-2" onClick={handleSubmit}>+ Hozzáadás a listához</button>
                    </div>

                    <div className="wl-stats rounded-3 p-3">
                        <h6 className="fw-bold wl-red mb-2">Műhely Statisztika</h6>
                        <div className="small wl-gray mb-2">
                            Összes kívánság: 3 db &nbsp;|&nbsp; Becsomagolva: 1 db
                        </div>
                        <div className="progress" style={{ height: '18px' }}>
                            <div className="progress-bar wl-progress" style={{ width: '33%' }}>
                                33% kész
                            </div>
                        </div>
                    </div>

                </div>

                <div className="col-12 col-lg-8">

                    <div className="wl-panel rounded-3 p-2 mb-3 d-flex flex-wrap align-items-center gap-2">
                        <input type="text" className="form-control wl-search" placeholder="Keresés névre..." />
                        <button className="wl-filter wl-filter-active">Összes</button>
                        <button className="wl-filter">Becsomagolva</button>
                        <button className="wl-filter">Várakozik</button>
                    </div>

                    <div className="wl-card rounded-3 p-3 mb-3 d-flex justify-content-between align-items-center">
                        <div>
                            <div className="fw-bold wl-dark">Kiss Anna</div>
                            <div className="small wl-gray mb-1">LEGO Téli falu készlet (Játék)</div>
                            <span className="wl-badge wl-badge-good">Jó gyerek</span>
                        </div>
                        <div className="d-flex gap-2">
                            <button className="wl-btn wl-btn-packed">Becsomagolva</button>
                            <button className="wl-btn wl-btn-delete">X</button>
                        </div>
                    </div>

                    <div className="wl-card rounded-3 p-3 mb-3 d-flex justify-content-between align-items-center">
                        <div>
                            <div className="fw-bold wl-dark">Nagy Bence</div>
                            <div className="small wl-gray mb-1">Harry Potter díszkiadás (Könyv)</div>
                            <span className="wl-badge wl-badge-good">Jó gyerek</span>
                        </div>
                        <div className="d-flex gap-2">
                            <button className="wl-btn wl-btn-waiting">Csomagolásra vár</button>
                            <button className="wl-btn wl-btn-delete">X</button>
                        </div>
                    </div>

                    <div className="wl-card rounded-3 p-3 d-flex justify-content-between align-items-center">
                        <div>
                            <div className="fw-bold wl-dark">Tóth Peti</div>
                            <div className="small wl-gray mb-1">Távirányítós autó (Elektronika)</div>
                            <span className="wl-badge wl-badge-bad">Virgácsot kap</span>
                        </div>
                        <div className="d-flex gap-2">
                            <button className="wl-btn wl-btn-waiting">Csomagolásra vár</button>
                            <button className="wl-btn wl-btn-delete">X</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}