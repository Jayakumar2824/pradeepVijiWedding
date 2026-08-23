import { motion } from "framer-motion";

export default function FloatingDecoration() {

return(

<>

<motion.div

animate={{
y:[0,-25,0]
}}

transition={{
repeat:Infinity,
duration:3
}}

className="diya left"
>

🪔

</motion.div>

<motion.div

animate={{
y:[0,-25,0]
}}

transition={{
repeat:Infinity,
duration:3,
delay:1
}}

className="diya right"
>

🪔

</motion.div>

</>

)

}