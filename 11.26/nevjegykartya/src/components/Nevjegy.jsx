export default function Nevjegy({nev,osztaly,kor,email,bemutatkozas}) {

  return(
    <>
      <div className="kartya">
        <div style={{ width: 80, height: 80, borderRadius: '50%', display: 'grid', placeItems: 'center', backgroundColor:"blue" }}>
            <p>{nev.split(' ').map(r => r[0]).join('')}</p>
        </div>

        <p>{osztaly}</p>
        <p>{kor}</p>
        <p>{bemutatkozas}</p>
        <p><a href="mailto: mintaadam@gmail.com">{email}</a></p>
      </div>
    </>
  )
  
}