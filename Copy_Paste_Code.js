var codeToCopy = ` `;


var textarea = document.createElement("textarea");

textarea.value = codeToCopy;

textarea.setAttribute("readonly", "");

textarea.style.position = "absolute";

textarea.style.left = "-9999px";



document.body.appendChild(textarea);

textarea.select();

textarea.setSelectionRange(0, textarea.value.length);



try {

    document.execCommand("copy");

    alert("✅ Code copied successfully!");

} catch (err) {

    alert("❌ Copy failed. Please select and copy manually.");

}



document.body.removeChild(textarea);
