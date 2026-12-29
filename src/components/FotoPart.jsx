function FotoPart({imgLink, iconViewLink}){
    return(
        <section className="foto-part">
            <div className="foto-part-inner-container">
                 <img src={imgLink}  className="img-class"/>

                 <div className="foto-overlay">
                   <img src={iconViewLink}  className="icon-view-class"/>
                 </div>
            </div>
  
        </section>
    )
}