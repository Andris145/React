import {useState} from 'react'

export default function Update() { 
    const [formData, setFormData]=useState(
        {
            firstname:'',
            lastname:'',
            sport:'',
            gender:'',
            state:'',
            age:false,
            ford:false,
            chrysler:false,
            toyota:false,
            nissan:false
    })

    const handleChange=(e)=>{
    const {name, value, type, checked} = e.target
        setFormData(prevState=>({
            ...prevState,
            [name || value]:type ==='checkbox'? checked:value 
        }))
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(formData)
    }
    return(
        <>
    <h1>Update Information</h1>
    <p>Use the form below to edit your information.</p>

    <div className="form-container">
        
        <div className="label">First name:</div>
        <div><input type="text" name="firstname" value={formData.firstname} onChange={handleChange}/></div>

      
        <div className="label">Last name:</div>
        <div><input type="text" name="lastname" value={formData.lastname} onChange={handleChange}/></div>


        <div className="label">Favorite sport:</div>
        <div>
            <select name="sport" onChange={handleChange}>
                <option value="basketball" >basketball</option>
                <option value="football">football</option>
                <option value="soccer">soccer</option>
                <option value="tennis">tennis</option>
            </select>
        </div>


        <div className="label">Gender:</div>
        <div className="options-group">
            <label><input type="radio" name="gender" value="male" onChange={handleChange}/> male</label>
            <label><input type="radio" name="gender" value="female" onChange={handleChange}/> female</label>
            <label><input type="radio" name="gender" value="notsure"  onChange={handleChange}/> not sure</label>
        </div>

        
        <div className="label">State resident:</div>
        <div>
            <select name="state" onChange={handleChange}>
                <option value="kansas">Kansas</option>
                <option value="texas">Texas</option>
                <option value="california">California</option>
                <option value="newyork">New York</option>
            </select>
        </div>

       
        <div></div> 
        <div className="options-group">
            <label><input type="checkbox" name="age" value="21+" onChange={handleChange}/> 21 or older</label>
        </div>

        
        <div className="label">Car models owned:</div>
        <div className="options-group">
            <label><input type="checkbox" name="ford" value="ford" onChange={handleChange}/> Ford</label>
            <label><input type="checkbox" name="chrysler" value="chrysler"onChange={handleChange}/> Chrysler</label>
            <label><input type="checkbox" name="toyota" value="toyota"onChange={handleChange}/> Toyota</label>
            <label><input type="checkbox" name="nissan" value="nissan" onChange={handleChange}/> Nissan</label>
        </div>

        
        <div className="button-row">
            <button type="submit" onClick={handleSubmit}>Save Changes</button>
        </div>
    </div>
    </>
    )
}