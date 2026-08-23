export default function AddToCalendar() {

const downloadCalendar=()=>{

const content=`BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Wedding - Pradeep Kumar & Vijayalakshmi
DTSTART:20260917T073000
DTEND:20260917T090000
LOCATION:Selva Vani Mahal, Tondiarpet
DESCRIPTION:Wedding Invitation
END:VEVENT
END:VCALENDAR`;

const blob=new Blob([content],{
type:"text/calendar"
});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="Wedding.ics";

link.click();

}

return(

<section className="section">

<button
className="goldButton"
onClick={downloadCalendar}
>

Add To Calendar

</button>

</section>

)

}