import { useState } from "react";

export default function MusicPopup() {

const [show, setShow] = useState(true);

if (!show) return null;

return (

<div className="popup">

<div className="popupCard">

<h2>🎵 Welcome</h2>

<p>

Tap Play to enjoy the invitation
with music.

</p>

<button
className="goldButton"
onClick={() => setShow(false)}
>

Continue

</button>

</div>

</div>

);

}