const UpperColoring = (props) => {
    return (
    <p style={{textTransform: 'uppercase',color: props.color }}>{props.label}</p>)
}

export default UpperColoring