import VIDEOTAGS from "@/lib/videoTags";

type VideoTag = {
  Phrase: string;
  Hex: string;
  RGB: string;
  Count?: number;
  Density?: string;
};

export function generateSearchQuery(): string {
  // Get a random tag from VIDEOTAGS
  const randomIndex = Math.floor(Math.random() * VIDEOTAGS.length);
  const randomTag = VIDEOTAGS[randomIndex];
  
  console.log("randomTag: ", randomTag);
  
  // Format the phrase (capitalize first letter of each word)
  const formatPhrase = (phrase: string): string => {
    return phrase
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const searchQuery = formatPhrase(randomTag.Phrase);
  console.log("randomTag: ", formatPhrase(randomTag.Phrase));
  console.log("searchQuery: ", searchQuery);

  return searchQuery;
}
