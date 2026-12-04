function firstWord(s) {
	if(s === ""){
		return "";
	}

	const res = s.match(/\S+/)[0];
	return res;
}

// Do not change the code below

const s = prompt("Enter String:");
alert(firstWord(s));
