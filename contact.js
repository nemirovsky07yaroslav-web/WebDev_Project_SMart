
function ContactForm()
{
let form = document.getElementById("ContactForm");
form.innerHTML = `

<input type = "text" placeholder = "Enter your full name" required>

<input type = "email" placeholder = "Enter your email address" required>

<select required>
        <option>Email</option>
        <option>Phone</option>
        <option>None</option>
</select>

<textarea placeholder = "Enter your message and if you chose Phone please include it in your message" required></textarea>

<button type="submit">Submit</button>
`;
}

ContactForm();