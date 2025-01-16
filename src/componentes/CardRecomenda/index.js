function CardRecomenda({titulo, subtitlo, descricao, img}) {
    return (
        <div>
            <h3>{titulo}</h3>
            <h4>{subtitlo}</h4>
            <p>{descricao}</p>
            <img src={img} alt={"Capa do livro " + subtitlo}/>
            <button>Saiba mais</button>
        </div>
    );
}

export default CardRecomenda;