import { useEffect, useState } from "react";

export default function ScrollProgress() {

const [width, setWidth] = useState(0);

useEffect(() => {

const scroll = () => {

const total =
document.documentElement.scrollHeight -
window.innerHeight;

const progress =
(window.scrollY / total) * 100;

setWidth(progress);

};

window.addEventListener("scroll", scroll);

return () =>
window.removeEventListener("scroll", scroll);

}, []);

return (

<div
style={{
position: "fixed",
top: 0,
left: 0,
height: 4,
width: `${width}%`,
background: "#FFD700",
zIndex: 99999
}}
/>

);

}