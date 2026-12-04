import {useState} from 'react'

export default function Novell() {
    
    const [formData, setFormData]=useState(
        {
            username:'',
            password:'',
            city:'',
            server:'',
            role:'',
            mail: false,
            payroll: false,
            selfservice: false
    })

    const handleChange=(e)=>{
        const {name, value, type, checked} = e.target
        setFormData(prevState=>({
            ...prevState,
            [name]:type ==='checkbox'? checked:value
        }))
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(formData)
    }
    return(
    <div className="container">
        <h1>Novell Services Login</h1>

        <form action="#" method="post">

            <div className="form-row">
                <div className="label-col">Username:</div>
                <div className="input-col">
                    <input type="text" name="username" value={formData.username} onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Password:</div>
                <div className="input-col">
                    <input type="password" name="password" value={formData.password} onChange={handleChange} />
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">City of Employment:</div>
                <div className="input-col">
                    <input type="text" name="city" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col" style={{ paddingTop: "5px" }}>Web server:</div>
                <div className="input-col">
                    <select name="server" onChange={handleChange}>
                        <option value="">-- Choose a server --</option>
                        <option value="server1"  onChange={handleChange}>Server 1</option>
                        <option value="server2"  onChange={handleChange}>Server 2</option>
                    </select>
                </div>
            </div>

            <div className="form-row split-layout">
                <div className="label-col">Please specify your role:</div>
                <div className="input-col radio-group">
                    <label><input type="radio" name="role" value="admin" onChange={handleChange}/> Admin</label>
                    <label><input type="radio" name="role" value="engineer" onChange={handleChange}/> Engineer</label>
                    <label><input type="radio" name="role" value="manager" onChange={handleChange}/> Manager</label>
                    <label><input type="radio" name="role" value="guest" onChange={handleChange}/> Guest</label>
                </div>
            </div>

            <div className="form-row split-layout">
                <div className="label-col">Single Sign-on to the following</div>
                <div className="input-col checkbox-group">
                    <label><input type="checkbox" name="mail" value="mail" onChange={handleChange}/> Mail</label>
                    <label><input type="checkbox" name="payroll" value="payroll" onChange={handleChange}/> Payroll</label>
                    <label><input type="checkbox" name="selfservice" value="selfservice" onChange={handleChange}/> Self-service</label>
                </div>
            </div>

            <div className="button-row">
                <input type="submit" value="Login" onClick={handleSubmit}/>
                <input type="reset" value="Reset" onClick={handleSubmit} />
            </div>

        </form>
    </div>
    )
}