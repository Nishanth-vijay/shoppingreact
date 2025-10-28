import data from './assets/db.json';

export default function Com() {
    var schema = ["id", "title", "price", "description", "category", "image", "rating"]
    return (
        <>
            {/* <table border="2px" cellPadding="5px" cellSpacing="0px"> */}
<table border="2px">
                <thead>
                
                   { schema.map((item) => <th>{item}</th>      )   }
                </thead>

                <tbody>
                {

                    data.product.map((item) => (

                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.title}</td>
                            <td>{item.price}</td>
                            <td>{item.description}</td>
                            <td>{item.category}</td>
                            <td><img src={item.image} alt="" /></td>


                             <td width="7%"> <p>{item.rating.rate}😎 ({item.rating.count})</p></td>

                            {/* <td>{item.rating}</td> */}
                           
                            
                        </tr>
                        )
                    

                    )  

                }</tbody>



      



            </table>
        </>
    )
}


























{/* {
                                        data.map((item) => {
                                            return(
                                            <tr key={item.id}>
                    
                                                <td>
                                                    <p>{item.id}</p>
                                                    <p>hello</p>
                                                </td>
                    
                    
                                                <p>hello</p>
                    
                                            </tr>)
                    
                                        })
                                    }
                     */}