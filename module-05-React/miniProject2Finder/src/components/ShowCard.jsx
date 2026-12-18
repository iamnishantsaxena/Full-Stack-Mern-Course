function Showcard({ name, premiered, rating, image, genres }) {
    return (
        <div className="card">
            {image ? ( 
                <img src={image.medium} alt={name}/>
            ) : (
                <div className="noimg">No image</div>
            )}
            <h3>{name}</h3>
            <p>{premiered ? premiered.slice(0,4) : "Year unknown"}</p>
            <p>{rating ? rating.average : "Not Rated"}</p>
            <p>{genres.join(", ")}</p>
        </div>
    );
}

export default Showcard;