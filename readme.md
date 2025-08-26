Build a browser form which collects 
- Email
- Country
- Postal Code
- Password
- Password Confirmation


It should use live inline validation to inform the user whether a field is properly filled in or not. That means validating as you type, not only upon form submission. When a field is invalid, it should be highlighted in red and show an error message to guide the user.


# Notes
With the except of "required", all validation is custom via javascrtipt and uses te hvalidation API.

- Required fields are annotated with "*required" in red text via CSS
- Invalid fields have a red left border via CSS which turn green when they become valid
- The country validation uses a country list in Countries.js and while the user is typing returns possible matches as a part of the 'invalid message'
- Postal Code validation is a cheat in that validation for all possible countries would be too heavyweight so I just used simple US zip code validation 
- As per the instructions, I did a full validation when the submit was clicked.  Any invalid field names are logged to the console
