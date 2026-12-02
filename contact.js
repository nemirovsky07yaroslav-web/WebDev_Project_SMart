
function ContactForm()
{
let form = document.getElementById("ContactForm");
form.innerHTML = `

<input required>

<input required>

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