function firstWord(s) {
	if(s === ""){
		return "";
	}

	const s1 = s.indexOf(" ");
	const s2 = s1 === -1 ? s : s.substring(0,s1);
	return s2;
}

// Do not change the code below

const s = prompt("Enter String:");
alert(firstWord(s));
