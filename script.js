function firstWord(s) {
	if(s === ""){
		return "";
	}

	const result = s.trimStart().split(/\s+/);
	return result[0] || "";

// Do not change the code below

const s = prompt("Enter String:");
alert(firstWord(s));
