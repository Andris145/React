import './Szallaskartya.css'
export default function Szallaskartya({ nev, ar, kedvezmeny, szabad, csillag, ertekeles}) {
    return (
        <div className="kartya">
            <span className="lastMinute">{kedvezmeny > 0?`Last minute -${kedvezmeny}%`:"\u00A0"}</span>
            <h3>{nev} <span>{"★".repeat(csillag)}</span></h3>
            <p>{ertekeles}</p>
            <p>{ar}</p>
            <p>{szabad}</p>
            <button>Foglalás</button>
        </div>
    );
}