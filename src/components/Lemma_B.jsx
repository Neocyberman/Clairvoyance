import "react";

export default function LemmaB ({song=""}) {

async function getLemma(){
fetch("http://127.0.0.1:5000/",
{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({content:song})
}).then((response) => response.json()).then((json) => console.log(json)); /*This line referrs the json collected at the POST request to console. This is where our array is*/
}
    return (
    <div>
    <button type="button" onClick={getLemma}>Get the Lema of this sentence</button>
    </div>
    )


}