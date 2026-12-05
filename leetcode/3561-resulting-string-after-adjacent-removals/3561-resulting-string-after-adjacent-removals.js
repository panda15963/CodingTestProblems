/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const characterStack = [];

    const isContiguous = (firstChar, secondChar) => {
        const charCodeDifference = Math.abs(
            firstChar.charCodeAt(0) - secondChar.charCodeAt(0)
        );

        return charCodeDifference === 1 || charCodeDifference === 25;
    };

    for (const currentChar of s) {
        if (
            characterStack.length > 0 &&
            isContiguous(characterStack[characterStack.length - 1], currentChar)
        ) {
            characterStack.pop();
        } else {
            characterStack.push(currentChar);
        }
    }

    return characterStack.join('');
};