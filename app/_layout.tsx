// import { Stack, useRouter } from "expo-router";
// import React, { useEffect } from "react";
// import "../global.css";

// const RouteGuard = ({ children }: { children: React.ReactNode }) => {
//   const isLoggin = false;
//   const router = useRouter();

//   useEffect(() => {
//     if (!isLoggin) {
//       router.replace("/auth");
//     }
//   },[]);

//   return <>{children}</>;
// };
`asd`
// export default function RootLayout() {
//   return (
//     <>
//       <RouteGuard>
//         <Stack>
//           <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
//         </Stack>
//       </RouteGuard>
//     </>
//   );
// }

// app/_layout.tsx
import { Stack } from "expo-router";
import "../global.css";

const isLoggin = false; // replace with state later

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {isLoggin ? (
        <Stack.Screen name="(tabs)" />
      ) : (
        <Stack.Screen name="auth" />
      )}
    </Stack>
  );
}
