function Cards(props)
{
    console.log(props)
    return (
        <>
        <div className="box">
            <h1>
                {props.name}
            </h1>
            {props.image && <img src={props.image} alt={props.name || "Watch"} />}
            <h2>{props.price}</h2>
        </div>
        </>
    )
}

export default Cards;