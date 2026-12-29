import './App.css';
import Testimonio from './componentes/Testimonio';

function App() {
  return (
    <div className="App">
      <div className='contenedor-principal'>
        <h1>Esto es lo que dicen los alumnos sobre React</h1>
        <Testimonio
        nombre='Leticia Gonzalez'
        cargo='Subjefa de Coordinación de Proyectos'
        imagen='leticia'
        alt='leticia'
        testimonio={<>Siempre he tenido curiosidad por aprender nuevos lenguajes de programación, la gran parte de mi vida en la organización en la cual me encuentra ha sigo etapas de muchos riesgos por emprender nuevos proyectos, siendo estos muy ambiciosos para la empresa en la cual me desempeño como <strong>Ingeniera</strong></>}/>

        <Testimonio
        nombre='Luis Hernández'
        cargo='Lider de equipo'
        imagen='luis'
        alt='Luis'
        testimonio='Mantengo una buena comunicación con el equipo, haciendo que los proyectos sobresalgan por la buena comunicación, basándome en metas y conforme a la metdología SCRUM, como pieza fundamental'/>

        <Testimonio
        nombre='Sara Pérez'
        cargo='Programadora'
        imagen='sara'
        alt='Sara'
        testimonio='Una de mis pasiones es la programación en cualquier tipo de proyectos, que insentiven nuevas metas y logros por parte de la organización'/>
      </div>
    </div>
  );
}

export default App;
