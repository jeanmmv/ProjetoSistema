import { useForm } from "react-hook-form"

const Cliente = () => {

  //destruct-acessa as propriedades de outro componente ou lugar
  //Hook - useForm - facilita a criação e validaçao de formulários
  const{register,setValue,setFocus}=useForm();


  return (
    <section>
      <form>
        <fieldset>
          <legend>Dados Cliente</legend>

            <div>
              <label>Cep:</label>
              <input
                  type="text"
              />
            </div>

            <div>
              <label>bairro:</label>
              <input
                  type="text"
              />
            </div>

            <div>
              <label>Rua:</label>
              <input
                  type="text"
              />
            </div>

            <div>
              <label>Número:</label>
              <input
                  type="text"
              />
            </div>
          
        </fieldset>
      </form>
    </section>
  )
}

export default Cliente