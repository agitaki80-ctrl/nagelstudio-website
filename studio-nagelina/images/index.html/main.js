const form = document.getElementById("ticketForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();


document.getElementById("success").innerHTML =
`
<div class="success-box">

<h2>Vielen Dank 💖</h2>

<p>
Deine Anfrage wurde vorbereitet.
Wir melden uns schnellstmöglich bei dir.
</p>

</div>
`;

form.reset();


});

}