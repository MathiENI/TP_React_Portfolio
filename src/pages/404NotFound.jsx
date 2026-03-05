import gif from "../assets/so-really.gif";

export const NotFound = () => {

    return(
        <div className="page-not-found">
            <h2>ERROR 404 - PAGE NOT FOUND</h2>
            <img src={gif} alt="gif" />
        </div>
    )
}