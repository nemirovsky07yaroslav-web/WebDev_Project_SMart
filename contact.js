
function ContactForm()
{
let form = document.getElementById("ContactForm");
form.innerHTML = `

<input type = "text" placeholder = "Enter your full name">

<input type = "email" placeholder = "Enter your email address">

<select>
        <option>Email</option>
        <option>Phone</option>
        <option>None</option>
</select>

<textarea placeholder = "Enter your message and if you chose Phone please include it in your message"></textarea>

<button type="submit">Submit</button>
`;
}

ContactForm();