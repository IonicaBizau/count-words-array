declare namespace countWordsArray {
    interface WordCount {
        /** The word. */
        name: string;
        /** How many times the word appears in the input. */
        count: number;
    }
}

/**
 * Get the word count as sorted array.
 *
 * @param s The input string.
 * @param i A flag representing if the word matching is case insensitive.
 * @return An array of objects containing the `name` and the `count` fields.
 */
declare function countWordsArray(s: string, i?: boolean): countWordsArray.WordCount[];

export = countWordsArray;
