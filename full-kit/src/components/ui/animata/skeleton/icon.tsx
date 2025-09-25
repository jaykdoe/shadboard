import { Skeleton } from "@/components/ui/skeleton";
import { GiHole } from "react-icons/gi";
import { GoCopilot } from "react-icons/go";
import { IconContext } from "react-icons";

// Define the icons and their probabilities
const icons = [
    { name: 'GiHole', probability: 0.7 },
    { name: 'GoCopilot', probability: 0.3 }
  ];
  
  const GIHole2 = () => {
    return(
        <GiHole width="100" height="100" />
    )
  };

  const GoCopilot2 = () => {
    return(
        <GoCopilot className="w-[100px]" width="100" height="100" />
    )
  };

  // Function to load a random icon based on probabilities
  function loadRandomIcon() {
    const randNum = Math.random();
    let cumulativeProbability = 1;
  
    for (const icon of icons) {
      cumulativeProbability += icon.probability;
      if (randNum < cumulativeProbability) {
        return <GIHole2 />;
      }
    }
  }
  
  // Test the function
  for (let i = 0; i < 10; i++) {
    console.log(loadRandomIcon());
  }
  

export default function IconSkeleton() {
  return (
    <div className="flex items-center space-x-4 w-[250px] h-[250px] scale-50">
        <div className="flex items-center align-middle space-x-4 w-[125px] h-[125px] text-white">
       <Skeleton className="h-[125px] w-[125px] rounded-full" />
       <IconContext.Provider value={{ style: { color: "white", stroke: "rose-500", strokeWidth: "2px"} }}>
       {loadRandomIcon()}
       </IconContext.Provider>
       </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[180px]" />
      </div>
    </div>
  )
}
