import Com from "./Com";
import './App.css'

export default function Appp() {
    return (
        <>
            <Com />
        </>

    )
}




//  {
//     data.map((item) => (
//           <tr key={item.id}>
//             <td>{item.id}</td>
//             <td>{item.title}</td>
//             <td>{item.price}</td>
//             <td>{item.description}</td>
//             <td>{item.category}</td>
//             <td>
//               <img src={item.image} alt={item.title} width="50" height="50" />
//             </td>
//             <td>
//               {typeof item.rating === "object"
//                 ? `${item.rating.rate} ⭐ (${item.rating.count})`
//                 : item.rating}
//             </td>
//           </tr>
//         ))}