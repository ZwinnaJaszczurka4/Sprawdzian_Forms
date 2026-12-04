import { useState, type SetStateAction } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];


interface InterfaceOsoby{
  id: number,
  name: string,
  email: string,
  phone: string,
  ticketType: string
}

function GuestUser({id, name, email, phone, ticketType} : InterfaceOsoby){
  
  let inicjaly = " ";
  let operacja: string[];
  operacja = name.split(" ") 

  let znak1 = operacja[0].at(0) ?? " ";
  let znak2 = operacja[1].at(0) ?? " ";
  inicjaly = znak1+ znak2;


  return (
      <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      {inicjaly}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {name}
                      </div>
                      <div className="small text-secondary">
                        {email}
                      </div>
                      <div className="small text-secondary">
                        {phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
  )
}


function App() {

  const [count, setCount] = useState(3)
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [nrtel, setNrtel] = useState("");
  const [bilet, setBilet] = useState("");
  const [blad, setBlad] = useState("");
  const [bledy, czySabledy] = useState(0);

  const Guests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];



  const [Userzy, setUserzy] = useState(Guests);



  function handleSubmit(event : React.FormEvent<HTMLFormElement>) {
    setNrtel("+48" + nrtel);
    let czymoznadodac = false;
    if(name != "" && name.length > 3){
      let pomocnicza;
      pomocnicza = name.split(" ");
      console.log(pomocnicza);
      let z1= pomocnicza[0].at(0) ?? " " ;
      let z2 = pomocnicza[0].at(0)?? " ".toUpperCase;
      let z3= pomocnicza[1].at(0) ?? " " ;
      let z4 = pomocnicza[1].at(0)?? " ".toUpperCase;

      if(z1 == z2 && z3 == z4)
      {
        console.log("z name wszystko ok");
      }else{
        setBlad("blad w imieniu i nazwisku");
        czySabledy(1);
      }
    }
    else if(!mail.includes("@")){
      setBlad("blad w formacie maila!");
      czySabledy(1);
    }else if(nrtel.split(" ").length !=13 || nrtel.split(" ").length != 9){
      setBlad("blad w numerze");
      czySabledy(1);
    }else{
      czymoznadodac = true;
    }

    if(czymoznadodac){
      console.log("Formularz został wysłany!");
      Guests.push({id: 5, name: name, email: mail, phone: nrtel, ticketType: bilet});
      setUserzy(Guests);
      console.log(Guests);
    }else{
      console.log("zle");
    }
      event.preventDefault();
      
  }

  function reset(){
    //  setName("");
    //  setMail("");
    //  setNrtel("");
    //  setBilet("standard");
  }
  

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
              <input type="text" id="imie"  required value={name} onChange= {(event) => setName(event.target.value)} 
        // {handleChange}
        />
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form 
              onSubmit={handleSubmit}
              >

                <div className="mb-3">
                  <label className="form-label">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    className="form-control is-invalid"
                    placeholder="Jan Kowalski"
                     value={name}onChange=
                {(event) => setName(event.target.value)} 
                  />

                  <label className="form-label">Mail:</label>
                      <input
                    type="email"
                    className="form-control is-invalid"
                    placeholder="Jan@mail.com"
                     value={mail}onChange=
                {(event) => setMail(event.target.value)} 
                  />
                  
                     <label className="form-label">Nr telefonu:</label>
                      <input
                    type="tel"
                    className="form-control is-invalid"
                    placeholder="+48 123456789"
                     value={nrtel}onChange=
                {(event) => setNrtel(event.target.value)} 
                  />
                     <label className="form-label">Typ biletu:</label>
                     <select id="ticketType" 
                    value={bilet}
                    onChange={(event) => setBilet(event.target.value)}>

                      
                      <br/>
                        {bledy == 1 &&
                        
                          <div>{blad}</div>
                        }
                      
                  
                    <option value="standard">Standard</option>
                    <option value="student">Student</option>
                    <option value="vip">Vip</option>
                    <option value="premium">Premium</option>
                    <option value="speaker">Speaker</option>
                  </select>
      <br/>
                    
                  {/* <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div> */}

                </div>


                {/* TODO: Registration form */}

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  onClick={() => reset()}
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUEST 1 --> */}

                {
                  Guests.map((i) => 
                  <GuestUser key = {i.id} id= {i.id} name={i.name} email={i.email} phone={i.phone} ticketType={i.ticketType}/> )
                }
                {/* <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      AK
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Anna Kowalska
                      </div>
                      <div className="small text-secondary">
                        anna@example.com
                      </div>
                      <div className="small text-secondary">
                        501123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        Standard
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article> */}


                {/* <!-- GUEST 2 --> */}
                {/* <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      JN
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Jan Nowak
                      </div>
                      <div className="small text-secondary">
                        jan@example.com
                      </div>
                      <div className="small text-secondary">
                        602123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-warning text-dark">
                        VIP
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article> */}


                {/* <!-- GUEST 3 --> */}
                {/* <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      MW
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Maria Wiśniewska
                      </div>
                      <div className="small text-secondary">
                        maria@example.com
                      </div>
                      <div className="small text-secondary">
                        603123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-success">
                        Student
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article> */}

              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
