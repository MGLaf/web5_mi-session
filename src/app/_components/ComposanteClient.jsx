// "use client";

// import { useEffect, useState } from "react";

// const ComposanteClient = () => {
//   const [mesPosts, setMesPosts] = useState([]);

//   //useEffect(() => {}, []);  [] = tableau de dépendance si vide ne va être lut qu'une fois {} = quelque chose (comme une fonction)

//   // useEffect(() => {
//     const fetchPosts = async () => {
//       // const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//       const response = await fetch(`${process.env.API_ROOT_URL}/posts`);
//       if (!response.ok) {
//         return;
//       }
//       const data = await response.json();
//       // setMesPosts(data);
//     };
//     // fetchPosts();
//   // }, []);

//   // console.log(mesPosts);

//   //trakt.tv (Déjà inscrit) :
//   //Client ID: 4ba5b29a464f722161dfaae7c4d212872f207de4bf863d384200e4cf7cf06fa6
//   //Client Secret: 791d59d781f1bf52e5729ebab345f5ae064629e80099568529172098a3305f7b

//   //Faire inscription TheMovieDB (
//   // **********************M'inscrire à la maison sur TheMovieDB****************
//   // ) :

//   // Pour les deux : email = 2113638@cstj.qc.ca, nom = NikLag, mdp = Sexyjutsu5421!


//   return (
//     <div>
//       <h1>ComposanteClient</h1>
//       <button onClick={fetchPosts}>Click</button>
//       <ul>
//         {mesPosts.map(({id, body}) => (
//           <li key={id}> {body} </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ComposanteClient;
