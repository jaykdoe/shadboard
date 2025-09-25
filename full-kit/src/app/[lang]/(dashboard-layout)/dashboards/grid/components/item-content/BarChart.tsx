// import BarChart from "@/components/animata/graphs/bar-chart";
import { ChartBar } from "@/components/recharts/components/chart-bar";

type items = {
    progress: number;
    label: string;
    className?: string;
    containerClassName?: string;
  }[];
  
const BarChartWidget = () => {

const items = [
    {
      progress: 50,
      label: "Item 1",
    },
    {
      progress: 75,
      label: "Item 2",
    },
    {
      progress: 25,
      label: "Item 3",
    },
    {
      progress: 100,
      label: "Item 4",
    },
    {
      progress: 50,
      label: "Item 5",
    },
]

  
    return(
    <div className="flex flex-col items-center justify-center flex-grow p-4 mt-1 bg-gray-100 dark:bg-transparent">
        <ChartBar/>
        {/* <BarChart
        items={items}
        className="w-[80%] h-[80%] mx-auto border-2 border-rose-500"
        containerClassName="w-[80%] h-[80%] mx-auto"
    
        /> */}
    </div>
  )};

  export default BarChartWidget;