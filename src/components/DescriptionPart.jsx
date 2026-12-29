function DescriptionPart({ethereumLink, clockLink}){
    return(
        <section className="description-part">
            <div className="description-part-inner-container">
                <h1>Equilibrium #3429</h1>
                <p>Our Equilibrium collection promotes balance and calm.</p>
                <div className="ethereum-days-left-part">
                    <div className="ethereum-part">
                      <img src={ethereumLink}  className="ethereum-class"/>  
                     <h2>0.041 ETH</h2>
                    </div>
                    <div className="days-left-part">
                     <img src={clockLink}  className="time-class"/>
                     <p>3 days left</p>
                    </div>
                </div>
            </div>
        </section>
    )
}