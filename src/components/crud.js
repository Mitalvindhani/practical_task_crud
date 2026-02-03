import React, { use, useState, useEffect } from "react";


const CrudComponent = () => {

    const [info, setInfo] = useState({name:'', price:'', imagurl:'', details:'', quantity:''});
    const [storedata, setStoredata] = useState(JSON.parse(localStorage.getItem("data")) || []);
    const [edit, setEdit] = useState(-1);
    const [url, setUrl] = useState([]);

      useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/photos")
            .then((response) => response.json())
            .then((data) => {
                setUrl(data);
            })
            .catch((error) => {
                console.error("Error fetching products:", error);
            });
    }, []);


    const handlesubmit = (e) => {
        const {name, value} = e.target;
        setInfo({...info, [name]: value});
    }

    const submitbtn = (e) => {

        if(edit != -1){
            const updateData = storedata.map((item, index) => index === edit ? info: item);
            setStoredata(updateData);
            setEdit(-1);
            localStorage.setItem("data", JSON.stringify([...storedata, info]));
            alert("Data update Successfully!!!");
        }
        else
        {

        setStoredata([...storedata, info]);
        localStorage.setItem("data", JSON.stringify([...storedata, info]));
        alert("Data Insert Successfully.....");
        }
    }

    const deletebtn = (index) => {
        const updatestud = [...storedata];
        updatestud.splice(index, 1);
        setStoredata(updatestud);
        localStorage.setItem("data", JSON.stringify(updatestud));
    }

    const editbtn = (index) => {
        setEdit(index);
        const editdata = storedata.find((item, index1) => {return index1 === index});
        console.log("editdata", editdata);
        setInfo({
            name: editdata.name,
            price: editdata.price,
            imagurl: editdata.imagurl,
            details: editdata.details,
            quantity: editdata.quantity
        })        
    }

    return (
        <div>
            <div className="p-5">
                <div className="border rounded-4">
                    <form className="p-5">
                        <h2>Crud Operation</h2>
                        <div class="mb-3">
                            <label htmlFor="name" class="form-label">Name</label>
                            <input type="text" class="form-control" name="name" onChange={handlesubmit} value={info.name}/>
                        </div>
                        <div class="mb-3">
                            <label htmlFor="price" class="form-label">Price</label>
                            <input type="number" class="form-control" name="price" onChange={handlesubmit} value={info.price}/>
                        </div>
                        <div class="mb-3">
                            <label htmlFor="imagurl" class="form-label">Image URL</label>
                            <input type="text" class="form-control" name="imagurl" onChange={handlesubmit} value={info.imgurl}/>
                        </div>
                        <div class="mb-3">
                            <label htmlFor="details" class="form-label">Details</label>
                            <input type="text" class="form-control" name="details" onChange={handlesubmit} value={info.details} />
                        </div>
                        <div class="mb-3">
                            <label htmlFor="quantity" class="form-label">Quantity</label>
                            <input type="number" class="form-control" name="quantity" onChange={handlesubmit} value={info.quantity}/>
                        </div>                        
                        <button type="button" class="btn btn-primary me-3" onClick={submitbtn}>Submit</button>
                        <button type="button" class="btn btn-primary" onClick={submitbtn}>Update</button>

                    </form>
                </div>
                <div className="pt-5">
                    <table className="table table-bordered">
                        <thead>
                            <tr className="text-center">
                                <th>Name</th>
                                <th>Price</th>
                                <th>Image URL</th>
                                <th>Details</th>
                                <th>Quantity</th>
                                <th colSpan="2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {storedata.map((item, index) => {
                                return(
                                    <tr>
                                        <td>{item.name}</td>
                                        <td>{item.price}</td>
                                        <td>{item.imagurl}</td>
                                        <td>{item.details}</td>
                                        <td>{item.quantity}</td>
                                        <td>
                                            <button type="button" className="btn btn-success" onClick={() => editbtn(index)}>Edit</button>
                                        </td>
                                        <td>
                                            <button type="button" className="btn btn-danger" onClick={() => deletebtn(index)}>Delete</button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
export default CrudComponent;



