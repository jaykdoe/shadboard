// "use client"

// import { useCallback } from "react"
// // import { createClient } from "@/db/supabase/client"
// import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
// import { Account, Client, Databases, Functions as FunctionsService, ID, Models, Query, Storage } from "appwrite";
// import { ApiEndpoint, ProjectId, DatabaseId, CollectionId, BucketId } from "@/libs/database";

// export const client = new Client();
// const account = new Account(client);
// const databases = new Databases(client);
// const functions = new FunctionsService(client);
// const storage = new Storage(client);

// export const databaseId = DatabaseId.focusifyApp;
// // const supabase = createClient()
// const supabase = new Client()
//   .setEndpoint(process.env.NEXT_PUBLIC_ENDPOINT as string) // Your API Endpoint
//   .setProject(process.env.NEXT_PUBLIC_PROJECT as string);


// const useResourceCounter = () => {
//   const incrementViewCount = useCallback(async (id: string) => {
//     const { data, error } = await supabase.rpc("increment_view_count", {
//       resource_id: id,
//     })

//     if (error) {
//       console.error("Error incrementing view count:", error)
//     } else {
//       console.log("View count incremented:", data)
//     }
//   }, [])

//   const incrementClickCount = useCallback(async (id: string) => {
//     const { data, error } = await supabase.rpc("increment_click_count", {
//       resource_id: id,
//     })

//     if (error) {
//       console.error("Error incrementing click count:", error)
//     } else {
//       console.log("Click count incremented:", data)
//     }
//   }, [])

//   return {
//     incrementViewCount,
//     incrementClickCount,
//   }
// }

// export default useResourceCounter
