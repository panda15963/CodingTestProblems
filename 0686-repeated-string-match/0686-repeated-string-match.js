var repeatedStringMatch = function(a, b) {
    const lengthA = a.length;
    const lengthB = b.length;

    let repetitionCount = Math.ceil(lengthB / lengthA);

    let repeatedString = a.repeat(repetitionCount);

    for (let attempt = 0; attempt < 3; attempt++) {
        if (repeatedString.includes(b)) {
            return repetitionCount;
        }

        repetitionCount++;
        repeatedString += a;
    }

    return -1;
};