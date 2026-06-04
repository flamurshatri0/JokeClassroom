function Header(props) {

    

const { title, subtitle} = props;


    return (
        <header className="header">
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </header>
    )
}

export default Header


