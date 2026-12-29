import React from 'react'
import '../hojas-de-estilo/Testimonio.css'

function Testimonio(){
    return (
        <div className='contenedor-testimonio'>
            <img 
            className='imagen-testimonio'
            src={require('../imagenes/testimonio-leticia.png')}
            alt='Foto de Leticia'/>
            <div className='contenedor-texto-testimonio'>
                <p className='nombre-testimonio'>Leticia Gónzalez</p>
                <p className='cargo-testimonio'>Programador</p>
                <p className='texto-testimonio'>Ejemplo del testimonio</p>
            </div>
        </div>
    );
}

export default Testimonio;