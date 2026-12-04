function firstWord(s) {
	if(s === ""){
		return "";
	}
	
	const result = s.split(" ")[0];
	return result;
}

// Do not change the code below

const s = prompt("Enter String:");
alert(firstWord(s));
