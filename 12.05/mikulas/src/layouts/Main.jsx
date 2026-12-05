export default function Main() {
    
    return(
         <div className="santa-page rounded-4 shadow-sm p-4 mt-3">

            <h2 className="text-center fw-semibold mb-4 santa-title">
                Welcome to Your Holiday Wishlist, Alice!
            </h2>

            <div className='row g-4 justify-content-center mb-5'>
                               
                    <div className="col-12 col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 text-center h-100">
                            <div className="card-body d-flex flex-column align-items-center">
                                <div className="gift-icon mb-2"><img src="/christmas-reindeer.png" alt="Reindeer" className="gift-img" /></div>
                                    <h6 className="mb-1 santa-title">Cozy Reindeer Slippers</h6>
                                    <p className="mb-3 santa-title">$25.00</p>
                                    <button className="santa-btn border-0 text-white rounded-pill px-3 py-1 small mt-auto">
                                        Add to List
                                    </button>
                            </div>
                        </div>
                    </div>
                
                    <div className="col-12 col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 text-center h-100">
                            <div className="card-body d-flex flex-column align-items-center">
                                <div className="gift-icon mb-2"><i className="bi bi-gift"></i></div>
                                    <h6 className="mb-1 santa-title">Wooden Train Set</h6>
                                    <p className="mb-3 santa-title">$55.00</p>
                                    <button className="santa-btn border-0 text-white rounded-pill px-3 py-1 small mt-auto">
                                        Add to List
                                    </button>
                            </div>
                        </div>
                    </div>
                
                    <div className="col-12 col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 text-center h-100">
                            <div className="card-body d-flex flex-column align-items-center">
                                <div className="gift-icon mb-2"><i className="bi bi-globe-americas-fill"></i></div>
                                    <h6 className="mb-1 santa-title">Travel adventure Book</h6>
                                    <p className="mb-3 santa-title">$40.00</p>
                                    <button className="santa-btn border-0 text-white rounded-pill px-3 py-1 small mt-auto">
                                        Add to List
                                    </button>
                            </div>
                        </div>
                    </div>
                
            </div>

             <h5 className="fw-semibold mb-3 santa-title">Your Saved Wishes</h5>

            <div className="row g-3">

                <div className="col-12 col-md-6">
                        <div className="card border-0 shadow-sm rounded-3 h-100">
                            <div className="card-body d-flex align-items-center gap-3">
                                <div className="saved-icon"><img src="/robot.png" alt="R2D2" className='gift-img' /></div>
                                <div>
                                    <div className="fw-semibold santa-title">Lego Star Wars Set</div>
                                    <small className="text-secondary">
                                        A festive treat that every little builder will love to unwrap.
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-6">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-body d-flex align-items-center gap-3">
                            <div className="saved-icon"><i className="bi bi-journal-bookmark"></i></div>
                            <div>
                                <div className="fw-semibold santa-title">Holiday Cookbook</div>
                                <small className="text-secondary">
                                    Warm recipes and cozy ideas for a delicious holiday season.
                                </small>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

         </div>
    )
}