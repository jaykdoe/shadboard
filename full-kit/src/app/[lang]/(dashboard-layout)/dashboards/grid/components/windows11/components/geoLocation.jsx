// import React from 'react';
// import { useGeoLocation } from './useGeoLocation';

// function MyLocation() {
//   const { location, error, refresh } = useGeoLocation();

//   if (error) {
//     return <div>Error: {error}</div>;
//   }

//   if (!location) {
//     return <div>Loading...</div>;
//   }

//   // Render your component here, using the location variable as needed

//   return (
//     <div>
//       Your location is {location.latitude}, {location.longitude}
//       <button onClick={refresh}>Refresh</button>
//     </div>
//   );
// }
// export default MyLocation;