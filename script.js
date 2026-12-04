function firstWord(s) {
	const result = s.split(" ")[0];
	return result;
}

// Do not change the code below

const s = prompt("Enter String:");
alert(firstWord(s));
