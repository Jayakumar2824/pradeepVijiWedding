import { FaWhatsapp } from "react-icons/fa";

export default function ShareButton() {

const share = () => {

const url = window.location.href;

const text =
`💍 You're invited!

Pradeep Kumar ❤️ Vijayalakshmi

Reception
16 Sept 2026
6:30 PM

Wedding
17 Sept 2026
7:30 AM

${url}`;

window.open(
`https://wa.me/?text=${encodeURIComponent(text)}`
);

};

return(

<section className="section">

<button
className="goldButton"
onClick={share}
>

<FaWhatsapp/>

&nbsp;

Share Invitation

</button>

</section>

)

}