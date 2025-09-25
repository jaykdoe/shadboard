import React, { useState, useEffect } from 'react';
import ThreeDCard from "@/components/ui/auiverse/3d-card";
import { format, formatRelative, subDays} from 'date-fns';
// import { useAppDispatch } from "@/app/redux/hook";
// import { setOpenApp } from "@/app/redux/slice/appControl.slice";
import { motion } from "framer-motion";
import { Resizable } from "re-resizable";
import Image from "next/image";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import useDebounce from "@/hook/use-debounce"

interface PageInfo {
  nextPageToken?: string;
  prevPageToken?: string;
}


const Youtube = () => {
  const recommededList = [
    {
      id: 1,
      title: "Macintosh Plus - Floral Shoppe (FULL ALBUM)",
      thumbnail: "https://i.ytimg.com/vi/aQkPcPqTq4M/hqdefault.jpg",
      url: "https://www.youtube.com/embed/cCq0P509UL4?si=cxi8s5_NYGkrpXky",
    },
    {
      id: 2,
      title: "S U N D A Y  S C H O O L",
      thumbnail: "https://i.ytimg.com/vi/rTfa-9aCTYg/hqdefault.jpg",
      url: "https://www.youtube.com/embed/rTfa-9aCTYg?si=5x3LjCnLOeZ0ySqh",
    },
    {
      id: 3,
      title: "A rainy evening in malmö ~ nordic lofi mix",
      thumbnail: "https://i.ytimg.com/vi/9pSjmD5YYe8/maxresdefault.jpg",
      url: "https://www.youtube.com/embed/9pSjmD5YYe8",
    },
    {
      id: 4,
      title: "Rainy Night in An Empty Alley - Lofi Anime Mix",
      thumbnail: "https://i.ytimg.com/vi/sH7DNJj4vus/maxresdefault.jpg",
      url: "https://www.youtube.com/embed/sH7DNJj4vus",
    },
    {
      id: 5,
      title: "Old songs but it's lofi remix",
      thumbnail: "https://i.ytimg.com/vi/Mm8KG33KMME/maxresdefault.jpg",
      url: "https://www.youtube.com/embed/Mm8KG33KMME",
    },
    {
      id: 6,
      title:
        "Lofi English Songs 💜 Calm Lofi & Beautiful Relaxing Background Music",
      thumbnail: "https://i.ytimg.com/vi/agpXtOUfC94/maxresdefault.jpg",
      url: "https://www.youtube.com/embed/agpXtOUfC94",
    },
  ];

  const dispatch = useAppDispatch();
  const closeApp = () => {
    dispatch(setOpenApp({ app: "appYoutube", isShow: false }));
  };

  const [url, setUrl] = useState("");
  const [urlPlay, setUrlPlay] = useState("");
  const [error, setError] = useState("");
  const [heightWidget, setHeightWidget] = useState(400);
  const [searchTerm, setSearchTerm] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageInfo, setPageInfo] = useState<PageInfo>({});

  const handleSearch = async (term) => {
    setLoading(true);
    setSearchTerm(term);

    try {
      const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${term}&key=AIzaSyD4uunWXg4xbG1kfKdccCF8UUi8O_QK5rY&type=video`);
      const data = await response.json();
      setVideos(data.items);
    setPageInfo(data.pageInfo);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const onNextPage = async () => {
    if (pageInfo.nextPageToken) {
      const response = await fetch(`[https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchTerm}&key=AIzaSyD4uunWXg4xbG1kfKdccCF8UUi8O_QK5rY&type=video&pageToken=${pageInfo.nextPageToken}`);
      const data = await response.json();
      setVideos(data.items);
      setPageInfo(data.pageInfo);
    }
  };

  const onPrevPage = async () => {
    if (pageInfo.prevPageToken) {
      const response = await fetch(`[https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchTerm}&key=AIzaSyD4uunWXg4xbG1kfKdccCF8UUi8O_QK5rY&type=video&pageToken=${pageInfo.prevPageToken}`);
    }
  };

  const playVideo = (event: any) => {
    event.preventDefault();
    const youtubeUrlPattern =
      /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/watch\?v=([a-zA-Z0-9_-]{11})/;
    const match = url.match(youtubeUrlPattern);
    if (match) {
      const videoId = match[4];
      const embedUrl = `https://www.youtube.com/embed/${videoId}`;
      setUrlPlay(embedUrl);
      // Add logic to play the video with the given embed URL
    } else {
      console.log("Invalid YouTube URL");
      setError("Invalid YouTube URL");
    }
  };

  const goToSearchPage = () => {
    setUrlPlay("");
    setUrl("");
  };

  return (

      <motion.div
        initial={{ scale: 0.7 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        className="flex-col flex-grow w-full text-sm border rounded-md h-content bg-primary bg-opacity-95 backdrop-blur-lg border-primaryLight"
      >

          
        <div>

        </div>
        {urlPlay.length <= 0 ? (
          <div className="h-full px-5">
            <div className="pt-12 pb-2 space-y-1">
              <Label htmlFor="name">Search</Label>
              <SearchBar onSearch={handleSearch} />
            </div>
            <form onSubmit={playVideo} className="flex space-x-3">
              <input
                name="url"
                type="text"
                className="w-9/12 px-3 py-2 rounded-md outline-none bg-primaryLight"
                placeholder="Place youtube url here"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  setError("");
                }}
              />
              <button
                type="submit"
                onClick={playVideo}
                className="w-3/12 px-3 py-2 text-white bg-red-500 rounded-md"
              >
                Play
              </button>
            </form>
            {error.length > 0 && (
              <div className="text-xs text-red-500">{error}</div>
            )}
            <div>
            {videos.length > 0 ?
            <div className="space-y-1">
            <p className="pt-3 pb-1 text-lg">Search Results</p>
               {loading && <p>Loading...</p>}
                  <SearchResults videos={videos} pageInfo={pageInfo} onNextPage={onNextPage} onPrevPage={onPrevPage} />
            </div>
            : ""}
              <p className="pt-3 pb-1 text-lg">Recommeded Videos</p>
              <div
                className="grid grid-cols-2 gap-4 overflow-scroll no-scrollbar"
                style={{
                  height: 400,
                }}
              >
                {recommededList.map((item: any, index: any) => (
                  <div key={index}>
                    <div
                      className="relative h-[100%] w-full aspect-ratio-1 cursor-pointer"
                      onClick={(e) => {
                        setUrlPlay(item.url);
                      }}
                    >
                      <Image
                        className="rounded-md"
                        src={item.thumbnail}
                        alt={item.title}
                        sizes="100%"
                        fill
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <p className="overflow-auto text-sm flex-nowrap text-ellipsis">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (

          <div className="flex-grow w-full h-full">
            <iframe
              width="100%"
              height="100%"
              src={`${urlPlay}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
            </div>
        )}
      </motion.div>
    // </Resizable>
  );
};


function SearchBar({ onSearch}) {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedQuery = useDebounce(searchTerm, 2000)


  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  const date = new Date();
const formattedDate = formatRelative(subDays(new Date(), 3), new Date())
// Output: e.g., "2025-04-06 11:03:00"

  return (
    <form onSubmit={handleSubmit} className="flex space-x-3">
    <input
      name="search"
      type="text"
      className="w-9/12 px-3 py-2 rounded-md outline-none bg-primaryLight"
      value={searchTerm}
      placeholder="Search YouTube..."
      onChange={(event) => {
        setSearchTerm(event.target.value);
        onSearch(event.target.value);
      }}
    />
    <button
      type="submit"
      className="w-3/12 px-3 py-2 text-white bg-red-500 rounded-md"
    >
      Search
    </button>
  </form>
  );
}



function SearchResults({ videos, pageInfo, onNextPage, onPrevPage }) {
  const [heightWidget, setHeightWidget] = useState(400);
  const [url, setUrl] = useState("");
  const [urlPlay, setUrlPlay] = useState("");
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [embedUrl, setEmbedUrl] = useState('https://www.youtube.com/watch?v=');

  const playVideo = (event: any, video: any) => {
    event.preventDefault();
    // const youtubeUrlPattern =
    //   /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/watch\?v=([a-zA-Z0-9_-]{11})/;
    // const match = video.snippet.url.match(youtubeUrlPattern);
    // if (match) {
      const videoId = video.id.videoId;
      const newUrl = `https://www.youtube.com/watch?v=${videoId}`;
      setEmbedUrl(newUrl);
      setUrlPlay(embedUrl);
      // Add logic to play the video with the given embed URL
    // } else {
    //   console.log("Invalid YouTube URL");
    //   setError("Invalid YouTube URL");
    }
  // };

  return (
    <div>
      {videos.length > 0 ? (
        <div>
          <p>Total Results: {pageInfo.totalResults}</p>
          <div
            className="grid grid-cols-2 gap-4 overflow-scroll no-scrollbar"
            // style={{
            //   height: heightWidget - 135,
            // }}
          >
            {videos.map((video) => (
              <div key={video.id.videoId}>
                <div
                  className="relative h-[135px] w-full aspect-ratio-1 cursor-pointer"
                  onClick={(e) => playVideo(e, video)}
                >
                  <Image
                    className="rounded-md"
                    src={video.snippet.thumbnails.high.url}
                    alt={video.snippet.title}
                    sizes="100%"
                    fill
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between">
            {pageInfo.prevPageToken && (
              <button onClick={onPrevPage} className="w-3/12 px-3 py-2 text-white bg-red-500 rounded-md">
                Previous
              </button>
            )}
            {pageInfo.nextPageToken && (
              <button onClick={onNextPage} className="w-3/12 px-3 py-2 text-white bg-red-500 rounded-md">
                Next
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <iframe
            width="100%"
            height="100%"
            src={`${embedUrl}?autoplay=1`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </>
      )}
    </div>
  );
}

function YouTubes() {
    const [searchTerm, setSearchTerm] = useState('');
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(false);
  
    const handleSearch = async (term) => {
      setLoading(true);
      setSearchTerm(term);
  
      try {
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${term}&key=AIzaSyD4uunWXg4xbG1kfKdccCF8UUi8O_QK5rY&type=video`);
        const data = await response.json();
        setVideos(data.items);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <div className="mt-16">
        <SearchBar onSearch={handleSearch} />
        {loading && <p>Loading...</p>}
        <div className="grid-flow-col gap-4 scale-100 ">
        <SearchResults videos={videos} />
        </div>
      </div>
    );
  }

  export default Youtube;
