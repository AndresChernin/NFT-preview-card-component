function AutorPart({avatarLink}){
    return(
        <section className="autor-part">
            <div className="autor-part-inner-container">
               <div className="avatar-container">
                <img src={avatarLink}  className="avatar-class"/>
                </div> 
                
                <p>Creation of <span>Jules Wyvern</span></p>
            </div>
        </section>
    )
}