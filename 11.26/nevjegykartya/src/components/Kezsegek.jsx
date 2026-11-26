export default function Kezsegek({kezseg}) {
    return (
    <>
        <div className="kartya">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none'}}>
                <h3>Készségeim: </h3>
                <ul>
                {
                    kezseg.kez.map((kezseg,index)=>{
                    return( <li key={index}>{kezseg}</li>)
                    })}
                </ul>
            </div>
        </div>
    </>

    )
}