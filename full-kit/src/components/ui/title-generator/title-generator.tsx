import wordsData from './words.json';
// import * as $ from 'jquery';

interface WordCollections {
  adjectives: string[];
  verbs: string[];
  nouns: string[];
  [key: string]: string[];
}

// Update the interface to match the actual data structure
interface WordData {
  type: string;
  word: string;
}

// Type guard to check if the data matches WordData structure
function isWordData(data: any): data is WordData {
  return data && 
         typeof data === 'object' && 
         'type' in data && 
         'word' in data;
}

export function generateProjectTitle(): string {
  // Default values in case the words.json doesn't have the expected structure
  const defaultWords: WordCollections = {
    adjectives: ['Creative', 'Dynamic', 'Innovative', 'Agile', 'Smart'],
    verbs: ['Building', 'Creating', 'Designing', 'Developing', 'Crafting'],
    nouns: ['Solutions', 'Projects', 'Apps', 'Systems', 'Platforms']
  };

//   console.log('Raw imported words data:', wordsData);
  
  // Check if wordsData is already in the correct format
  let wordsArray: WordData[] = [];
  
  if (Array.isArray(wordsData)) {
    // If it's an array, use it directly
    wordsArray = wordsData.filter(isWordData);
  } else if (typeof wordsData === 'object' && wordsData !== null) {
    // If it's an object, try to extract an array from it
    const possibleArrays = Object.values(wordsData).filter(Array.isArray);
    if (possibleArrays.length > 0) {
      // Flatten all arrays and filter for valid WordData
      wordsArray = possibleArrays.flat().filter(isWordData);
    }
  }
  
//   console.log('Processed words array:', wordsArray);
  
  // Extract words by type
  const nouns = wordsArray
    .filter(word => word.type === 'noun')
    .map(word => word.word);
  
  const verbs = wordsArray
    .filter(word => word.type === 'verb')
    .map(word => word.word);
  
  const adjectives = wordsArray
    .filter(word => word.type === 'adjective')
    .map(word => word.word);
    
//   console.log('Found nouns:', nouns);
//   console.log('Found verbs:', verbs);
//   console.log('Found adjectives:', adjectives);
  
  // Use the words from the JSON file if available, otherwise fall back to defaults
  const collections: WordCollections = {
    adjectives: adjectives.length > 0 ? adjectives : defaultWords.adjectives,
    verbs: verbs.length > 0 ? verbs : defaultWords.verbs,
    nouns: nouns.length > 0 ? nouns : defaultWords.nouns
  };
  
//   console.log('Using collections:', collections);

  // Function to get a random item from an array
  const getRandomItem = (arr: string[]): string => {
    return arr[Math.floor(Math.random() * arr.length)];
  };

  // Generate the title parts using the collections which have fallbacks to defaults
  const adjective = getRandomItem(collections.adjectives);
  const verb = getRandomItem(collections.verbs);
  const noun = getRandomItem(collections.nouns);

  // Format the title (capitalize first letter of each word)
  const formatWord = (word: string): string => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  };

  return `${formatWord(adjective)} ${formatWord(verb)} ${formatWord(noun)}`;

}

export default generateProjectTitle;
