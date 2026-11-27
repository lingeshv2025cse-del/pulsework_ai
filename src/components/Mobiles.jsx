
import Cards from "./Cards"

function Mobiles()
{
    return(
        <>
        <h1>Mobiles</h1>
        <div className="cards">
            <Cards name="sumsung" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgRdaBqQRSgIKTMG0B312E5roaV0-vglDMVglSgbATIg&s=10" price="1000"/>
            <Cards name="iphone" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGnW4h04DrVfkcuWtcfNMy6vfQc2iLwstlP-U2n6dVdw&s=10" price="25000"/>
            <Cards name="nokia" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOT14AvW3gsl1rvVSPB-mhcpmnLSh4wJzeyLW7ePcDcA&s=10" price="80000" />
        </div>
        </>
    )
}

export default Mobiles