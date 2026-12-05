import "react";

export default function LemmaB (props) {

async function getLemma(){
fetch("http://127.0.0.1:5000/",
{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({content:"calculate but it dont add up you ignorant and got no clue I know you must be so confsed."})
}
).then((response) => response.json())
.then((json) => console.log(json));
    return (<div>
    <p>Click to send</p>
    <button type="button" onClick={getLemma}>Get the Lema of this sentence</button>
        </div>)
}

}