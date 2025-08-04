

const Button = (props) => {
    const hello = () => {
    alert('A label desse botão é: ' + props.label)
}
    return( 
    <button onClick={hello}>Clique aqui</button>
    )

}

export default Button