import './Mobile.css'

function Mobile(data){

    return(
        <>
            <div id="parent">

                <div id="child">
                    <img src={data.image} id="img"/>
                </div>
                <div id="child2">
                    <h2>{data.name}</h2>
                    <p><span id="rating">{data.rating}</span> ratings & reviews</p>
                    <ul>
                        <li>{data.f1}</li>
                        <li>{data.f2}</li>
                        <li>{data.f3}</li>
                        <li>{data.f4}</li>
                        <li>{data.f5}</li>
                    </ul>
                </div>
                <div id="child3">
                        <p><span id="p"><b>&#8377;{data.price}</b> <img src='/flip_assured.png' width="120px" height="30px"/></span><br></br>
                        <strike>&#8377;{data.oldPrice} </strike>
                        <span id="percent"> {data.percent}% off</span>
                        </p>
                </div>
            </div>

        </>
    )
}

export default Mobile;