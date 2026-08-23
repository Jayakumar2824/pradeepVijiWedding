import { motion } from "framer-motion";

export default function ThankYou(){

return(

<section className="section">

<motion.h1

initial={{opacity:0}}

whileInView={{opacity:1}}

style={{

fontSize:"55px",

color:"#FFD700"

}}

>

Thank You

</motion.h1>

<p>

We look forward to celebrating
our special day with you.

</p>

<h2>

Pradeep Kumar

❤️

Vijayalakshmi

</h2>

</section>

)

}