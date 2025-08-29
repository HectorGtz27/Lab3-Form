import { useState } from "react"

export const Form = () => {

    // STATE
    const [submittedData, setSubmittedData] =  useState(null)
    const [formState, setFormState] = useState({
        matricula: "A01253031",
        nombre: "Hector",
        apellidos: "Gutierrez",
        edad: 18,
        universidad: "TEC",
        carrera: "ITC"
    })

    // change
    const handleChange = (e) => {
        // update the specfic field
        const {name, value} = e.target;
        setFormState((prev) => ({
            ...prev,
            [name] : value
        }))
    }

    // handle submit
    const handleSubmit = (e) => {
        e.preventDefault() // dont reload whole page
        setSubmittedData(formState)

    }
    return (
        <>
            <h1>FORMULARIO</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Matricula:
                    <input
                    type="text"
                    name="matricula"
                    value={formState.matricula}
                    onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Nombre:
                    <input
                    type="text"
                    name="nombre"
                    value={formState.nombre}
                    onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Apellidos:
                    <input
                    type="text"
                    name="apellidos"
                    value={formState.apellidos}
                    onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Edad:
                    <input
                    type="text"
                    name="edad"
                    value={formState.edad}
                    onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Universidad:
                    <input
                    type="text"
                    name="universidad"
                    value={formState.universidad}
                    onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Carrera:
                    <input
                    type="text"
                    name="carrera"
                    value={formState.carrera}
                    onChange={handleChange}
                    />
                </label>
                <br />
                <button type="submit">Enviar</button>
            </form>

            <h1>DATOS</h1>
            {submittedData && (
                <p>
                    Matricula: {submittedData.matricula}
                    <br />
                    Nombre: {submittedData.nombre}
                    <br />
                    Apellidos: {submittedData.apellidos}
                    <br />
                    Edad: {submittedData.edad}
                    <br />
                    Universidad: {submittedData.universidad}
                    <br />
                    Carrera: {submittedData.carrera}
                </p>
            )}
        </>
    )
}