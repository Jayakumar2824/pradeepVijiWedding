import "./Flowers.css";

export default function FloatingFlowers() {

const flowers=new Array(20).fill("");

return(

<div className="flowers">

{

flowers.map((_,i)=>(

<span
key={i}
style={{

left:`${Math.random()*100}%`,

animationDelay:`${Math.random()*8}s`,

animationDuration:`${8+Math.random()*5}s`

}}
>

🌼

</span>

))

}

</div>

)

}